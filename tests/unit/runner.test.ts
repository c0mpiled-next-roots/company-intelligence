import { describe, expect, it, vi } from 'vitest';
import { RECORDED } from '../../src/data/recorded';
import type { callStep } from '../../src/factory/api';
import { runFactory, type RunnerDeps } from '../../src/factory/runner';
import { BEATS } from '../../src/factory/script';
import { LLM_STEPS, type LlmStepId } from '../../src/factory/steps';
import { createInitialState, demoReducer, normalizeRestored, type Action, type DemoState } from '../../src/state/demo';
import { bootState, loadState, saveState } from '../../src/state/persist';

function factoryState(lang: 'ja' | 'en' = 'ja'): DemoState {
  return [
    { type: 'SET_R', r: 3 },
    { type: 'REJECT' },
    { type: 'CHOOSE_REASON', reason: 'regulation' },
    { type: 'OPEN_FACTORY' },
  ].reduce<DemoState>((s, a) => demoReducer(s, a as Action), createInitialState(lang));
}

function harness(start: DemoState, over: Partial<RunnerDeps> = {}) {
  let state = start;
  const deps: RunnerDeps = {
    dispatch: (a) => {
      state = demoReducer(state, a);
    },
    getState: () => state,
    token: null,
    offline: false,
    speed: 0,
    ...over,
  };
  return { deps, get: () => state };
}

class MemoryStorage implements Storage {
  private m = new Map<string, string>();
  get length() {
    return this.m.size;
  }
  clear() {
    this.m.clear();
  }
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  setItem(k: string, v: string) {
    this.m.set(k, v);
  }
}

describe('runner', () => {
  it('without a passphrase, steps 1-4 replay recorded output up to approval', async () => {
    const call = vi.fn<typeof callStep>();
    const h = harness(factoryState(), { call });
    await runFactory(h.deps, new AbortController().signal);
    const s = h.get();
    expect(s.phase).toBe('awaitingApproval');
    for (const id of LLM_STEPS) expect(s.steps[id]).toMatchObject({ status: 'success', source: 'recorded', fallback: 'no_token' });
    expect(s.steps.qa).toMatchObject({ status: 'success', attempt: 2 });
    expect(call).not.toHaveBeenCalled();
  });

  it('?offline=1 skips the API even with a passphrase', async () => {
    const call = vi.fn<typeof callStep>();
    const h = harness(factoryState('en'), { call, token: 't', offline: true });
    await runFactory(h.deps, new AbortController().signal);
    expect(call).not.toHaveBeenCalled();
    expect(h.get().steps.research).toMatchObject({ source: 'recorded', fallback: 'offline' });
    expect(h.get().steps.research.output).toEqual(RECORDED.research.en);
  });

  it('uses LIVE output, passes the previous output, runs step 4 in parallel', async () => {
    const seen: { step: LlmStepId; previous: unknown }[] = [];
    const call = vi.fn<typeof callStep>(async (step, lang, previous) => {
      seen.push({ step, previous });
      return { ok: true, output: RECORDED[step][lang] };
    });
    const h = harness(factoryState(), { call, token: 't' });
    await runFactory(h.deps, new AbortController().signal);
    for (const id of LLM_STEPS) expect(h.get().steps[id].source).toBe('live');
    expect(seen.find((x) => x.step === 'diff')?.previous).toEqual(RECORDED.research.ja);
    expect(seen.filter((x) => x.step.startsWith('plan')).every((x) => JSON.stringify(x.previous) === JSON.stringify(RECORDED.goal.ja))).toBe(true);
  });

  it('falls back per step (error, schema violation, step 3 mismatch)', async () => {
    const call = vi.fn<typeof callStep>(async (step, lang) => {
      if (step === 'research') return { ok: false, reason: 'timeout' };
      if (step === 'diff') return { ok: true, output: { nope: true } };
      if (step === 'goal') {
        const g = structuredClone(RECORDED.goal[lang]) as { agent: { select: string } };
        g.agent.select = 'cae';
        return { ok: true, output: g };
      }
      if (step === 'planAgent') return { ok: false, reason: 'forbidden' };
      return { ok: true, output: RECORDED[step][lang] };
    });
    const h = harness(factoryState(), { call, token: 't' });
    await runFactory(h.deps, new AbortController().signal);
    const s = h.get().steps;
    expect(s.research).toMatchObject({ source: 'recorded', fallback: 'timeout' });
    expect(s.diff).toMatchObject({ source: 'recorded', fallback: 'schema' });
    expect(s.goal).toMatchObject({ source: 'recorded', fallback: 'goal_mismatch' });
    expect(s.goal.output).toEqual(RECORDED.goal.ja);
    expect(s.planBrain.source).toBe('live');
    expect(s.planAgent).toMatchObject({ source: 'recorded', fallback: 'forbidden' });
    expect(s.planRoute.source).toBe('live');
  });

  it('after 60 seconds in total, the remaining steps replay recorded output', async () => {
    let t = 0;
    const call = vi.fn<typeof callStep>(async (step, lang) => {
      t += 31_000;
      return { ok: true, output: RECORDED[step][lang] };
    });
    const h = harness(factoryState(), { call, token: 't', now: () => t });
    await runFactory(h.deps, new AbortController().signal);
    const s = h.get().steps;
    expect(s.research.source).toBe('live');
    expect(s.diff.source).toBe('live');
    expect(s.goal).toMatchObject({ source: 'recorded', fallback: 'budget' });
    expect(call).toHaveBeenCalledTimes(2);
  });

  it('dispatches nothing after abort', async () => {
    const ac = new AbortController();
    const dispatch = vi.fn();
    ac.abort();
    await runFactory({ dispatch, getState: () => factoryState(), token: null, offline: true, speed: 0 }, ac.signal);
    expect(dispatch).not.toHaveBeenCalled();
  });
});

describe('restore', () => {
  it('a step saved while running goes back to pending and the run finishes from there', async () => {
    let s = factoryState();
    s = demoReducer(s, { type: 'STEP_START', step: 'research', at: 1 });
    s = demoReducer(s, { type: 'STEP_DONE', step: 'research', output: RECORDED.research.ja, source: 'recorded', outputLang: 'ja' });
    s = demoReducer(s, { type: 'STEP_START', step: 'diff', at: 2 });
    const storage = new MemoryStorage();
    saveState(storage, s);
    const restored = loadState(storage)!;
    expect(restored.steps.diff.status).toBe('pending');
    expect(restored.steps.research.status).toBe('success');

    const call = vi.fn<typeof callStep>();
    const h = harness(restored, { call });
    await runFactory(h.deps, new AbortController().signal);
    expect(h.get().phase).toBe('awaitingApproval');
    expect(h.get().steps.research.output).toEqual(RECORDED.research.ja);
  });

  it('resumes mid-script (implement after the QA send-back)', async () => {
    const h0 = harness(factoryState());
    // Finish steps 1-4, implement #1 and QA #1 (failed), then stop during implement #2
    for (const id of LLM_STEPS) {
      h0.deps.dispatch({ type: 'STEP_DONE', step: id, output: RECORDED[id].ja, source: 'recorded', outputLang: 'ja' });
    }
    for (let i = 0; i < 2; i++) {
      h0.deps.dispatch({ type: 'BEAT_START', beat: i, at: 0 });
      h0.deps.dispatch({ type: 'BEAT_END', beat: i });
    }
    h0.deps.dispatch({ type: 'BEAT_START', beat: 2, at: 0 });
    const restored = normalizeRestored(JSON.parse(JSON.stringify(h0.get())));
    expect(restored.steps.implement.status).toBe('pending');
    expect(restored.steps.qa.status).toBe('failed');
    expect(restored.beat).toBe(2);
    const h = harness(restored);
    await runFactory(h.deps, new AbortController().signal);
    expect(h.get().phase).toBe('awaitingApproval');
    expect(h.get().beat).toBe(BEATS.length);
  });

  it.each(['applyingUpdate', 'consulting'] as const)('saving during %s restarts the animation and still finishes', (phase) => {
    let s = createInitialState();
    s = { ...s, phase, patched: true, ticketIssued: true, r: phase === 'consulting' ? 3 : 5 };
    const storage = new MemoryStorage();
    saveState(storage, s);
    let restored = loadState(storage)!;
    expect(restored.phase).toBe(phase);
    restored = demoReducer(restored, { type: phase === 'applyingUpdate' ? 'UPDATE_ANIMATION_DONE' : 'CONSULT_DONE' });
    if (phase === 'applyingUpdate') restored = demoReducer(demoReducer(restored, { type: 'SET_R', r: 3 }), { type: 'CONSULT_DONE' });
    expect(restored.phase).toBe('newWarning');
  });

  it('reasonRecorded returns to editing without the toast', () => {
    const storage = new MemoryStorage();
    saveState(storage, { ...createInitialState(), phase: 'reasonRecorded', r: 3 });
    expect(loadState(storage)).toMatchObject({ phase: 'editing', r: 3 });
  });

  it('?reset=1 ignores the saved state and leaves the passphrase key alone', () => {
    const storage = new MemoryStorage();
    storage.setItem('senpai.liveToken', 'keep-me');
    saveState(storage, { ...createInitialState(), phase: 'warned', r: 3 });
    expect(bootState(storage, { reset: true, lang: null })).toEqual(createInitialState());
    expect(bootState(storage, { reset: false, lang: null }).phase).toBe('warned');
    expect(storage.getItem('senpai.liveToken')).toBe('keep-me');
  });

  it('ignores a corrupted saved value', () => {
    const storage = new MemoryStorage();
    storage.setItem('senpai.demoState.v1', '{not json');
    expect(loadState(storage)).toBeNull();
  });
});
