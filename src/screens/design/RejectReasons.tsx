import { useState } from 'react';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';
import type { ReasonId } from '../../state/demo';

const REASONS: { id: ReasonId; key: 'reason.interference' | 'reason.cae' | 'reason.regulation' }[] = [
  { id: 'interference', key: 'reason.interference' },
  { id: 'cae', key: 'reason.cae' },
  { id: 'regulation', key: 'reason.regulation' },
];

export function RejectReasons() {
  const { dispatch } = useDemo();
  const { t } = useT();
  const [text, setText] = useState('');
  return (
    <div className="reasons-card" data-testid="reasons-card">
      <div className="reasons-head">
        <span className="warning-badge">{t('warn.badge')}</span>
        <span>{t('reason.question')}</span>
      </div>
      <div className="reasons-list">
        {REASONS.map((r) => (
          <button
            key={r.id}
            className="reason-option"
            onClick={() => dispatch({ type: 'CHOOSE_REASON', reason: r.id })}
            data-testid={`reason-${r.id}`}
          >
            <span className="reason-radio" aria-hidden />
            {t(r.key)}
          </button>
        ))}
      </div>
      <form
        className="reasons-free"
        onSubmit={(e) => {
          e.preventDefault();
          dispatch({ type: 'SUBMIT_FREE_REASON', text });
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('reason.freePlaceholder')}
          data-testid="reason-free"
        />
        <button type="submit" disabled={text.trim() === ''} data-testid="reason-submit">
          {t('reason.submit')}
        </button>
      </form>
      <button className="link-button" onClick={() => dispatch({ type: 'CANCEL_REASON' })}>
        ← {t('reason.back')}
      </button>
    </div>
  );
}
