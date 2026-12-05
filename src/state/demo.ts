import type { FilletR } from '../data/rules';
import { evaluateFilletChange } from '../data/rules';
import type { Lang } from '../data/types';
import { BEATS } from '../factory/script';
import { STEP_IDS, type StepId, type StepStatus } from '../factory/steps';

export type Phase =
  | 'editing'
  | 'warned'
  | 'askingReason'
  | 'reasonRecorded'
  | 'ticketIssued'
  | 'factoryRunning'
  | 'awaitingApproval'
  | 'deployed'
  | 'applyingUpdate'
  | 'updated'
  | 'consulting'
  | 'newWarning';

export type OutputSource = 'live' | 'recorded' | 'script';

export type StepState = {
  status: StepStatus;
  source?: OutputSource;
  output?: unknown;
  /** Language the LIVE output was generated in */
  outputLang?: Lang;
  /** Why the step fell back to recorded output (for display) */
  fallback?: string;
  startedAt?: number;
  attempt?: number;
};

export type DemoState = {
  phase: Phase;
  lang: Lang;
  r: FilletR;
  thickness: number;
  patched: boolean;
  ticketIssued: boolean;
  steps: Record<StepId, StepState>;
  /** Next script beat to play (steps 5-7) */
  beat: number;
  selectedStep: StepId;
};

export type ReasonId = 'interference' | 'cae' | 'regulation';

export type Action =
  | { type: 'SET_R'; r: FilletR }
  | { type: 'SET_THICKNESS'; value: number }
  | { type: 'REJECT' }
  | { type: 'REVERT_R5' }
  | { type: 'CHOOSE_REASON'; reason: ReasonId }
  | { type: 'SUBMIT_FREE_REASON'; text: string }
  | { type: 'CANCEL_REASON' }
  | { type: 'REASON_TOAST_DONE' }
  | { type: 'OPEN_FACTORY' }
  | { type: 'STEP_START'; step: StepId; at: number }
  | {
      type: 'STEP_DONE';
      step: StepId;
      output: unknown;
      source: OutputSource;
      outputLang: Lang;
      fallback?: string;
    }
  | { type: 'BEAT_START'; beat: number; at: number }
  | { type: 'BEAT_END'; beat: number }
  | { type: 'SELECT_STEP'; step: StepId }
  | { type: 'APPROVE' }
  | { type: 'BACK_TO_DESIGN' }
  | { type: 'UPDATE_ANIMATION_DONE' }
  | { type: 'CONSULT_DONE' }
  | { type: 'DISMISS_WARNING' }
  | { type: 'SET_LANG'; lang: Lang }
  | { type: 'RESET' };

export const THICKNESS_MIN = 6;
export const THICKNESS_MAX = 16;

function initialSteps(): Record<StepId, StepState> {
  return Object.fromEntries(STEP_IDS.map((id) => [id, { status: 'pending' }])) as Record<StepId, StepState>;
}

export function createInitialState(lang: Lang = 'en'): DemoState {
  return {
    phase: 'editing',
    lang,
    r: 5,
    thickness: 10,
    patched: false,
    ticketIssued: false,
    steps: initialSteps(),
    beat: 0,
    selectedStep: 'research',
  };
}

export const DESIGN_PHASES: Phase[] = [
  'editing',
  'warned',
  'askingReason',
  'reasonRecorded',
  'ticketIssued',
  'applyingUpdate',
  'updated',
  'consulting',
  'newWarning',
];

export function screenOf(phase: Phase): 'design' | 'factory' {
  return DESIGN_PHASES.includes(phase) ? 'design' : 'factory';
}

/** Phases in which R can be changed (design screen, not waiting on another action) */
const R_EDITABLE: Phase[] = ['editing', 'updated', 'newWarning'];

export function canEditR(phase: Phase): boolean {
  return R_EDITABLE.includes(phase);
}

function setStep(state: DemoState, step: StepId, patch: Partial<StepState>): DemoState {
  return { ...state, steps: { ...state.steps, [step]: { ...state.steps[step], ...patch } } };
}

export function demoReducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'SET_R': {
      if (!R_EDITABLE.includes(state.phase) || action.r === state.r) return state;
      const warning = evaluateFilletChange(state.r, action.r, state.patched);
      const base = { ...state, r: action.r, phase: state.patched ? ('updated' as const) : ('editing' as const) };
      if (!warning) return base;
      return { ...base, phase: state.patched ? 'consulting' : 'warned' };
    }
    case 'SET_THICKNESS': {
      if (screenOf(state.phase) !== 'design') return state;
      const value = Math.min(THICKNESS_MAX, Math.max(THICKNESS_MIN, Math.round(action.value)));
      return value === state.thickness ? state : { ...state, thickness: value };
    }
    case 'REJECT':
      return state.phase === 'warned' ? { ...state, phase: 'askingReason' } : state;
    case 'REVERT_R5':
      return state.phase === 'warned' ? { ...state, phase: 'editing', r: 5 } : state;
    case 'CANCEL_REASON':
      return state.phase === 'askingReason' ? { ...state, phase: 'warned' } : state;
    case 'CHOOSE_REASON':
      if (state.phase !== 'askingReason') return state;
      return action.reason === 'regulation'
        ? { ...state, phase: 'ticketIssued', ticketIssued: true }
        : { ...state, phase: 'reasonRecorded' };
    case 'SUBMIT_FREE_REASON':
      if (state.phase !== 'askingReason' || action.text.trim() === '') return state;
      return { ...state, phase: 'reasonRecorded' };
    case 'REASON_TOAST_DONE':
      return state.phase === 'reasonRecorded' ? { ...state, phase: 'editing' } : state;
    case 'OPEN_FACTORY':
      if (state.phase !== 'ticketIssued') return state;
      return { ...state, phase: 'factoryRunning', steps: initialSteps(), beat: 0, selectedStep: 'research' };
    case 'STEP_START':
      if (state.phase !== 'factoryRunning') return state;
      return {
        ...setStep(state, action.step, { status: 'running', startedAt: action.at }),
        selectedStep: action.step,
      };
    case 'STEP_DONE':
      if (state.phase !== 'factoryRunning') return state;
      return setStep(state, action.step, {
        status: 'success',
        output: action.output,
        source: action.source,
        outputLang: action.outputLang,
        fallback: action.fallback,
        startedAt: undefined,
      });
    case 'BEAT_START': {
      const beat = BEATS[action.beat];
      if (state.phase !== 'factoryRunning' || !beat || action.beat !== state.beat) return state;
      return {
        ...setStep(state, beat.step, {
          status: 'running',
          startedAt: action.at,
          attempt: beat.attempt,
          source: 'script',
        }),
        selectedStep: beat.step,
      };
    }
    case 'BEAT_END': {
      const beat = BEATS[action.beat];
      if (state.phase !== 'factoryRunning' || !beat || action.beat !== state.beat) return state;
      let next = setStep(state, beat.step, { status: beat.result, startedAt: undefined });
      next = { ...next, beat: action.beat + 1 };
      if (action.beat === BEATS.length - 1) {
        next = setStep(next, 'approve', { status: 'waiting' });
        next = { ...next, phase: 'awaitingApproval', selectedStep: 'beforeAfter' };
      }
      return next;
    }
    case 'SELECT_STEP':
      return screenOf(state.phase) === 'factory' ? { ...state, selectedStep: action.step } : state;
    case 'APPROVE': {
      if (state.phase !== 'awaitingApproval') return state;
      let next = setStep(state, 'approve', { status: 'success' });
      next = setStep(next, 'deploy', { status: 'success' });
      return { ...next, phase: 'deployed', patched: true, selectedStep: 'deploy' };
    }
    case 'BACK_TO_DESIGN':
      return state.phase === 'deployed' ? { ...state, phase: 'applyingUpdate', r: 5 } : state;
    case 'UPDATE_ANIMATION_DONE':
      return state.phase === 'applyingUpdate' ? { ...state, phase: 'updated' } : state;
    case 'CONSULT_DONE':
      return state.phase === 'consulting' ? { ...state, phase: 'newWarning' } : state;
    case 'DISMISS_WARNING':
      return state.phase === 'newWarning' ? { ...state, phase: 'updated' } : state;
    case 'SET_LANG':
      if (state.phase === 'factoryRunning' || state.lang === action.lang) return state;
      return { ...state, lang: action.lang };
    case 'RESET':
      return createInitialState(state.lang);
    default:
      return state;
  }
}

/**
 * Normalize a state restored from sessionStorage so it can safely resume.
 * - running steps go back to pending (rerun from that step)
 * - reasonRecorded returns to editing without showing the toast again
 * - applyingUpdate and consulting stay as is (the screen restarts the animation)
 */
export function normalizeRestored(state: DemoState): DemoState {
  const steps = { ...state.steps };
  for (const id of STEP_IDS) {
    const s = steps[id];
    if (s?.status === 'running') steps[id] = { ...s, status: 'pending', startedAt: undefined };
  }
  const phase = state.phase === 'reasonRecorded' ? 'editing' : state.phase;
  return { ...state, steps, phase };
}
