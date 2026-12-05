/**
 * Candidates the LLM chooses from in step 3 (goal setting).
 * The client fixed data (Brain, agents, patch) uses the same IDs.
 */
export const BRAIN_NODE_CANDIDATES = [
  'unr100-revision',
  'battery-bracket-standard',
  'cae-load-conditions',
  'material-spec-update',
] as const;

export const AGENT_IDS = [
  'structure',
  'cae',
  'production',
  'quality',
  'procurement',
  'regulatory',
  'safety',
] as const;

export const ROUTE_CANDIDATES = [
  'regulatory->structure',
  'regulatory->cae',
  'quality->regulatory',
  'safety->structure',
] as const;

export type BrainNodeCandidate = (typeof BRAIN_NODE_CANDIDATES)[number];
export type AgentId = (typeof AGENT_IDS)[number];
export type RouteCandidate = (typeof ROUTE_CANDIDATES)[number];

/** Expected update targets for ticket #128. Same combination as the patch applied on Deploy. */
export const EXPECTED_SELECTION = {
  brain: 'unr100-revision',
  agent: 'regulatory',
  route: 'regulatory->structure',
} as const satisfies { brain: BrainNodeCandidate; agent: AgentId; route: RouteCandidate };

/** Candidate descriptions included in the prompt (hints for the LLM). */
export const CANDIDATE_NOTES = {
  brain: {
    'unr100-revision': 'Knowledge node for the revised UN-R100 clearance rule, linked to the R5→R3 revision node',
    'battery-bracket-standard': 'Internal design standard for battery bracket parts',
    'cae-load-conditions': 'Load cases used for CAE strength checks',
    'material-spec-update': 'Material specification sheet for SUS304 flanges',
  },
  agent: {
    structure: 'Structural design: shape, thickness, fillet radius decisions',
    cae: 'CAE: strength and stiffness analysis',
    production: 'Production engineering: formability and machinability',
    quality: 'Quality assurance: checks against past defects',
    procurement: 'Procurement: material and part availability',
    regulatory: 'Regulatory certification: compliance with regulations (currently v1.0)',
    safety: 'Health and safety: work and product safety',
  },
  route: {
    'regulatory->structure': 'Regulatory certification consults Structural design',
    'regulatory->cae': 'Regulatory certification consults CAE',
    'quality->regulatory': 'Quality assurance consults Regulatory certification',
    'safety->structure': 'Health and safety consults Structural design',
  },
} as const;
