// Six bytes per star, encoded by scripts/sync-finder.mjs.
export function readFaintStars(
  data: DataView,
  visit: (ra: number, dec: number, mag: number, bv: number) => void
) {
  for (let i = 0; i + 6 <= data.byteLength; i += 6) {
    visit(
      (data.getUint16(i, true) * 360) / 65535,
      (data.getUint16(i + 2, true) * 180) / 65535 - 90,
      (data.getUint8(i + 4) - 20) / 10,
      (data.getUint8(i + 5) - 40) / 50
    );
  }
}
