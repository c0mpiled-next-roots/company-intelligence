import type { Warning } from '../../data/rules';
import { useT } from '../../i18n';

type Props = {
  warning: Warning;
  tone: 'warn' | 'ok';
  actions: React.ReactNode;
  testId: string;
};

export function WarningCard({ warning, tone, actions, testId }: Props) {
  const { l, t } = useT();
  return (
    <div className={`warning-card tone-${tone}`} data-testid={testId} role="alert">
      <div className="warning-head">
        <span className="warning-badge">{t('warn.badge')}</span>
        <span className="warning-title">{l(warning.title)}</span>
      </div>
      <p className="warning-message">{l(warning.message)}</p>
      <div className="warning-foot">
        <span className="warning-source">— {l(warning.source)}</span>
        <div className="warning-actions">{actions}</div>
      </div>
    </div>
  );
}
