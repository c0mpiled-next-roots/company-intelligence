import { describe, expect, it } from 'vitest';
import { goalMatchesExpected, OUTPUT_SCHEMAS, type GoalOutput } from '../../server/factory/schemas.js';
import { initialAgents } from '../../src/data/agents';
import { initialBrain } from '../../src/data/brain';
import { applyAgentPatch, applyBrainPatch, patch128 } from '../../src/data/patch-128';
import { RECORDED } from '../../src/data/recorded';
import { evaluateFilletChange, warningAfterDeploy, warningBeforeDeploy } from '../../src/data/rules';
import { en, ja } from '../../src/i18n/dict';
import { LLM_STEPS } from '../../src/factory/steps';

/** Keep only the shape (keys and array lengths), dropping values */
function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  return typeof v;
}

describe('patch application', () => {
  it('adds one Brain node and one route, and bumps the Regulatory agent to v1.1', () => {
    const brain = applyBrainPatch(initialBrain);
    const agents = applyAgentPatch(initialAgents);
    expect(brain.nodes).toHaveLength(initialBrain.nodes.length + 1);
    expect(brain.edges).toHaveLength(initialBrain.edges.length + 1);
    expect(brain.edges.at(-1)).toMatchObject({ from: 'unr100-revision', to: 'rev-r5-r3' });
    expect(agents.routes).toHaveLength(initialAgents.routes.length + 1);
    expect(agents.routes.at(-1)).toMatchObject({ from: 'regulatory', to: 'structure' });
    expect(agents.agents.find((a) => a.id === 'regulatory')?.version).toBe('v1.1');
    expect(initialAgents.agents.find((a) => a.id === 'regulatory')?.version).toBe('v1.0');
  });

  it('the initial state has no Regulatory -> Structural route', () => {
    expect(initialAgents.routes.some((r) => r.from === 'regulatory' && r.to === 'structure')).toBe(false);
  });

  it('the patch matches the expected update targets', () => {
    expect(patch128.brainNode.id).toBe(patch128.selection.brain);
    expect(patch128.agentUpdate.id).toBe(patch128.selection.agent);
    expect(`${patch128.route.from}->${patch128.route.to}`).toBe(patch128.selection.route);
  });
});

describe('warning rules', () => {
  it('fires only on R 5 -> 3 and switches wording before and after Deploy', () => {
    expect(evaluateFilletChange(5, 3, false)).toBe(warningBeforeDeploy);
    expect(evaluateFilletChange(5, 3, true)).toBe(warningAfterDeploy);
    expect(evaluateFilletChange(3, 5, false)).toBeNull();
    expect(evaluateFilletChange(3, 5, true)).toBeNull();
  });

  it('the post-Deploy wording includes the remedy and the consulted agents', () => {
    expect(warningAfterDeploy.message.ja).toContain('板厚10mm維持＋リブ追加');
    expect(warningAfterDeploy.source.ja).toBe('法規認証Agentと構造設計Agentの協議結果');
    expect(warningBeforeDeploy.message.ja).toContain('FLG-2019-10');
  });
});

describe('recorded outputs', () => {
  it.each(LLM_STEPS)('%s satisfies the step schema in ja and en with matching shapes', (step) => {
    for (const lang of ['ja', 'en'] as const) {
      expect(OUTPUT_SCHEMAS[step].safeParse(RECORDED[step][lang]).success).toBe(true);
    }
    expect(shape(RECORDED[step].en)).toEqual(shape(RECORDED[step].ja));
  });

  it('the step 3 selection matches patch-128 (ja and en)', () => {
    for (const lang of ['ja', 'en'] as const) {
      const goal = RECORDED.goal[lang] as GoalOutput;
      expect(goalMatchesExpected(goal, patch128.selection)).toBe(true);
    }
  });

  it('each plan has the right owner', () => {
    expect((RECORDED.planBrain.ja as { owner: string }).owner).toBe('brain');
    expect((RECORDED.planAgent.ja as { owner: string }).owner).toBe('agent');
    expect((RECORDED.planRoute.ja as { owner: string }).owner).toBe('route');
  });
});

describe('i18n', () => {
  it('ja and en dictionaries share keys and have no empty strings', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(ja).sort());
    for (const v of [...Object.values(ja), ...Object.values(en)]) expect(v.trim()).not.toBe('');
  });

  it('fixed data has both ja and en strings', () => {
    const ls = [
      ...initialBrain.nodes.flatMap((n) => [n.label, n.sub].filter(Boolean)),
      ...initialAgents.agents.flatMap((a) => [a.label, a.role]),
      warningBeforeDeploy.message,
      warningAfterDeploy.message,
      patch128.brainNode.label,
    ] as { ja: string; en: string }[];
    for (const l of ls) {
      expect(l.ja.trim()).not.toBe('');
      expect(l.en.trim()).not.toBe('');
    }
  });
});
