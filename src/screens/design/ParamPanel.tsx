import { useT } from '../../i18n';
import { useDemo } from '../../state/context';
import { canEditR, THICKNESS_MAX, THICKNESS_MIN } from '../../state/demo';

export function ParamPanel() {
  const { state, dispatch } = useDemo();
  const { t } = useT();
  return (
    <div className="param-panel">
      <div className="param-title">{t('param.title')}</div>
      <label className="param-row">
        <span>{t('param.thickness')}</span>
        <input
          type="range"
          min={THICKNESS_MIN}
          max={THICKNESS_MAX}
          step={1}
          value={state.thickness}
          onChange={(e) => dispatch({ type: 'SET_THICKNESS', value: Number(e.target.value) })}
          data-testid="thickness-slider"
        />
        <output>{state.thickness} mm</output>
      </label>
      <div className="param-row">
        <span>{t('param.fillet')}</span>
        <div className="seg">
          {([5, 3] as const).map((r) => (
            <button
              key={r}
              className={state.r === r ? 'is-active' : ''}
              disabled={!canEditR(state.phase)}
              onClick={() => dispatch({ type: 'SET_R', r })}
              data-testid={`r${r}-button`}
            >
              R{r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
