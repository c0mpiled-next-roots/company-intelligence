import type { Lang } from '../data/types';
import type { LlmStepId } from './steps';

/** Per-step limit (also stops here when the network is down) */
export const STEP_TIMEOUT_MS = 20_000;

export type StepCallResult = { ok: true; output: unknown } | { ok: false; reason: string };

function withTimeout(signal: AbortSignal, ms: number): AbortSignal {
  return AbortSignal.any([signal, AbortSignal.timeout(ms)]);
}

/** Run one of steps 1-4 on the server. Failures return a short reason string for display. */
export async function callStep(
  step: LlmStepId,
  lang: Lang,
  previous: unknown,
  token: string,
  signal: AbortSignal,
  timeoutMs = STEP_TIMEOUT_MS,
): Promise<StepCallResult> {
  try {
    const res = await fetch('/api/factory-step', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-demo-token': token },
      body: JSON.stringify({ step, lang, previous: previous ?? null }),
      signal: withTimeout(signal, timeoutMs),
    });
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      return { ok: false, reason: body?.error ?? `http_${res.status}` };
    }
    const body = (await res.json()) as { output?: unknown };
    return { ok: true, output: body.output };
  } catch (e) {
    if (signal.aborted) return { ok: false, reason: 'aborted' };
    return { ok: false, reason: e instanceof DOMException && e.name === 'TimeoutError' ? 'timeout' : 'network' };
  }
}

export type PingResult = { live: boolean; model?: string; reason?: string };

/** Returns live only when both the passphrase and the API key are confirmed (does not call the LLM) */
export async function ping(token: string, signal: AbortSignal): Promise<PingResult> {
  try {
    const res = await fetch('/api/factory-step', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-demo-token': token },
      body: JSON.stringify({ step: 'ping' }),
      signal: withTimeout(signal, 8000),
    });
    const body = (await res.json().catch(() => null)) as
      | { token?: boolean; apiKey?: boolean; model?: string; error?: string }
      | null;
    if (!res.ok || !body) return { live: false, reason: body?.error ?? `http_${res.status}` };
    return { live: Boolean(body.token && body.apiKey), model: body.model, reason: body.apiKey ? undefined : 'no_api_key' };
  } catch {
    return { live: false, reason: 'network' };
  }
}
