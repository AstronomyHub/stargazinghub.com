const rad = Math.PI / 180;

// North up, east left. A rectilinear lens projects onto a tangent plane.
// Scale the whole sensor into the preview, keeping square cameras square.
export function sensorFrame(width: number, height: number, focal: number, size: number) {
  const scale = Math.min(300 / width, 200 / height);
  const distance = Math.max(1, focal) * scale;
  return {
    width: width * scale,
    height: height * scale,
    distance,
    radius: distance * Math.tan((size * rad) / 2),
  };
}

export function lensProjection(raHours: number, dec: number, distance: number) {
  const d = dec * rad;
  const sin = Math.sin(d),
    cos = Math.cos(d);
  return (starRA: number, starDec: number) => {
    const delta = (starRA - raHours * 15) * rad;
    const z = Math.sin(starDec * rad),
      r = Math.cos(starDec * rad);
    const meridian = Math.cos(delta) * r;
    const depth = sin * z + cos * meridian;
    if (depth <= 0) return null;
    const x = (-distance * r * Math.sin(delta)) / depth;
    const y = (distance * (sin * meridian - cos * z)) / depth;
    return { x, y };
  };
}
