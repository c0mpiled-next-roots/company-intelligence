import { createInitialState, normalizeRestored, type DemoState } from './demo';
import type { Lang } from '../data/types';

const STATE_KEY = 'senpai.demoState.v1';

export function loadState(storage: Storage | null): DemoState | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(STATE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoState;
    if (!parsed || typeof parsed !== 'object' || !parsed.phase || !parsed.steps) return null;
    return normalizeRestored({ ...createInitialState(parsed.lang), ...parsed });
  } catch {
    return null;
  }
}

export function saveState(storage: Storage | null, state: DemoState): void {
  if (!storage) return;
  try {
    storage.setItem(STATE_KEY, JSON.stringify(state));
  } catch {
    // Keep the demo running even if saving fails
  }
}

/** Initial state: resume from the saved state unless reset. The passphrase uses a separate key and survives. */
export function bootState(storage: Storage | null, opts: { reset: boolean; lang: Lang | null }): DemoState {
  const restored = opts.reset ? null : loadState(storage);
  const state = restored ?? createInitialState(opts.lang ?? 'en');
  if (opts.lang && state.phase !== 'factoryRunning') return { ...state, lang: opts.lang };
  return state;
}
