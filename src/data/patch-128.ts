import { EXPECTED_SELECTION } from '../../server/factory/candidates.js';
import type { AgentNetworkData } from './agents';
import type { BrainGraphData, BrainNode } from './brain';

/** Changes applied when ticket #128 is deployed. */
export const patch128 = {
  ticket: 128,
  selection: EXPECTED_SELECTION,
  brainNode: {
    id: 'unr100-revision',
    kind: 'document',
    label: { ja: 'UN-R100 改定', en: 'UN-R100 rev.' },
    sub: { ja: 'クリアランス要件', en: 'Clearance rule' },
    x: 414,
    y: 26,
    added: true,
  } satisfies BrainNode,
  brainEdge: { from: 'unr100-revision', to: 'rev-r5-r3', added: true },
  agentUpdate: { id: 'regulatory', version: 'v1.1' },
  route: { from: 'regulatory', to: 'structure', added: true },
} as const;

export function applyBrainPatch(base: BrainGraphData): BrainGraphData {
  return {
    nodes: [...base.nodes, { ...patch128.brainNode }],
    edges: [...base.edges, { ...patch128.brainEdge }],
  };
}

export function applyAgentPatch(base: AgentNetworkData): AgentNetworkData {
  return {
    agents: base.agents.map((a) =>
      a.id === patch128.agentUpdate.id ? { ...a, version: patch128.agentUpdate.version, updated: true } : a,
    ),
    routes: [...base.routes, { ...patch128.route }],
  };
}
