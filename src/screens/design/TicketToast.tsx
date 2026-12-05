import { ticket128 } from '../../data/ticket';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';

export function TicketToast() {
  const { dispatch } = useDemo();
  const { t, l } = useT();
  return (
    <div className="ticket-toast" data-testid="ticket-toast">
      <div className="ticket-toast-head">
        <span className="ticket-no">#{ticket128.id}</span>
        <span>{t('ticket.issued')}</span>
      </div>
      <div className="ticket-title">{l(ticket128.title)}</div>
      <dl className="ticket-meta">
        <dt>{t('ticket.type')}</dt>
        <dd>
          <span className="tag tag-amber">{l(ticket128.type)}</span>
        </dd>
        <dt>{t('ticket.goal')}</dt>
        <dd>{l(ticket128.goal)}</dd>
      </dl>
      <button className="primary" onClick={() => dispatch({ type: 'OPEN_FACTORY' })} data-testid="open-factory">
        {t('ticket.open')} →
      </button>
    </div>
  );
}
