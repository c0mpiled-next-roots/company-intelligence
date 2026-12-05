import { useEffect } from 'react';
import { warningAfterDeploy, warningBeforeDeploy } from '../../data/rules';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';
import { RejectReasons } from './RejectReasons';
import { TicketToast } from './TicketToast';
import { WarningCard } from './WarningCard';

/** How long the "reason recorded" toast stays */
export const REASON_TOAST_MS = 2600;
/** How long the signal flows on the new route */
export const CONSULT_MS = 1500;
/** Length of the update animation after returning */
export const UPDATE_ANIMATION_MS = 3200;

/** Warnings, reason picker, and toasts overlaid on the lower CAD area. Also advances the timed phases. */
export function DesignOverlay() {
  const { state, dispatch, speed } = useDemo();
  const { t } = useT();
  const { phase } = state;

  useEffect(() => {
    const timers: Record<string, [number, () => void]> = {
      reasonRecorded: [REASON_TOAST_MS, () => dispatch({ type: 'REASON_TOAST_DONE' })],
      consulting: [CONSULT_MS, () => dispatch({ type: 'CONSULT_DONE' })],
      applyingUpdate: [UPDATE_ANIMATION_MS, () => dispatch({ type: 'UPDATE_ANIMATION_DONE' })],
    };
    const entry = timers[phase];
    if (!entry) return;
    const id = window.setTimeout(entry[1], entry[0] * speed);
    return () => window.clearTimeout(id);
  }, [phase, dispatch, speed]);

  return (
    <div className="design-overlay">
      {phase === 'warned' && (
        <WarningCard
          warning={warningBeforeDeploy}
          tone="warn"
          testId="warning-card"
          actions={
            <>
              <button className="ghost" onClick={() => dispatch({ type: 'REVERT_R5' })} data-testid="revert-button">
                {t('warn.revert')}
              </button>
              <button className="danger" onClick={() => dispatch({ type: 'REJECT' })} data-testid="reject-button">
                {t('warn.reject')}
              </button>
            </>
          }
        />
      )}
      {phase === 'askingReason' && <RejectReasons />}
      {phase === 'reasonRecorded' && (
        <div className="toast" data-testid="recorded-toast">
          ✓ {t('toast.recorded')}
        </div>
      )}
      {phase === 'ticketIssued' && <TicketToast />}
      {phase === 'consulting' && (
        <div className="toast toast-consult" data-testid="consulting">
          <span className="spinner" aria-hidden /> {t('consult.running')}
        </div>
      )}
      {phase === 'newWarning' && (
        <WarningCard
          warning={warningAfterDeploy}
          tone="ok"
          testId="new-warning"
          actions={
            <button className="ghost" onClick={() => dispatch({ type: 'DISMISS_WARNING' })} data-testid="ack-button">
              {t('warn.ack')}
            </button>
          }
        />
      )}
    </div>
  );
}
