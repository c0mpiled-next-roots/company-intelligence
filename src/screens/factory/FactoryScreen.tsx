import { ticket128 } from '../../data/ticket';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';
import { ApprovalBar } from './ApprovalBar';
import { BeforeAfter } from './BeforeAfter';
import { Pipeline } from './Pipeline';
import { StepLog } from './StepLog';

export function FactoryScreen() {
  const { state } = useDemo();
  const { t, l } = useT();
  const step = state.selectedStep;
  const showBA = step === 'beforeAfter' && state.steps.beforeAfter.status !== 'pending';
  return (
    <main className="factory" data-testid="screen-factory">
      <div className="factory-top">
        <div className="wf-title">
          <span className="wf-icon" aria-hidden>
            ⚙
          </span>
          <span className="wf-name">{t('factory.title')}</span>
          <span className="wf-file">{t('factory.workflow')}</span>
          <span className="wf-trigger">{t('factory.trigger')}</span>
        </div>
        <div className="wf-ticket">
          <span className="ticket-no">#{ticket128.id}</span>
          <span className="tag tag-amber">{l(ticket128.type)}</span>
          <span className="wf-goal">
            {t('ticket.goal')}: {l(ticket128.goal)}
          </span>
        </div>
      </div>
      <Pipeline />
      <div className={`factory-body${showBA ? ' with-ba' : ''}`}>
        {showBA && <BeforeAfter />}
        <StepLog key={step} step={step} />
      </div>
      <ApprovalBar />
    </main>
  );
}
