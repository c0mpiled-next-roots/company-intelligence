import type { L } from './types';

export type FilletR = 5 | 3;

export type Warning = {
  id: 'past-defect' | 'regulation-aware';
  title: L;
  message: L;
  /** Source shown at the end */
  source: L;
};

/** Before Deploy: warning based on a past defect */
export const warningBeforeDeploy: Warning = {
  id: 'past-defect',
  title: { ja: '過去不具合との照合', en: 'Past defect match' },
  message: {
    ja: 'R3は過去に割れ不具合あり(FLG-2019-10)。R5に戻すことを推奨',
    en: 'R3 has a past cracking defect (FLG-2019-10). Reverting to R5 is recommended',
  },
  source: { ja: '品質保証Agent', en: 'Quality Agent' },
};

/** After Deploy: warning that reflects the new regulation */
export const warningAfterDeploy: Warning = {
  id: 'regulation-aware',
  title: { ja: '法規を踏まえた提案', en: 'Regulation-aware advice' },
  message: {
    ja: 'R3は割れ実績あり。ただし新法規でR3が必要 → 板厚10mm維持＋リブ追加で強度を確保',
    en: 'R3 has a cracking history, but the new regulation requires R3 → keep 10 mm thickness and add a rib to secure strength',
  },
  source: {
    ja: '法規認証Agentと構造設計Agentの協議結果',
    en: 'Consensus of the Regulatory Agent and the Structural Agent',
  },
};

/**
 * Return a warning for a fillet change. A fixed rule; no LLM involved.
 * Fires only when R changes from 5 to 3.
 */
export function evaluateFilletChange(prev: FilletR, next: FilletR, patched: boolean): Warning | null {
  if (prev === 5 && next === 3) return patched ? warningAfterDeploy : warningBeforeDeploy;
  return null;
}
