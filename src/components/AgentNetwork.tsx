import { AGENT_VIEWBOX, depts, type Agent, type AgentNetworkData, type Route } from '../data/agents';
import { useT } from '../i18n';

type Props = {
  data: AgentNetworkData;
  /** Playing the update animation after returning from the factory */
  animateUpdate?: boolean;
  /** Consulting over the new route (strong signal flow) */
  consulting?: boolean;
  compact?: boolean;
  /** Agents currently issuing a warning */
  active?: string[];
};

function routePath(a: Agent, b: Agent): string {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(40, len * 0.18);
  const cx = mx - (dy / len) * bend;
  const cy = my + (dx / len) * bend;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

export function AgentNetwork({ data, animateUpdate, consulting, compact, active = [] }: Props) {
  const { l } = useT();
  const byId = new Map(data.agents.map((a) => [a.id, a]));
  const pathOf = (r: Route) => {
    const a = byId.get(r.from);
    const b = byId.get(r.to);
    return a && b ? routePath(a, b) : null;
  };
  return (
    <svg
      className={`agent-net${animateUpdate ? ' is-updating' : ''}${consulting ? ' is-consulting' : ''}${
        compact ? ' is-compact' : ''
      }`}
      viewBox={`0 0 ${AGENT_VIEWBOX.w} ${AGENT_VIEWBOX.h}`}
      role="img"
      aria-label="Agents"
    >
      <defs>
        <radialGradient id="neuron-glow">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {depts.map((d) => (
        <g key={d.id} className={`island d-${d.id}`}>
          <circle cx={d.cx} cy={d.cy} r={d.r} />
          <g className="island-orbit" style={{ transformOrigin: `${d.cx}px ${d.cy}px` }} aria-hidden="true">
            <circle className="island-ticks" cx={d.cx} cy={d.cy} r={d.r + 5} />
            <path
              className="island-arc"
              d={`M ${d.cx + d.r + 9} ${d.cy} A ${d.r + 9} ${d.r + 9} 0 0 1 ${d.cx} ${d.cy + d.r + 9}`}
            />
          </g>
          <text x={d.cx} y={d.cy - d.r + 14} textAnchor="middle">
            {l(d.label)}
          </text>
        </g>
      ))}
      <g className="routes">
        {data.routes.map((r) => {
          const d = pathOf(r);
          if (!d) return null;
          const key = `${r.from}->${r.to}`;
          return (
            <g key={key} className={`route${r.added ? ' is-added' : ''}`} data-testid={r.added ? 'route-added' : undefined}>
              <path className="route-line" d={d} pathLength={100} />
              {!r.added && <path className="route-pulse" d={d} pathLength={100} aria-hidden="true" />}
              {r.added && (
                <>
                  <path className="route-flow" d={d} pathLength={100} />
                  {[0, 1, 2].map((i) => (
                    <circle key={i} className="signal" r={consulting ? 5 : 3.2}>
                      <animateMotion
                        dur={consulting ? '0.75s' : '2.4s'}
                        begin={`${(i * (consulting ? 0.25 : 0.8)).toFixed(2)}s`}
                        repeatCount="indefinite"
                        path={d}
                      />
                    </circle>
                  ))}
                </>
              )}
            </g>
          );
        })}
      </g>
      {data.agents.map((a) => (
        <g
          key={a.id}
          className={`neuron d-${a.dept}${a.updated ? ' is-updated' : ''}${
            (consulting && (a.id === 'regulatory' || a.id === 'structure')) || active.includes(a.id) ? ' is-talking' : ''
          }`}
          transform={`translate(${a.x} ${a.y})`}
          data-testid={`agent-${a.id}`}
        >
          <circle className="halo" r={26} fill="url(#neuron-glow)" />
          <circle className="orbit" r={compact ? 16 : 19} aria-hidden="true" />
          <circle className="core" r={compact ? 11 : 13} />
          <text className="agent-label" y={compact ? 24 : 28} textAnchor="middle">
            {l(a.label)}
          </text>
          <text className="agent-version" y={4} textAnchor="middle" data-testid={`agent-${a.id}-version`}>
            {a.version}
          </text>
        </g>
      ))}
    </svg>
  );
}
