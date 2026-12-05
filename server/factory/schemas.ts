import { z } from 'zod';
import { AGENT_IDS, BRAIN_NODE_CANDIDATES, ROUTE_CANDIDATES } from './candidates.js';

/** Step 1: regulation research */
export const researchSchema = z.strictObject({
  regulation: z.string().describe('Name and version of the regulation that was read'),
  summary: z.string().describe('One-sentence summary of what changed'),
  points: z
    .array(z.strictObject({ title: z.string(), detail: z.string() }))
    .min(3)
    .max(6)
    .describe('Key points of the revised regulation relevant to flange parts near the battery'),
});

/** Step 2: diff inventory */
export const diffSchema = z.strictObject({
  changes: z
    .array(
      z.strictObject({
        clause: z.string(),
        before: z.string(),
        after: z.string(),
        impact: z.string().describe('Impact on part FLG-SUS-001'),
      }),
    )
    .min(2)
    .max(6),
});

const target = <T extends z.ZodType>(select: T) =>
  z.strictObject({
    select,
    state: z.string().describe('State after the update'),
    rationale: z.string(),
  });

/** Step 3: goal setting (targets are chosen from candidates) */
export const goalSchema = z.strictObject({
  summary: z.string(),
  brain: target(z.enum(BRAIN_NODE_CANDIDATES)),
  agent: target(z.enum(AGENT_IDS)),
  route: target(z.enum(ROUTE_CANDIDATES)),
});

/** Step 4: planning (the Brain, Agent, and relation owners each write a plan) */
export const planSchema = z.strictObject({
  owner: z.enum(['brain', 'agent', 'route']),
  target: z.string().describe('What this owner updates'),
  steps: z
    .array(z.strictObject({ title: z.string(), detail: z.string() }))
    .min(3)
    .max(6),
});

export type ResearchOutput = z.infer<typeof researchSchema>;
export type DiffOutput = z.infer<typeof diffSchema>;
export type GoalOutput = z.infer<typeof goalSchema>;
export type PlanOutput = z.infer<typeof planSchema>;

export const OUTPUT_SCHEMAS = {
  research: researchSchema,
  diff: diffSchema,
  goal: goalSchema,
  planBrain: planSchema,
  planAgent: planSchema,
  planRoute: planSchema,
} as const;

export type LlmStep = keyof typeof OUTPUT_SCHEMAS;

export const PLAN_OWNER = { planBrain: 'brain', planAgent: 'agent', planRoute: 'route' } as const;

export const langSchema = z.enum(['ja', 'en']);

/** Body of POST /api/factory-step. `previous` is strictly validated against the previous step schema. */
export const requestSchema = z.discriminatedUnion('step', [
  z.strictObject({ step: z.literal('ping'), lang: langSchema.optional() }),
  z.strictObject({ step: z.literal('research'), lang: langSchema, previous: z.null().optional() }),
  z.strictObject({ step: z.literal('diff'), lang: langSchema, previous: researchSchema }),
  z.strictObject({ step: z.literal('goal'), lang: langSchema, previous: diffSchema }),
  z.strictObject({ step: z.literal('planBrain'), lang: langSchema, previous: goalSchema }),
  z.strictObject({ step: z.literal('planAgent'), lang: langSchema, previous: goalSchema }),
  z.strictObject({ step: z.literal('planRoute'), lang: langSchema, previous: goalSchema }),
]);

export type FactoryRequest = z.infer<typeof requestSchema>;

/** Whether the step 3 selection matches the change applied on Deploy */
export function goalMatchesExpected(
  goal: GoalOutput,
  expected: { brain: string; agent: string; route: string },
): boolean {
  return goal.brain.select === expected.brain && goal.agent.select === expected.agent && goal.route.select === expected.route;
}
