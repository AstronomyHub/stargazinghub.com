import { createPlanet } from './planet';
import { clamp, skyLayer } from './sky';

const rad = Math.PI / 180;
const ease = (v: number) => v * v * (3 - 2 * v);

export function startFlight(hero: HTMLElement) {
  const globe = hero.querySelector<HTMLCanvasElement>('.orbit-globe')!;
  const sky = hero.querySelector<HTMLCanvasElement>('.orbit-sky')!;
  const pad = hero.querySelector<HTMLElement>('.orbit-gesture')!;
  const places = hero.querySelector<HTMLElement>('.orbit-places')!;
  const toggle = hero.querySelector<HTMLButtonElement>('.orbit-toggle')!;
  const sites = [...places.querySelectorAll('a')].map((link) => ({
    link,
    lng: Number(link.dataset.lng) * rad,
    lat: Number(link.dataset.lat) * rad,
  }));
  const drawSky = skyLayer(sky.getContext('2d')!);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches,
    visible = true;
  let drawEarth: Awaited<ReturnType<typeof createPlanet>> = null;
  let w = 0,
    h = 0,
    labelX = 0,
    labelY = 0,
    scroll = 0;
  let index = 0,
    target = sites[0]!;
  let yaw = target.lng,
    lat = target.lat,
    aim = yaw;
  let offset = 0,
    drag = 0,
    dragging = false;
  let mx = 0,
    my = 0,
    dx = 0,
    dy = 0;
  let frame = 0,
    last = 0,
    time = 0,
    arrival = paused ? 1 : 0;
  let startYaw = yaw,
    startLat = lat,
    journey = 1;
  const paint = (now: number) => {
    frame = 0;
    if (!visible || document.hidden || document.querySelector('dialog[open]')) {
      last = 0;
      return;
    }
    // Keep idle GPU work below 60 Hz on high-refresh displays.
    if (!paused && last && now - last < 15) {
      frame = requestAnimationFrame(paint);
      return;
    }
    const dt = paused || !last ? 0 : Math.min((now - last) / 1000, 0.065);
    last = now;
    time += dt;
    arrival = clamp(arrival + dt / 2.35);
    journey = clamp(journey + dt / 1.75);
    const s = ease(journey);
    yaw = startYaw + (aim - startYaw) * s;
    lat = startLat + (target.lat - startLat) * s;
    const damp = 1 - Math.exp(-dt * 6);
    dx += (mx - dx) * damp;
    dy += (my - dy) * damp;
    if (!dragging) drag *= 1 - damp;
    const small = w <= 700;
    const portrait = w <= 1024 && h / w > 0.91;
    const rush = drawEarth ? (1 - arrival) ** 3 : 0;
    const flight = Math.sin(s * Math.PI);
    const zoom = paused || !drawEarth ? 0 : ease(scroll);
    const base = small ? Math.min(w * 0.98, 430) : Math.min(w * 0.515, h * 1.1);
    const r = base * (1 - 0.26 * rush - 0.22 * flight + zoom * 0.83);
    const top = small ? h - 337 : h * (portrait ? 0.32 : 0.221);
    const x = w * (small ? 0.75 : w < 1051 ? 1.005 : 0.935) + dx * 13 + zoom * 0.15 * base;
    const y = top + r + rush * h * 0.2 + flight * base * 0.06 + dy * 11 - zoom * 0.52 * base;
    // Align the destination above its label, then add the camera's orbital drift.
    const roll = (small ? 0.35 : 0.44) + dx * 0.028 + rush * 0.22 + zoom * 0.22;
    const camera = {
      x,
      y,
      r,
      roll,
      yaw: yaw - rush * 0.69 + drag + Math.sin(time * 0.32) * 0.082 - dx * 0.052 + zoom * 0.25,
      pitch: lat - 0.55 + Math.sin(time * 0.27) * 0.022 + dy * 0.036 - zoom * 0.12,
      sun: (small ? 0.51 : 0.4) + Math.sin(time * 0.31) * 0.083 + dx * 0.045 + flight * 0.26 + rush * 0.48,
      exposure: (0.78 + Math.sin(time * 0.77) * 0.14 + flight * 0.3) * (1 - rush),
    };
    drawEarth?.(camera, w, h, time);
    const visibility = drawEarth
      ? ease(clamp((arrival - 0.32) * 2.4)) *
        ease(clamp((journey - 0.69) * 3.3)) *
        (1 - ease(clamp(scroll * 1.28)))
      : 0;
    drawSky(
      camera,
      w,
      h,
      time,
      Math.max(rush, flight * 0.4, zoom * 0.55),
      target.lat,
      target.lng,
      labelX,
      labelY,
      visibility,
      startLat,
      startYaw,
      journey,
    );
    if (!paused) frame = requestAnimationFrame(paint);
  };
  function wake() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function measure() {
    const box = hero.getBoundingClientRect();
    const label = places.getBoundingClientRect();
    labelX = label.left + label.width / 2 - box.left;
    labelY = label.top - box.top;
    w = box.width;
    h = box.height;
    const scale = Math.min(devicePixelRatio, 2, Math.sqrt((w <= 700 ? 875000 : 2130000) / (w * h)));
    for (const canvas of [sky, globe]) {
      if (canvas.width === Math.round(w * scale) && canvas.height === Math.round(h * scale)) continue;
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
    }
    sky.getContext('2d')!.setTransform(scale, 0, 0, scale, 0, 0);
    scroll = clamp(-box.top / h);
    wake();
  }
  function travel(step: number) {
    target.link.hidden = true;
    index = (index + step + sites.length) % sites.length;
    target = sites[index]!;
    target.link.hidden = false;
    startYaw = yaw + drag;
    startLat = lat;
    drag = 0;
    const delta = target.lng - startYaw;
    aim = startYaw + Math.atan2(Math.sin(delta), Math.cos(delta));
    journey = paused ? 1 : 0;
    measure();
  }
  places.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
    btn.addEventListener('click', () => travel(Number(btn.dataset.step)));
  });
  function setPaused(value: boolean) {
    paused = value;
    toggle.toggleAttribute('data-paused', paused);
    toggle.setAttribute('aria-label', (paused ? toggle.dataset.play : toggle.dataset.pause)!);
    if (paused) {
      journey = arrival = 1;
      drag = dx = dy = 0;
    }
    last = 0;
    wake();
  }
  toggle.addEventListener('click', () => setPaused(!paused));
  reduced.addEventListener('change', () => setPaused(reduced.matches));
  setPaused(paused);
  toggle.hidden = false;
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || dragging || paused) return;
    mx = (e.clientX / w) * 2 - 1;
    my = (e.clientY / h) * 2 - 1;
  });
  hero.addEventListener('pointerleave', () => {
    mx = my = 0;
  });
  pad.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    pad.setPointerCapture(e.pointerId);
    dragging = true;
    offset = e.clientX;
  });
  pad.addEventListener('pointermove', (e) => {
    if (dragging && e.isPrimary && !paused) drag = ((offset - e.clientX) * 2.1) / w;
  });
  pad.addEventListener('pointerup', (e) => {
    if (!dragging || !e.isPrimary) return;
    dragging = false;
    if (Math.abs(offset - e.clientX) > 32) travel(Math.sign(offset - e.clientX));
  });
  pad.addEventListener('lostpointercapture', () => {
    dragging = false;
  });
  const observer = new IntersectionObserver((entries) => {
    visible = entries[0]!.isIntersecting;
    if (visible) {
      last = 0;
      wake();
    }
  });
  observer.observe(hero);
  const resize = new ResizeObserver(measure);
  resize.observe(hero);
  resize.observe(places);
  addEventListener(
    'scroll',
    () => {
      scroll = clamp(scrollY / h);
    },
    { passive: true },
  );
  document.addEventListener('visibilitychange', wake);
  document.addEventListener('close', wake, true);
  measure();
  function fallback() {
    drawEarth = null;
    arrival = 1;
    hero.classList.remove('orbit-ready');
    places.hidden = true;
    wake();
  }
  function boot() {
    createPlanet(globe)
      .then((render) => {
        if (!render) return fallback();
        drawEarth = render;
        places.hidden = false;
        hero.classList.add('orbit-ready');
        measure();
      })
      .catch(fallback);
  }
  globe.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    fallback();
  });
  globe.addEventListener('webglcontextrestored', boot);
  boot();
}
