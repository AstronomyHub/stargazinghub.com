// Orthographic projection, matching the App’s AstronomyEventGlyph. The limb and
// terminator reverse independently at full moon and at the quarters.
export function moonSvgPath(phaseDegrees: number): string {
  const angle = ((phaseDegrees % 360) + 360) % 360;
  const terminator = 68 * Math.cos(angle * Math.PI / 180);
  const waxing = angle <= 180;
  const gibbous = angle >= 90 && angle < 270;
  // The return arc runs from south to north. Use the limb's sweep for a
  // gibbous disk and the opposite sweep for a crescent on either side.
  const sweep = waxing === gibbous ? 1 : 0;
  const rx = Math.abs(terminator).toFixed(2);
  return `M90 22A68 68 0 0 ${waxing ? 1 : 0} 90 158A${rx} 68 0 0 ${sweep} 90 22Z`;
}
