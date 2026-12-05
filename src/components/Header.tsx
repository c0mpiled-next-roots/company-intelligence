import { useT } from '../i18n';
import { useDemo } from '../state/context';

export function Header() {
  const { state, dispatch, live } = useDemo();
  const { t } = useT();
  const deployed = state.patched;
  const showChips = deployed && ['applyingUpdate', 'updated', 'consulting', 'newWarning'].includes(state.phase);
  const langLocked = state.phase === 'factoryRunning';
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-mark" aria-hidden>
          ◆
        </span>
        <span className="brand-name">SenpAI</span>
        <span className="brand-tag">{t('app.tagline')}</span>
      </div>
      <div className="part-info">
        <span className="part-label">{t('header.part')}</span>
        <span className="part-name">{t('header.partName')}</span>
        <span className="part-mat">{t('header.material')}</span>
      </div>
      <div className={`deploy-chips${state.phase === 'applyingUpdate' ? ' is-animating' : ''}`}>
        {showChips && (
          <>
            <span className="chip chip-ok" data-testid="deploy-chip">
              {t('chip.deployed')}
            </span>
            <span className="chip">{t('chip.brain')}</span>
            <span className="chip">{t('chip.agent')}</span>
            <span className="chip">{t('chip.route')}</span>
          </>
        )}
      </div>
      <div className="header-right">
        <span
          className={`ticket-badge${state.ticketIssued ? (deployed ? ' is-done' : ' is-open') : ''}`}
          data-testid="ticket-badge"
        >
          <span className="ticket-icon" aria-hidden>
            ●
          </span>
          {state.ticketIssued ? t(deployed ? 'header.ticketDeployed' : 'header.ticketOpen') : t('header.noTicket')}
        </span>
        <span
          className={`live-badge is-${live}`}
          data-testid="live-badge"
          title={live === 'live' ? t('header.liveTitle') : t('header.recordedTitle')}
        >
          <span className="live-dot" aria-hidden />
          {live === 'checking' ? t('header.checking') : live === 'live' ? t('header.live') : t('header.recorded')}
        </span>
        <div className="lang-toggle" title={langLocked ? t('header.langLocked') : undefined}>
          {(['ja', 'en'] as const).map((lg) => (
            <button
              key={lg}
              className={state.lang === lg ? 'is-active' : ''}
              disabled={langLocked}
              onClick={() => dispatch({ type: 'SET_LANG', lang: lg })}
              data-testid={`lang-${lg}`}
            >
              {lg === 'ja' ? '日本語' : 'EN'}
            </button>
          ))}
        </div>
        <button
          className="restart-button"
          onClick={() => dispatch({ type: 'RESET' })}
          title="Shift+R"
          data-testid="restart-button"
        >
          ↺ {t('warn.restart')}
        </button>
      </div>
    </header>
  );
}
