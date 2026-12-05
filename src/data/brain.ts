import type { L } from './types';

export type BrainNodeKind = 'part' | 'generation' | 'revision' | 'document';

export type BrainNode = {
  id: string;
  kind: BrainNodeKind;
  label: L;
  sub?: L;
  x: number;
  y: number;
  /** Node added by the patch (drawn with a thick green border) */
  added?: boolean;
};

export type BrainEdge = { from: string; to: string; added?: boolean };

export type BrainGraphData = { nodes: BrainNode[]; edges: BrainEdge[] };

export const BRAIN_VIEWBOX = { w: 480, h: 250 };

export const initialBrain: BrainGraphData = {
  nodes: [
    {
      id: 'flg-sus-001',
      kind: 'part',
      label: { ja: 'FLG-SUS-001', en: 'FLG-SUS-001' },
      sub: { ja: 'フランジ / SUS304', en: 'Flange / SUS304' },
      x: 215,
      y: 128,
    },
    {
      id: 'gen-2020',
      kind: 'generation',
      label: { ja: '2020年モデル', en: '2020 model' },
      x: 72,
      y: 62,
    },
    {
      id: 'gen-2025',
      kind: 'generation',
      label: { ja: '2025年モデル', en: '2025 model' },
      x: 72,
      y: 196,
    },
    {
      id: 'rev-r5-r3',
      kind: 'revision',
      label: { ja: '△R5→R3', en: '△R5→R3' },
      sub: { ja: '改訂案', en: 'Revision' },
      x: 330,
      y: 78,
    },
    {
      id: 'doc-flg-2019-10',
      kind: 'document',
      label: { ja: '不具合報告書', en: 'Defect report' },
      sub: { ja: 'FLG-2019-10 割れ', en: 'FLG-2019-10 crack' },
      x: 352,
      y: 196,
    },
    {
      id: 'doc-ds-flg-03',
      kind: 'document',
      label: { ja: '設計基準書', en: 'Design standard' },
      sub: { ja: 'DS-FLG-03', en: 'DS-FLG-03' },
      x: 205,
      y: 222,
    },
  ],
  edges: [
    { from: 'gen-2020', to: 'flg-sus-001' },
    { from: 'gen-2025', to: 'flg-sus-001' },
    { from: 'flg-sus-001', to: 'rev-r5-r3' },
    { from: 'rev-r5-r3', to: 'doc-flg-2019-10' },
    { from: 'flg-sus-001', to: 'doc-flg-2019-10' },
    { from: 'doc-ds-flg-03', to: 'flg-sus-001' },
  ],
};
