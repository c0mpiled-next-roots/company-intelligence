import { createContext, useContext, type Dispatch } from 'react';
import type { Action, DemoState } from './demo';

export type LiveStatus = 'checking' | 'live' | 'recorded';

export type DemoContextValue = {
  state: DemoState;
  dispatch: Dispatch<Action>;
  live: LiveStatus;
  /** Multiplier for animation timings (smaller in automated tests) */
  speed: number;
};

export const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemo(): DemoContextValue {
  const v = useContext(DemoContext);
  if (!v) throw new Error('DemoContext is missing');
  return v;
}
