import type { Camera } from './planet';

const tau = 2 * Math.PI;
export const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Forward projection of the same sphere as in planet.frag. Omit points behind the limb.
function project(view: Camera, lat: number, lng: number) {
  const lon = lng - view.yaw;
  const east = Math.cos(lat) * Math.sin(lon);
  const forward = Math.cos(lat) * Math.cos(lon);
  const up = Math.cos(view.pitch) * Math.sin(lat) - Math.sin(view.pitch) * forward;
  const z = Math.sin(view.pitch) * Math.sin(lat) + Math.cos(view.pitch) * forward;
  if (z < 1 / 2.6) return;
  const scale = (view.r * 2.4) / (2.6 - z);
  return {
    x: view.x + scale * (Math.cos(view.roll) * east - Math.sin(view.roll) * up),
    y: view.y - scale * (Math.sin(view.roll) * east + Math.cos(view.roll) * up),
  };
}

export function skyLayer(ctx: CanvasRenderingContext2D) {
  let seed = 7943;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 2400 }, () => ({
    x: rand(),
    y: rand(),
    speed: rand(),
    size: 0.46 + rand() ** 6 * 1.32,
    phase: rand() * tau,
  }));
  // Reuse one soft sprite across the stars, satellites, and peaking meteors.
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 96;
  const brush = sprite.getContext('2d')!;
  const glow = brush.createRadialGradient(48, 48, 0, 48, 48, 48);
  glow.addColorStop(0, '#fff');
  glow.addColorStop(0.06, '#e1f6ff');
  glow.addColorStop(0.17, '#7dd6ff80');
  glow.addColorStop(0.46, '#407bff26');
  glow.addColorStop(1, '#285fff00');
  brush.fillStyle = glow;
  brush.fillRect(0, 0, 96, 96);
  function light(x: number, y: number, r: number) {
    ctx.drawImage(sprite, x - r, y - r, 2 * r, 2 * r);
  }

  function pin(x: number, y: number, t: number, endX: number, endY: number) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = '#f9f5ebbf';
    ctx.lineWidth = 1;
    ctx.stroke();
    const wave = (t * .55) % 1;
    ctx.beginPath();
    ctx.arc(x, y, 8 + wave * 23, 0, tau);
    ctx.strokeStyle = 'rgba(255,203,138,' + (1 - wave) ** 1.5 + ')';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, tau);
    ctx.fillStyle = '#ffcb8a';
    ctx.fill();
    ctx.strokeStyle = '#221c2a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function orbit(view: Camera, t: number, offset: number, speed: number) {
    const r = view.r * offset;
    const start = Math.PI + 0.15;
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = '#a6cfff4d';
    ctx.beginPath();
    ctx.arc(view.x, view.y, r, start, 5.7);
    ctx.stroke();
    const a = start + ((t * speed + (offset > 1.1 ? 1.33 : 0.42)) % 2.51);
    const x = view.x + r * Math.cos(a),
      y = view.y + r * Math.sin(a);
    const tail = ctx.createLinearGradient(x, y, x + 0.35 * r * Math.sin(a), y - 0.35 * r * Math.cos(a));
    tail.addColorStop(0, '#d6faff');
    tail.addColorStop(1, '#669bff00');
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = tail;
    ctx.beginPath();
    ctx.arc(view.x, view.y, r, a - 0.35, a);
    ctx.stroke();
    light(x, y, 32);
    light(x, y, 16);
  }

  // Draw a short-lived great-circle trail on the facing side of the globe.
  function route(view: Camera, fromLat: number, fromLng: number, toLat: number, toLng: number, phase: number) {
    const distance = Math.acos(Math.min(1, Math.max(-1, Math.sin(fromLat)*Math.sin(toLat) +
      Math.cos(fromLat)*Math.cos(toLat)*Math.cos(toLng - fromLng))));
    if (distance < .01 || distance > Math.PI - .01) return;
    const leading = Math.min(1, phase * 1.25);
    const trailing = Math.max(0, (phase - .4) / .6);
    ctx.globalAlpha = Math.min(1, (1 - phase) * 5);
    ctx.lineWidth = 1.65;
    ctx.strokeStyle = '#ffdc9e';
    ctx.beginPath();
    let previous;
    for (let i = 0; i <= 72; ++i) {
      const f = trailing + (leading - trailing) * i / 72;
      const a = Math.sin((1 - f) * distance), b = Math.sin(f * distance);
      const x = a*Math.cos(fromLat)*Math.cos(fromLng) + b*Math.cos(toLat)*Math.cos(toLng);
      const y = a*Math.cos(fromLat)*Math.sin(fromLng) + b*Math.cos(toLat)*Math.sin(toLng);
      const z = a*Math.sin(fromLat) + b*Math.sin(toLat);
      const point = project(view, Math.atan2(z, Math.hypot(x,y)), Math.atan2(y,x));
      if (point && previous) ctx.lineTo(point.x, point.y);
      else if (point) ctx.moveTo(point.x, point.y);
      previous = point;
    }
    ctx.stroke();
    if (previous) {
      light(previous.x, previous.y, 28);
      ctx.fillStyle = '#fff1d6';
      ctx.beginPath();
      ctx.arc(previous.x, previous.y, 3.8, 0, tau);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  return (
    view: Camera,
    w: number,
    h: number,
    t: number,
    rush: number,
    lat: number,
    lng: number,
    labelX: number,
    labelY: number,
    alpha: number,
    startLat: number,
    startLng: number,
    journey: number,
  ) => {
    ctx.clearRect(0, 0, w, h);
    const small = w <= 700;
    const cx = w * (small ? 0.5 : 0.69),
      cy = h * (small ? 0.63 : 0.35);
    // Stars drift in depth. A brief exposure trail follows the opening camera move.
    ctx.fillStyle = ctx.strokeStyle = '#deecff';
    const count = Math.min(stars.length, Math.floor((w * h) / 460));
    for (let i = 0; i < count; i++) {
      const star = stars[i]!;
      const depth = (star.speed + 0.13) * (0.052 * Math.sin(t * 0.27) - rush * 0.41);
      const x = cx + (star.x * w * 1.24 - cx * 1.16) * (1 + depth);
      const y = cy + (star.y * h * 1.23 - cy * 1.16) * (1 + depth);
      if ((x - view.x) ** 2 + (y - view.y) ** 2 < view.r * view.r || x < 0 || y < 0 || x > w || y > h) continue;
      ctx.globalAlpha =
        (0.53 + 0.36 * Math.sin(t * (star.speed * 1.9 + 0.6) + star.phase)) * Math.min(1, star.size);
      if (rush > 0.04) {
        const length = rush * 0.19 * star.speed;
        ctx.lineWidth = star.size * 0.74;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (cx - x) * length, y + (cy - y) * length);
        ctx.stroke();
      } else {
        ctx.fillRect(x, y, star.size, star.size);
      }
      if (star.size > 1.34) {
        light(x, y, star.size * (star.speed > 0.87 ? 11 : 4));
        if (star.speed > 0.87) {
          ctx.fillRect(x - 6, y, 13, 0.55);
          ctx.fillRect(x, y - 6, 0.55, 13);
        }
      }
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 3; i++) {
      const phase = ((t + i * 3.7) % 10) / 1.52;
      if (phase > 1) continue;
      // The App's cloud-and-meteor mark and opening scene streak down to the right.
      const x = w * ([0.38, 0.52, 0.19][i]! + phase * 0.3);
      const y = h * ((small ? 0.04 : 0.02) + i * 0.036 + phase * 0.24);
      const len = Math.min(225, w * 0.22);
      const trail = ctx.createLinearGradient(x, y, x - len, y - len * 0.53);
      trail.addColorStop(0, 'white');
      trail.addColorStop(0.16, '#92dfffaa');
      trail.addColorStop(1, '#73b9ff00');
      ctx.globalAlpha = Math.sin(phase * Math.PI) ** 1.7;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - len, y - len * 0.53);
      ctx.strokeStyle = trail;
      ctx.lineWidth = 1.15;
      ctx.stroke();
      light(x, y, 17);
    }
    ctx.globalAlpha = 1;
    if (!small) orbit(view, t, 1.158, 0.077);
    orbit(view, t, 1.064, 0.141);
    if (journey < 1) route(view, startLat, startLng, lat, lng, journey);
    if (!alpha) return;
    const marker = project(view, lat, lng);
    if (marker) {
      ctx.globalAlpha = alpha;
      pin(marker.x, marker.y, t, labelX, labelY);
      ctx.globalAlpha = 1;
    }
  };
}
