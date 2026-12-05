import { flangeProfile } from '../design/flangeProfile';

/** Static CAD view (cross-section) for Before/After, drawn in SVG to avoid extra WebGL contexts */
export function CadSketch({ r, thickness, alert }: { r: 5 | 3; thickness: number; alert: 'none' | 'warn' | 'ok' }) {
  const pts = flangeProfile(thickness, r);
  const half = (sign: 1 | -1) => pts.map(([x, y]) => `${(sign * x).toFixed(1)},${(-y).toFixed(1)}`).join(' ');
  return (
    <svg className={`cad-sketch is-${alert}`} viewBox="-75 -44 150 58" role="img" aria-label={`R${r}`}>
      <defs>
        <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" className="hatch-line" />
        </pattern>
      </defs>
      <line x1="-72" y1="0" x2="72" y2="0" className="ground" />
      <line x1="0" y1="-42" x2="0" y2="6" className="axis" />
      <polygon points={half(1)} className="section" />
      <polygon points={half(-1)} className="section" />
      <circle cx={26 + r * 1.6 * 0.3} cy={-(thickness + r * 1.6 * 0.3)} r={5.5} className="fillet-mark" />
      <text x={38} y={-thickness - 12} className="fillet-label">
        R{r}
      </text>
    </svg>
  );
}
