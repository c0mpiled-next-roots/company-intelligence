import type { AgentId } from '../../server/factory/candidates.js';
import type { L } from './types';

export type DeptId = 'design' | 'manufacturing' | 'governance';

export type Dept = { id: DeptId; label: L; cx: number; cy: number; r: number };

export type Agent = {
  id: AgentId;
  dept: DeptId;
  label: L;
  role: L;
  version: string;
  x: number;
  y: number;
  /** Agent updated by the patch */
  updated?: boolean;
};

export type Route = { from: AgentId; to: AgentId; added?: boolean };

export type AgentNetworkData = { agents: Agent[]; routes: Route[] };

export const AGENT_VIEWBOX = { w: 480, h: 270 };

export const depts: Dept[] = [
  { id: 'design', label: { ja: '設計本部', en: 'Design HQ' }, cx: 125, cy: 140, r: 92 },
  { id: 'manufacturing', label: { ja: 'ものづくり', en: 'Manufacturing' }, cx: 352, cy: 78, r: 72 },
  { id: 'governance', label: { ja: 'ガバナンス', en: 'Governance' }, cx: 352, cy: 208, r: 56 },
];

export const initialAgents: AgentNetworkData = {
  agents: [
    {
      id: 'structure',
      dept: 'design',
      label: { ja: '構造設計', en: 'Structural' },
      role: { ja: '形状・板厚・Rなどの設計判断', en: 'Shape, thickness and fillet decisions' },
      version: 'v2.3',
      x: 112,
      y: 112,
    },
    {
      id: 'cae',
      dept: 'design',
      label: { ja: 'CAE', en: 'CAE' },
      role: { ja: '強度・剛性の解析', en: 'Strength and stiffness analysis' },
      version: 'v1.8',
      x: 150,
      y: 186,
    },
    {
      id: 'production',
      dept: 'manufacturing',
      label: { ja: '生産技術', en: 'Production' },
      role: { ja: '成形性・加工性の判断', en: 'Formability and machinability' },
      version: 'v1.4',
      x: 318,
      y: 52,
    },
    {
      id: 'quality',
      dept: 'manufacturing',
      label: { ja: '品質保証', en: 'Quality' },
      role: { ja: '過去の不具合との照合', en: 'Checks against past defects' },
      version: 'v2.0',
      x: 390,
      y: 64,
    },
    {
      id: 'procurement',
      dept: 'manufacturing',
      label: { ja: '調達', en: 'Procurement' },
      role: { ja: '材料・部品の手配可否', en: 'Material and part availability' },
      version: 'v1.1',
      x: 350,
      y: 114,
    },
    {
      id: 'regulatory',
      dept: 'governance',
      label: { ja: '法規認証', en: 'Regulatory' },
      role: { ja: '法規への適合判断', en: 'Regulatory compliance' },
      version: 'v1.0',
      x: 328,
      y: 208,
    },
    {
      id: 'safety',
      dept: 'governance',
      label: { ja: '安全衛生', en: 'Safety' },
      role: { ja: '作業・製品の安全', en: 'Work and product safety' },
      version: 'v1.2',
      x: 384,
      y: 216,
    },
  ],
  routes: [
    { from: 'structure', to: 'cae' },
    { from: 'structure', to: 'production' },
    { from: 'quality', to: 'structure' },
    { from: 'production', to: 'procurement' },
    { from: 'quality', to: 'production' },
    { from: 'safety', to: 'production' },
    { from: 'regulatory', to: 'safety' },
  ],
};
