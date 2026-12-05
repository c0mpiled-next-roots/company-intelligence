import { useEffect, useState } from 'react';
import { AgentNetwork } from '../../components/AgentNetwork';
import { BrainGraph } from '../../components/BrainGraph';
import { warningAfterDeploy, warningBeforeDeploy } from '../../data/rules';
import { BEFORE_AFTER_LOOP_MS } from '../../factory/script';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';
import { agentsFor, brainFor } from '../../state/derived';
import { CadSketch } from './CadSketch';

/** Stage within one loop: 0=R5, 1=changed to R3, 2=consulting (right side only), 3=warning */
function stageAt(frac: number): 0 | 1 | 2 | 3 {
  if (frac < 0.14) return 0;
  if (frac < 0.3) return 1;
  if (frac < 0.5) return 2;
  return 3;
}

function Side({ after, stage }: { after: boolean; stage: 0 | 1 | 2 | 3 }) {
  const { t, l } = useT();
  const r = stage === 0 ? 5 : 3;
  const warning = after ? warningAfterDeploy : warningBeforeDeploy;
  const consulting = after && stage === 2;
  const showWarning = stage === 3 || (!after && stage >= 2);
  return (
    <div className={`ba-side ${after ? 'is-after' : 'is-before'}`} data-testid={after ? 'ba-after' : 'ba-before'}>
      <div className="ba-head">
        <span className="ba-tag">{t(after ? 'ba.after' : 'ba.before')}</span>
        <span className="ba-sub">{t(after ? 'ba.afterSub' : 'ba.beforeSub')}</span>
      </div>
      <div className="ba-grid">
        <div className="ba-cell ba-cad">
          <CadSketch r={r} thickness={10} alert={showWarning ? (after ? 'ok' : 'warn') : 'none'} />
          <span className="ba-op">{t('ba.op')}</span>
        </div>
        <div className={`ba-cell ba-warning tone-${after ? 'ok' : 'warn'}${showWarning ? ' is-shown' : ''}`}>
          {showWarning ? (
            <>
              <div className="ba-warning-msg">{l(warning.message)}</div>
              <div className="ba-warning-src">— {l(warning.source)}</div>
            </>
          ) : consulting ? (
            <div className="ba-warning-wait">
              <span className="spinner" aria-hidden /> {t('consult.running')}
            </div>
          ) : (
            <div className="ba-warning-wait dim">R{r}</div>
          )}
        </div>
        <div className="ba-cell ba-graph">
          <BrainGraph data={brainFor(after)} compact />
        </div>
        <div className="ba-cell ba-graph">
          <AgentNetwork data={agentsFor(after)} compact consulting={consulting} />
        </div>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  const { speed } = useDemo();
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(start);
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => window.clearInterval(id);
  }, []);
  const loop = BEFORE_AFTER_LOOP_MS * speed;
  const stage = stageAt(((now - start) % loop) / loop);
  return (
    <div className="before-after" data-testid="before-after" data-stage={stage}>
      <Side after={false} stage={stage} />
      <Side after stage={stage} />
    </div>
  );
}
