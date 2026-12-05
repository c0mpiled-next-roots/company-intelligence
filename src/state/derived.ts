import { initialAgents, type AgentNetworkData } from '../data/agents';
import { initialBrain, type BrainGraphData } from '../data/brain';
import { applyAgentPatch, applyBrainPatch } from '../data/patch-128';

/** The Brain and agent network are drawn as "initial data + applied patch". */
export function brainFor(patched: boolean): BrainGraphData {
  return patched ? applyBrainPatch(initialBrain) : initialBrain;
}

export function agentsFor(patched: boolean): AgentNetworkData {
  return patched ? applyAgentPatch(initialAgents) : initialAgents;
}
