import { finderStars } from '../../data/finderStars';
import { readFaintStars } from '../../utils/finder-catalog';
import { lensProjection } from '../../utils/sensor-frame';

export function mountStarField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const stars = Object.values(finderStars);
  let last: [number, number, number] | undefined;
  function draw(raHours: number, dec: number, distance: number) {
    if (!ctx) return;
    last = [raHours, dec, distance];
    const project = lensProjection(...last);
    ctx.setTransform(3, 0, 0, 3, 480, 330);
    ctx.clearRect(-160, -110, 320, 220);
    for (const [ra, latitude, mag, bv] of stars) {
      const p = project(ra, latitude);
      if (!p || Math.abs(p.x) > 161 || Math.abs(p.y) > 111) continue;
      const radius = Math.max(0.48, 1.8 - mag * 0.18);
      ctx.fillStyle = bv > 0.85 ? '#ffd7a1' : bv < 0.27 ? '#adceff' : '#f5f6ff';
      ctx.globalAlpha = Math.min(1, 1.75 - mag * 0.16);
      if (mag < 4.5) {
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 8;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
  // The framing outline and the numerical calculations work offline.
  const visibility = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.intersectionRatio >= 0.35)) return;
      visibility.disconnect();
      fetch('/images/home/atlas/stars.bin', { priority: 'low' })
        .then(async (res) => {
          if (!res.ok) return;
          readFaintStars(new DataView(await res.arrayBuffer()), (ra, dec, mag, bv) =>
            stars.push([ra, dec, mag, bv])
          );
          if (last) draw(...last);
        })
        .catch(() => {
          /* Use the bright guide stars alone. */
        });
    },
    { threshold: 0.35 }
  );
  visibility.observe(canvas);
  return draw;
}
