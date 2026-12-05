import { EXPECTED_SELECTION } from '../../server/factory/candidates.js';
import { goalMatchesExpected, OUTPUT_SCHEMAS, type GoalOutput } from '../../server/factory/schemas.js';
import { recordedOutput } from '../data/recorded';
import type { Lang } from '../data/types';
import { demoReducer, type Action, type DemoState } from '../state/demo';
import { callStep, STEP_TIMEOUT_MS } from './api';
import { BEATS } from './script';
import { PLAN_STEPS, type LlmStepId } from './steps';

/** Total budget for steps 1-4. Past it, the remaining steps replay recorded output */
export const LLM_BUDGET_MS = 60_000;

/** How long a recorded step appears to run */
const RECORDED_DELAY_MS: Record<LlmStepId, number> = {
  research: 2400,
  diff: 2400,
  goal: 2600,
  planBrain: 2200,
  planAgent: 2600,
  planRoute: 3000,
};

const PREVIOUS_OF: Record<LlmStepId, LlmStepId | null> = {
  research: null,
  diff: 'research',
  goal: 'diff',
  planBrain: 'goal',
  planAgent: 'goal',
  planRoute: 'goal',
};

export type RunnerDeps = {
  dispatch: (a: Action) => void;
  getState: () => DemoState;
  /** Passphrase. null means the LLM is not called */
  token: string | null;
  offline: boolean;
  speed: number;
  now?: () => number;
  /** API call, replaceable in tests */
  call?: typeof callStep;
};

function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(new DOMException('aborted', 'AbortError'));
    const id = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(id);
        reject(new DOMException('aborted', 'AbortError'));
      },
      { once: true },
    );
  });
}

/** Validate LLM output. For step 3, also check that the selected targets match the expected ones */
export function validateLiveOutput(step: LlmStepId, output: unknown): { ok: true; output: unknown } | { ok: false; reason: string } {
  const parsed = OUTPUT_SCHEMAS[step].safeParse(output);
  if (!parsed.success) return { ok: false, reason: 'schema' };
  if (step === 'goal' && !goalMatchesExpected(parsed.data as GoalOutput, EXPECTED_SELECTION)) {
    return { ok: false, reason: 'goal_mismatch' };
  }
  return { ok: true, output: parsed.data };
}

/**
 * Advance the factory from the current state to the end (awaiting approval).
 * After a reload, finished steps are skipped and the interrupted step is rerun.
 */
export async function runFactory(deps: RunnerDeps, signal: AbortSignal): Promise<void> {
  const now = deps.now ?? (() => Date.now());
  const call = deps.call ?? callStep;
  const budgetStart = now();
  // Under StrictMode double effects, the run that is aborted right away must not dispatch anything
  await Promise.resolve();
  if (signal.aborted) return;

  // Keep a local copy advanced by the same reducer so decisions do not wait for React to re-render
  let local: DemoState = deps.getState();
  const lang: Lang = local.lang;
  const guard = (a: Action) => {
    if (signal.aborted) return;
    local = demoReducer(local, a);
    deps.dispatch(a);
  };

  async function runLlmStep(step: LlmStepId): Promise<void> {
    if (local.steps[step].status === 'success') return;
    const started = now();
    guard({ type: 'STEP_START', step, at: started });

    const prevId = PREVIOUS_OF[step];
    const previous = prevId ? local.steps[prevId].output : null;
    let fallback: string | undefined;
    const remaining = LLM_BUDGET_MS - (now() - budgetStart);

    if (deps.offline) fallback = 'offline';
    else if (!deps.token) fallback = 'no_token';
    else if (remaining <= 0) fallback = 'budget';
    else {
      const res = await call(step, lang, previous, deps.token, signal, Math.min(STEP_TIMEOUT_MS, remaining));
      if (signal.aborted) return;
      if (res.ok) {
        const checked = validateLiveOutput(step, res.output);
        if (checked.ok) {
          guard({ type: 'STEP_DONE', step, output: checked.output, source: 'live', outputLang: lang });
          return;
        }
        fallback = checked.reason;
      } else {
        fallback = res.reason;
      }
    }

    const elapsed = now() - started;
    const wait = Math.max(0, RECORDED_DELAY_MS[step] * deps.speed - elapsed);
    await sleep(wait, signal);
    guard({ type: 'STEP_DONE', step, output: recordedOutput(step, lang), source: 'recorded', outputLang: lang, fallback });
  }

  try {
    await runLlmStep('research');
    await runLlmStep('diff');
    await runLlmStep('goal');
    await Promise.all(PLAN_STEPS.map((s) => runLlmStep(s)));

    for (let i = local.beat; i < BEATS.length; i++) {
      guard({ type: 'BEAT_START', beat: i, at: now() });
      await sleep(BEATS[i].durationMs * deps.speed, signal);
      guard({ type: 'BEAT_END', beat: i });
    }
  } catch (e) {
    if (signal.aborted) return;
    throw e;
  }
}
