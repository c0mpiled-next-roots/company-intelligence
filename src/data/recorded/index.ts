import type { LlmStepId } from '../../factory/steps';
import type { Lang } from '../types';
import step1 from './step1.json';
import step2 from './step2.json';
import step3 from './step3.json';
import step4a from './step4a.json';
import step4b from './step4b.json';
import step4c from './step4c.json';

/** Recorded outputs for steps 1-4 (ja and en) */
export const RECORDED: Record<LlmStepId, Record<Lang, unknown>> = {
  research: step1,
  diff: step2,
  goal: step3,
  planBrain: step4a,
  planAgent: step4b,
  planRoute: step4c,
};

export function recordedOutput(step: LlmStepId, lang: Lang): unknown {
  return structuredClone(RECORDED[step][lang]);
}
