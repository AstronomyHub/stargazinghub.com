import { readFaintStars } from '../../utils/finder-catalog.ts';
import { patterns, finderStars } from '../../data/finderStars.ts';

export type Point = [number, number];
type Vector = [number, number, number];
type View = [number, number, number, number, number, number];
interface Lesson {
  view: View;
  figures: (keyof typeof patterns)[];
  from: number[];
  trace: number[];
  labels: [number, number, number][];
}

// Camera RA, Dec, roll, horizontal and vertical framing offsets, field width.
// HR identifiers keep every label and pointer attached to its catalog star.
export const lessons: Lesson[] = [
  {
    view: [148, 69, 30, 11, 1, 67],
    figures: ['UMa', 'UMi'],
    from: [4295, 4301],
    trace: [4301, 424],
    labels: [
      [4905, -1, -1],
      [424, 1, 1],
    ],
  },
  {
    view: [92, -4, 22, 0, 0, 61],
    figures: ['Ori', 'CMa'],
    from: [1852, 1903, 1948],
    trace: [1948, 2491],
    labels: [
      [1903, 1, 1],
      [2491, -1, -1],
    ],
  },
  {
    view: [299, 25, -17, 0, 1, 77],
    figures: ['Cyg', 'Aql', 'Lyr'],
    from: [7001],
    trace: [7001, 7557, 7924, 7001],
    labels: [
      [7001, 1, -1],
      [7557, -1, 1],
      [7924, -1, -1],
    ],
  },
];
const rad = Math.PI / 180;
function vector(ra: number, dec: number): Vector {
  const r = Math.cos(dec * rad);
  return [r * Math.cos(ra * rad), r * Math.sin(ra * rad), Math.sin(dec * rad)];
}
export function camera([ra, dec, roll, dx, dy, field]: View, w: number, h: number) {
  const a = ra * rad,
    d = dec * rad,
    t = roll * rad;
  const ca = Math.cos(a),
    sa = Math.sin(a),
    cd = Math.cos(d),
    sd = Math.sin(d);
  const co = Math.cos(t),
    si = Math.sin(t);
  const scale = Math.min(w, h * 1.1) / field;
  // Stereographic projection with east to the left, looking out from Earth.
  return ([x, y, z]: Vector): Point => {
    const meridian = x * ca + y * sa;
    const east = x * sa - y * ca,
      down = meridian * sd - z * cd;
    const k = 2 / (1 + meridian * cd + z * sd) / rad;
    return [
      w / 2 + scale * (dx + (co * east - si * down) * k),
      h / 2 + scale * (dy + (si * east + co * down) * k),
    ];
  };
}
const guideStars = Object.entries(finderStars).map(([key, [ra, dec, mag, bv]]) => ({
  id: Number(key),
  pos: vector(ra, dec),
  mag,
  bv,
}));
export function guidePositions(view: View, w: number, h: number) {
  const project = camera(view, w, h);
  return new Map(guideStars.map((star) => [star.id, project(star.pos)]));
}

// Solve the affine image transform from the same three normalized anchors
// used by the App. The original plates are black-backed for screen blending.
function register(plate: keyof typeof patterns, point: (hr: number) => Point) {
  const [[u, v, i], [s, t, j], [p, q, k]] = patterns[plate].anchors;
  const [x, y] = point(i),
    [b, c] = point(j),
    [e, f] = point(k);
  const det = (s - u) * (q - v) - (p - u) * (t - v);
  const a1 = ((b - x) * (q - v) - (e - x) * (t - v)) / det;
  const a2 = ((c - y) * (q - v) - (f - y) * (t - v)) / det;
  const b1 = ((e - x) * (s - u) - (b - x) * (p - u)) / det;
  const b2 = ((f - y) * (s - u) - (c - y) * (p - u)) / det;
  return [a1, a2, b1, b2, x - u * a1 - v * b1, y - u * a2 - v * b2] as const;
}

const base = '/images/home/atlas/';
function sprite(rgb: string) {
  const star = document.createElement('canvas');
  star.width = star.height = 96;
  const ctx = star.getContext('2d')!;
  const light = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  for (const [at, alpha] of [
    [0, 1],
    [0.075, 1],
    [0.12, 0.65],
    [0.24, 0.27],
    [0.54, 0.07],
    [1, 0],
  ] as const)
    light.addColorStop(at, 'rgba(' + rgb + ',' + alpha + ')');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 96, 96);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(48, 48, 4, 0, Math.PI * 2);
  ctx.fill();
  return star;
}

export function mountAtlas(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const c = ctx;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-lesson]')];
  const trace = root.querySelector<HTMLButtonElement>('[data-trace]')!;
  const ink = root.querySelector<HTMLButtonElement>('[data-artwork]')!;
  const labels = [...root.querySelectorAll<HTMLElement>('[data-star-name]')];
  const motion = document.querySelector('.orbit-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => reduced.matches || motion?.hasAttribute('data-paused');
  const glow = [sprite('132,174,255'), sprite('205,222,255'), sprite('255,189,105')];
  const tint = (bv: number) => (bv < 0.27 ? 0 : bv > 0.85 ? 2 : 1);
  const faint: { pos: Vector; size: number; color: number }[] = [];
  const plates = new Map<string, HTMLImageElement>();
  let w = 0,
    h = 0,
    active = 0,
    start = 0,
    duration = 0,
    frame = 0;
  let scene = lessons[active]!,
    current = scene.view,
    origin = current;
  let guiding = false,
    artwork = true,
    entering = false,
    traceStart = 0;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function preload() {
    for (const plate of scene.figures) {
      if (plates.has(plate)) continue;
      const img = new Image();
      img.onload = schedule;
      img.src = base + patterns[plate].file;
      plates.set(plate, img);
    }
  }
  function render(time: number) {
    frame = 0;
    const progress = !duration || paused() ? 1 : Math.min(1, Math.max(0, (time - start) / duration));
    const eased = 0.5 - 0.5 * Math.cos(Math.PI * progress);
    current = origin.map((n, i) => n + (scene.view[i]! - n) * eased) as View;
    if (!entering) current[5] += 32 * Math.sin(Math.PI * eased);
    const project = camera(current, w, h);
    const zoom = Math.min(1, w / 640, h / 580);
    c.clearRect(0, 0, w, h);
    c.beginPath();
    function grid(ra: number, dec: number, first: boolean) {
      const [x, y] = project(vector(ra, dec));
      if (first) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    for (let a = 0; a < 360; a += 15) for (let d = -88; d <= 88; d += 2) grid(a, d, d === -88);
    for (let d = -80; d <= 80; d += 10) for (let a = 0; a <= 360; a += 2) grid(a, d, a === 0);
    c.lineWidth = 0.75;
    c.strokeStyle = 'rgba(134,174,236,.19)';
    c.stroke();
    const colors = ['#a4c8ff', '#e5efff', '#ffd4a7'];
    for (const { pos, size, color } of faint) {
      const [x, y] = project(pos);
      if (x < 0 || y < 0 || x > w || y > h) continue;
      const r = size * (0.56 + 0.44 * zoom);
      c.fillStyle = colors[color]!;
      c.globalAlpha = Math.min(0.88, size * 0.54);
      if (r < 2) c.fillRect(x - r / 2, y - r / 2, r, r);
      else c.drawImage(glow[color]!, x - r * 3.5, y - r * 3.5, r * 7, r * 7);
    }
    const coords = guidePositions(current, w, h);
    const at = (id: number) => coords.get(id)!;
    const fade = entering ? progress : Math.max(0, 1 - (1 - progress) * 3);
    if (fade && artwork) {
      c.globalCompositeOperation = 'screen';
      c.globalAlpha = 0.83 * fade;
      for (const key of scene.figures) {
        const img = plates.get(key);
        if (!img?.naturalWidth) continue;
        c.save();
        c.transform(...register(key, at));
        c.drawImage(img, 0, 0, 1, 1);
        c.restore();
      }
      c.globalCompositeOperation = 'source-over';
    }
    function line(ids: readonly number[], width: number, color: string) {
      c.beginPath();
      for (const id of ids) c.lineTo(...at(id));
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    }
    c.globalAlpha = fade;
    for (const key of scene.figures) {
      for (const ids of patterns[key].lines) line(ids, 1, '#cbe5ff99');
    }
    if (active === 0) line(patterns.UMa.lines[0], 1.65, '#e0edff');
    line(scene.from, 2, '#ffdb97');
    const fraction = guiding ? (paused() ? 1 : Math.min(1, Math.max(0, (time - traceStart) / 1100))) : 0;
    if (fraction) {
      const path = scene.trace.map(at);
      const len = path.slice(1).reduce((n, [x, y], i) => n + Math.hypot(x - path[i]![0], y - path[i]![1]), 0);
      c.setLineDash([len * fraction, len + 1]);
      c.shadowColor = '#ff9b31';
      c.shadowBlur = 10;
      line(scene.trace, 1.6, '#ffd991');
      c.setLineDash([]);
      c.shadowBlur = 0;
      // Mark each fifth of the distance from Dubhe to Polaris. The five
      // intervals are a visual estimate, not five exact angular separations.
      if (active === 0) {
        const [x, y] = path[0]!;
        c.save();
        c.translate(x, y);
        c.rotate(Math.atan2(path[1]![1] - y, path[1]![0] - x));
        c.beginPath();
        for (let tick = 1; tick <= 4 && tick / 5 <= fraction; tick++) {
          c.moveTo((len * tick) / 5, -5);
          c.lineTo((len * tick) / 5, 5);
        }
        c.stroke();
        c.restore();
      }
      let remaining = len * fraction;
      for (let i = 1; i < path.length; i++) {
        const [x, y] = path[i - 1]!,
          [endX, endY] = path[i]!;
        const segment = Math.hypot(endX - x, endY - y);
        if (remaining <= segment) {
          const mix = remaining / segment;
          const r = (14 + zoom * 13) * (fraction < 1 ? 1.3 : 0.6);
          c.drawImage(glow[2]!, x + (endX - x) * mix - r, y + (endY - y) * mix - r, 2 * r, 2 * r);
          break;
        }
        remaining -= segment;
      }
    }
    for (const { id, mag, bv } of guideStars) {
      const [x, y] = at(id);
      if (x < 0 || y < 0 || x > w || y > h) continue;
      const featured = scene.from.includes(id) || (fraction === 1 && scene.trace.includes(id));
      const r = Math.max(6, (6.3 - mag) * (featured ? 7.8 : 6.45)) * (0.6 + 0.4 * zoom);
      c.globalAlpha = 0.96;
      c.drawImage(glow[featured ? 2 : tint(bv)]!, x - r, y - r, r * 2, r * 2);
      if (mag < 2.2 || featured) {
        c.globalAlpha = 0.72;
        c.fillStyle = '#fff';
        for (const angle of [0, Math.PI / 2]) {
          c.save();
          c.translate(x, y);
          c.rotate(angle);
          c.beginPath();
          c.moveTo(-r * 0.46, 0);
          c.lineTo(0, -0.9);
          c.lineTo(r * 0.46, 0);
          c.lineTo(0, 0.9);
          c.fill();
          c.restore();
        }
      }
      if (featured && (active !== 1 || id === 2491)) {
        c.globalAlpha = fade;
        c.beginPath();
        c.arc(x, y, 4 + 5 * zoom, 0, 2 * Math.PI);
        c.strokeStyle = '#ffdc9d';
        c.lineWidth = 1;
        c.stroke();
      }
    }
    c.globalAlpha = 1;
    labels.forEach((label, i) => {
      const anchor = scene.labels[i];
      if (!anchor) {
        label.hidden = true;
        return;
      }
      label.hidden = false;
      if (fade === 0) {
        label.style.opacity = '0';
        return;
      }
      const [id, dx, dy] = anchor;
      const [x, y] = at(id);
      const width = label.offsetWidth;
      let left = x + dx * 15 - (dx < 0 ? width : 0);
      let vertical = dy;
      if (active === 0) {
        // The pole guide approaches from below left. Place long translations
        // above Polaris, and keep the Dipper caption clear of its handle.
        if (i === 1 && left + width > w - 10) vertical = -1;
        if (i === 0) {
          vertical = 1;
          left = x - width - 14;
        }
      }
      label.style.left = Math.max(10, Math.min(w - width - 10, left)) + 'px';
      label.style.top = y + vertical * 22 - label.offsetHeight / 2 + 'px';
      label.style.opacity = String(i === 0 ? fade : fade * Math.max(0, 5 * fraction - 4));
    });
    if (progress < 1 || (guiding && fraction < 1)) schedule();
  }
  function toggle() {
    guiding = !guiding;
    traceStart = performance.now();
    trace.setAttribute('aria-pressed', String(guiding));
    root.toggleAttribute('data-guiding', guiding);
    schedule();
  }
  trace.addEventListener('click', toggle);
  canvas.addEventListener('click', toggle);
  ink.addEventListener('click', () => {
    artwork = !artwork;
    ink.setAttribute('aria-pressed', String(artwork));
    schedule();
  });
  function select(index: number) {
    const button = tabs[index]!;
    const data = button.dataset;
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
    root.querySelector('h2')!.textContent = data.heading!;
    root.querySelector('.night-lead')!.textContent = data.body!;
    trace.querySelector('span')!.textContent = data.action!;
    canvas.setAttribute('aria-label', data.heading!);
    const names = JSON.parse(data.names!);
    labels.forEach((label, i) => (label.textContent = names[i] ?? ''));
    if (guiding) toggle();
    entering = false;
    origin = current;
    active = index;
    scene = lessons[index]!;
    start = performance.now();
    duration = paused() ? 0 : 1180;
    preload();
    schedule();
  }
  tabs.forEach((b, i) =>
    b.addEventListener('click', () => {
      if (i !== active) select(i);
    }),
  );
  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    schedule();
  };
  resize();
  new ResizeObserver(resize).observe(canvas);
  // Ease into the first field only while in view. A direct choice or trace
  // takes precedence over the entrance motion.
  const entrance = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting || entry.intersectionRatio < 0.22) return;
      entrance.disconnect();
      if (!paused() && !start && !traceStart) {
        entering = true;
        origin = [145, 66, 22, 11, 1, 80];
        start = performance.now();
        duration = 1200;
        schedule();
      }
    },
    { threshold: 0.22 },
  );
  entrance.observe(canvas);
  root.setAttribute('data-interactive', '');
  preload();
  // The guide, labels and artwork remain usable without the faint-star layer.
  fetch(base + 'stars.bin')
    .then(async (res) => {
      if (!res.ok) return;
      const data = new DataView(await res.arrayBuffer());
      readFaintStars(data, (ra, dec, mag, bv) => {
        faint.push({
          pos: vector(ra, dec),
          size: 0.65 + Math.pow((7.3 - mag) * 0.35, 1.6),
          color: tint(bv),
        });
      });
      schedule();
    })
    .catch(() => {
      /* Optional background catalog unavailable. */
    });
}
