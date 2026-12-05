import type { L } from '../data/types';
import type { StepId } from './steps';

/** One beat of the script for steps 5-7. */
export type Beat = {
  step: StepId;
  attempt: number;
  result: 'success' | 'failed';
  durationMs: number;
  lines: L[];
};

/** Length of one Before/After playthrough (one loop) */
export const BEFORE_AFTER_LOOP_MS = 7000;

export const BEATS: Beat[] = [
  {
    step: 'implement',
    attempt: 1,
    result: 'success',
    durationMs: 4200,
    lines: [
      { ja: '$ git checkout -b ticket/128-unr100', en: '$ git checkout -b ticket/128-unr100' },
      { ja: '▸ Brain: ノード「UN-R100 改定」を追加', en: '▸ Brain: add node "UN-R100 rev."' },
      { ja: '▸ Brain: UN-R100 改定 → △R5→R3 を接続', en: '▸ Brain: link UN-R100 rev. → △R5→R3' },
      { ja: '▸ Agent: 法規認証 v1.0 → v1.1(クリアランス要件を知識に追加)', en: '▸ Agent: Regulatory v1.0 → v1.1 (clearance rule added)' },
      { ja: '▸ 関係: 経路 法規認証 → 構造設計 を追加', en: '▸ Relation: add route Regulatory → Structural' },
      { ja: '✓ 変更 3 件をコミット', en: '✓ Committed 3 changes' },
    ],
  },
  {
    step: 'qa',
    attempt: 1,
    result: 'failed',
    durationMs: 4200,
    lines: [
      { ja: '$ npm run test:regression -- --ticket 128', en: '$ npm run test:regression -- --ticket 128' },
      { ja: '✓ Brain: UN-R100 改定ノードが参照できる', en: '✓ Brain: UN-R100 rev. node is reachable' },
      { ja: '✓ Agent: 法規認証 v1.1 が改定版を参照する', en: '✓ Agent: Regulatory v1.1 reads the revised text' },
      { ja: '✗ 再現テスト: R3 操作で新法規の警告が出ない', en: '✗ Repro test: no new-regulation warning on R3 edit' },
      { ja: '  原因: 警告の規則が経路 法規認証 → 構造設計 を参照していない', en: '  Cause: the warning rule does not consult Regulatory → Structural' },
      { ja: '↩ 実装に差し戻し', en: '↩ Sent back to implement' },
    ],
  },
  {
    step: 'implement',
    attempt: 2,
    result: 'success',
    durationMs: 3600,
    lines: [
      { ja: '▸ 警告の規則: R変更時に 法規認証 → 構造設計 へ相談する', en: '▸ Warning rule: consult Regulatory → Structural on fillet edits' },
      { ja: '▸ 警告文: 対策(板厚10mm維持＋リブ追加)と協議した Agent を添える', en: '▸ Warning text: add the remedy (keep 10 mm + rib) and consulted agents' },
      { ja: '✓ 変更 1 件を追加コミット', en: '✓ Committed 1 more change' },
    ],
  },
  {
    step: 'qa',
    attempt: 2,
    result: 'success',
    durationMs: 4200,
    lines: [
      { ja: '$ npm run test:regression -- --ticket 128', en: '$ npm run test:regression -- --ticket 128' },
      { ja: '✓ 再現テスト: R5 → R3 で新しい警告が出る', en: '✓ Repro test: R5 → R3 shows the new warning' },
      { ja: '✓ 回帰テスト: 48 件すべて成功', en: '✓ Regression: all 48 tests passed' },
      { ja: '✓ QA 通過', en: '✓ QA passed' },
    ],
  },
  {
    step: 'beforeAfter',
    attempt: 1,
    result: 'success',
    durationMs: BEFORE_AFTER_LOOP_MS,
    lines: [
      { ja: '▸ 同じ操作(R5 → R3)を変更前後で再生', en: '▸ Replay the same edit (R5 → R3) before and after' },
      { ja: '▸ Before: 過去不具合の警告(R5に戻すことを推奨)', en: '▸ Before: past-defect warning (revert to R5)' },
      { ja: '▸ After: 経路に信号 → 新法規を踏まえた警告', en: '▸ After: signal on the new route → regulation-aware warning' },
      { ja: '✓ 承認者のレビュー待ち', en: '✓ Ready for the approver' },
    ],
  },
];
