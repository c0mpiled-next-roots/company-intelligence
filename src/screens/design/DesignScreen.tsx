import { AgentNetwork } from '../../components/AgentNetwork';
import { BrainGraph } from '../../components/BrainGraph';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';
import { agentsFor, brainFor } from '../../state/derived';
import { ErrorBoundary } from '../../components/ErrorBoundary';
import { CadSketch } from '../factory/CadSketch';
import { CadViewer } from './CadViewer';
import { DesignOverlay } from './DesignOverlay';
import { ParamPanel } from './ParamPanel';

export function DesignScreen() {
  const { state } = useDemo();
  const { t } = useT();
  const applying = state.phase === 'applyingUpdate';
  const alert =
    state.phase === 'warned' || state.phase === 'askingReason'
      ? 'warn'
      : state.phase === 'newWarning' || state.phase === 'consulting'
        ? 'ok'
        : 'none';
  const warnedOld = state.phase === 'warned' || state.phase === 'askingReason';
  const warnedNew = state.phase === 'consulting' || state.phase === 'newWarning';
  const brainHighlight = warnedOld ? ['rev-r5-r3', 'doc-flg-2019-10'] : warnedNew ? ['unr100-revision', 'rev-r5-r3'] : [];
  const activeAgents = warnedOld ? ['quality'] : state.phase === 'newWarning' ? ['regulatory', 'structure'] : [];
  return (
    <main className="design" data-testid="screen-design">
      <section className="panel cad-panel">
        <div className="panel-head">
          <span>{t('panel.cad')}</span>
          <span className="panel-hint">{t('cad.hint')}</span>
        </div>
        <ErrorBoundary
          fallback={
            <div className="cad-canvas cad-fallback">
              <CadSketch r={state.r} thickness={state.thickness} alert={alert} />
            </div>
          }
        >
          <CadViewer thickness={state.thickness} r={state.r} alert={alert} />
        </ErrorBoundary>
        <ParamPanel />
        <DesignOverlay />
      </section>
      <section className="panel brain-panel">
        <div className="panel-head">
          <span>{t('panel.brain')}</span>
          <span className="legend">
            <i className="lg k-part" />
            <i className="lg k-gen" />
            <i className="lg k-rev" />
            <i className="lg k-doc" />
          </span>
        </div>
        <BrainGraph data={brainFor(state.patched)} animateUpdate={applying} highlight={brainHighlight} />
      </section>
      <section className="panel agent-panel">
        <div className="panel-head">
          <span>{t('panel.agents')}</span>
          <span className="panel-hint">{t('panel.agentsSub')}</span>
        </div>
        <AgentNetwork
          data={agentsFor(state.patched)}
          animateUpdate={applying}
          consulting={state.phase === 'consulting'}
          active={activeAgents}
        />
      </section>
    </main>
  );
}
