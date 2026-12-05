/** Rough text width estimate for SVG (a full-width character equals the font size) */
export function textWidth(s: string, fontSize: number): number {
  let w = 0;
  for (const ch of s) w += ch.charCodeAt(0) > 0x2000 ? fontSize : fontSize * 0.6;
  return w;
}
