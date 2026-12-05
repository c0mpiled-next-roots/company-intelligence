import type { L } from './types';

export const ticket128 = {
  id: 128,
  type: { ja: '新規法規対応', en: 'New regulation' } as L,
  title: { ja: 'UN-R100 改定に伴う R 部の判断の更新', en: 'Update fillet guidance for the UN-R100 revision' } as L,
  goal: {
    ja: '同じ操作(R5 → R3)をしたときに、新しい法規を踏まえた警告に変わること',
    en: 'The same edit (R5 → R3) produces a warning that reflects the new regulation',
  } as L,
  reason: { ja: '法規が変わった', en: 'The regulation changed' } as L,
  part: 'FLG-SUS-001',
  approver: { ja: '設計部長', en: 'Head of Design' } as L,
};
