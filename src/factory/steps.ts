import type { DictKey } from '../i18n/dict';

export const STEP_IDS = [
  'research',
  'diff',
  'goal',
  'planBrain',
  'planAgent',
  'planRoute',
  'implement',
  'qa',
  'beforeAfter',
  'approve',
  'deploy',
] as const;
export type StepId = (typeof STEP_IDS)[number];

/** Steps run by the LLM (1-4) */
export const LLM_STEPS = ['research', 'diff', 'goal', 'planBrain', 'planAgent', 'planRoute'] as const;
export type LlmStepId = (typeof LLM_STEPS)[number];
export const PLAN_STEPS = ['planBrain', 'planAgent', 'planRoute'] as const;

export type StepStatus = 'pending' | 'running' | 'success' | 'failed' | 'waiting';

/** The nine stages shown on screen. Stage 4 stacks the three plans vertically. */
export const STAGES: { no: number; key: DictKey; steps: StepId[] }[] = [
  { no: 1, key: 'step.research', steps: ['research'] },
  { no: 2, key: 'step.diff', steps: ['diff'] },
  { no: 3, key: 'step.goal', steps: ['goal'] },
  { no: 4, key: 'step.plan', steps: ['planBrain', 'planAgent', 'planRoute'] },
  { no: 5, key: 'step.implement', steps: ['implement'] },
  { no: 6, key: 'step.qa', steps: ['qa'] },
  { no: 7, key: 'step.beforeAfter', steps: ['beforeAfter'] },
  { no: 8, key: 'step.approve', steps: ['approve'] },
  { no: 9, key: 'step.deploy', steps: ['deploy'] },
];

export const STEP_LABEL: Record<StepId, DictKey> = {
  research: 'step.research',
  diff: 'step.diff',
  goal: 'step.goal',
  planBrain: 'step.planBrain',
  planAgent: 'step.planAgent',
  planRoute: 'step.planRoute',
  implement: 'step.implement',
  qa: 'step.qa',
  beforeAfter: 'step.beforeAfter',
  approve: 'step.approve',
  deploy: 'step.deploy',
};
