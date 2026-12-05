import { BRAIN_VIEWBOX, type BrainGraphData, type BrainNode } from '../data/brain';
import { useT } from '../i18n';
import { textWidth } from './textWidth';

type Props = {
  data: BrainGraphData;
  /** Playing the update animation after returning from the factory */
  animateUpdate?: boolean;
  compact?: boolean;
  /** Nodes highlighted as evidence for the current warning */
  highlight?: string[];
};

const KIND_CLASS: Record<BrainNode['kind'], string> = {
  part: 'k-part',
  generation: 'k-gen',
  revision: 'k-rev',
  document: 'k-doc',
};

export function BrainGraph({ data, animateUpdate, compact, highlight = [] }: Props) {
  const { l } = useT();
  const byId = new Map(data.nodes.map((n) => [n.id, n]));
  return (
    <svg
      className={`brain-graph${animateUpdate ? ' is-updating' : ''}${compact ? ' is-compact' : ''}`}
      viewBox={`0 0 ${BRAIN_VIEWBOX.w} ${BRAIN_VIEWBOX.h}`}
      role="img"
      aria-label="Company Brain"
    >
      <g className="edges">
        {data.edges.map((e) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          return (
            <line
              key={`${e.from}-${e.to}`}
              className={`edge${e.added ? ' is-added' : ''}${highlight.includes(e.from) && highlight.includes(e.to) ? ' is-hl' : ''}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              style={{ ['--len' as string]: len }}
              data-testid={e.added ? 'brain-edge-added' : undefined}
            />
          );
        })}
      </g>
      <g className="nodes">
        {data.nodes.map((n) => {
          const label = l(n.label);
          const sub = n.sub && !compact ? l(n.sub) : '';
          const w = Math.max(textWidth(label, 12), textWidth(sub, 9.5)) + 22;
          const h = sub ? 36 : 24;
          return (
            <g
              key={n.id}
              className={`node ${KIND_CLASS[n.kind]}${n.added ? ' is-added' : ''}${highlight.includes(n.id) ? ' is-hl' : ''}`}
              transform={`translate(${n.x} ${n.y})`}
              data-testid={n.added ? 'brain-node-added' : `brain-node-${n.id}`}
            >
              <g className="node-body">
                <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} />
                <text className="node-label" y={sub ? -3 : 4} textAnchor="middle">
                  {label}
                </text>
                {sub && (
                  <text className="node-sub" y={11} textAnchor="middle">
                    {sub}
                  </text>
                )}
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
