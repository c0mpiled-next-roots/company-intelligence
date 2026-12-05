/** Flange cross-section as (radius, height), revolved into a solid. Units are roughly mm. */
export const FLANGE = {
  bore: 14,
  hub: 26,
  outer: 62,
  hubHeight: 22,
  boltCircle: 46,
  boltHole: 4.5,
  /** Scale applied to the fillet so it is easier to see (without changing the overall look) */
  filletScale: 1.6,
};

export function flangeProfile(thickness: number, r: number): [number, number][] {
  const f = r * FLANGE.filletScale;
  const t = thickness;
  // Corner points are duplicated so the lathe normals switch at corners and edges look crisp
  const pts: [number, number][] = [
    [FLANGE.bore, 0],
    [FLANGE.outer, 0],
    [FLANGE.outer, 0],
    [FLANGE.outer, t],
    [FLANGE.outer, t],
    [FLANGE.hub + f, t],
  ];
  // Concave fillet centered at (hub + f, t + f)
  const cx = FLANGE.hub + f;
  const cy = t + f;
  const seg = 10;
  for (let i = 1; i < seg; i++) {
    const a = -Math.PI / 2 - (Math.PI / 2) * (i / seg);
    pts.push([cx + f * Math.cos(a), cy + f * Math.sin(a)]);
  }
  pts.push(
    [FLANGE.hub, t + f],
    [FLANGE.hub, t + FLANGE.hubHeight],
    [FLANGE.hub, t + FLANGE.hubHeight],
    [FLANGE.bore, t + FLANGE.hubHeight],
    [FLANGE.bore, t + FLANGE.hubHeight],
    [FLANGE.bore, 0],
    [FLANGE.bore, 0],
  );
  return pts;
}

/** Point in the middle of the fillet (45°) */
export function filletMidPoint(thickness: number, r: number): [number, number] {
  const f = r * FLANGE.filletScale;
  const a = (-3 * Math.PI) / 4;
  return [FLANGE.hub + f + f * Math.cos(a), thickness + f + f * Math.sin(a)];
}
