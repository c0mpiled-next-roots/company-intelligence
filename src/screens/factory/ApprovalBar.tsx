import { ticket128 } from '../../data/ticket';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';

export function ApprovalBar() {
  const { state, dispatch } = useDemo();
  const { t, l } = useT();
  if (state.phase === 'awaitingApproval') {
    return (
      <div className="approval-bar" data-testid="approval-bar">
        <div className="approval-text">
          <span className="approver">
            {t('approve.approver')}: <strong>{l(ticket128.approver)}</strong>
          </span>
          <span className="approval-summary">{t('approve.summary')}</span>
        </div>
        <button className="primary big" onClick={() => dispatch({ type: 'APPROVE' })} data-testid="approve-button">
          {t('approve.button')} · {l(ticket128.approver)}
        </button>
      </div>
    );
  }
  if (state.phase === 'deployed') {
    return (
      <div className="approval-bar is-done" data-testid="deployed-bar">
        <div className="approval-text">
          <span className="deployed-text">✓ {t('deploy.done')}</span>
          <span className="approval-summary">
            {t('chip.brain')} · {t('chip.agent')} · {t('chip.route')}
          </span>
        </div>
        <button className="primary big" onClick={() => dispatch({ type: 'BACK_TO_DESIGN' })} data-testid="back-to-design">
          ← {t('factory.back')}
        </button>
      </div>
    );
  }
  return null;
}
