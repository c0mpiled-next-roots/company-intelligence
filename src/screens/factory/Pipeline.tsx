import { LLM_STEPS, STAGES, STEP_LABEL, type StepId } from '../../factory/steps';
import { useT } from '../../i18n';
import { useDemo } from '../../state/context';
import { StatusIcon } from './StatusIcon';

const isLlm = (id: StepId) => (LLM_STEPS as readonly StepId[]).includes(id);

export function Pipeline() {
  const { state, dispatch } = useDemo();
  const { t } = useT();
  return (
    <div className="pipeline" data-testid="pipeline">
      {STAGES.map((stage, i) => {
        const multi = stage.steps.length > 1;
        return (
          <div key={stage.no} className="stage-wrap">
            {i > 0 && <div className={`stage-link${state.steps[stage.steps[0]].status !== 'pending' ? ' is-on' : ''}`} />}
            <div className={`stage${multi ? ' is-multi' : ''}`}>
              <div className="stage-head">
                <span className="stage-no">{stage.no}</span>
                <span className="stage-name">{t(stage.key)}</span>
              </div>
              <div className="stage-jobs">
                {stage.steps.map((id) => {
                  const s = state.steps[id];
                  return (
                    <button
                      key={id}
                      className={`job st-${s.status}${state.selectedStep === id ? ' is-selected' : ''}`}
                      onClick={() => dispatch({ type: 'SELECT_STEP', step: id })}
                      data-testid={`step-${id}`}
                      data-status={s.status}
                      data-source={s.source ?? ''}
                    >
                      <StatusIcon status={s.status} />
                      <span className="job-name">{multi ? t(STEP_LABEL[id]) : t(`status.${s.status}`)}</span>
                      {isLlm(id) && s.source && s.source !== 'script' && (
                        <span className={`src-badge src-${s.source}`}>{s.source === 'live' ? 'LIVE' : 'REC'}</span>
                      )}
                      {s.attempt && s.attempt > 1 && <span className="attempt">×{s.attempt}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
