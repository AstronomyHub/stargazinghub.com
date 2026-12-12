import { clockTime, cloudAt, scoreAt, duration, gradeAt, peak, moonlightAt } from '../../utils/night-profile';

export function startNightPreview(preview: HTMLElement) {
  const el = <T extends HTMLElement = HTMLElement>(key: string) => preview.querySelector<T>(key)!;
  const labels = el('.tonight-example').dataset;
  const grades: string[] = JSON.parse(labels.ratings!);
  const levels: string[] = JSON.parse(labels.levels!);
  const score = el('[data-score]');
  const grade = el('[data-grade]');
  const cloud = el('[data-cloud]');
  const light = el('[data-light]');
  const play = el<HTMLButtonElement>('[data-play-night]');
  const playText = el('[data-play-night] span');
  const best = el<HTMLButtonElement>('[data-best]');
  const ruler = el('.time-scale');
  const slider = el<HTMLInputElement>('input');
  const marker = el('[data-time]');
  const sky = el('.summit-sky');
  const cloudLabel = cloud.previousElementSibling!.textContent!.trim();
  const lightLabel = light.previousElementSibling!.textContent!.trim();
  const motion = document.querySelector('.orbit-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => reduced.matches || motion?.hasAttribute('data-paused');
  let draw: ((hour: number, cloud: number, elapsed: number) => void) | undefined;
  let position = peak, target = peak, elapsed = 0, last = 0, frame = 0;
  let visible = false, playing = false, started = false;
  let width = ruler.clientWidth;

  function show(text: HTMLElement, value: string) {
    if (text.textContent !== value) text.textContent = value;
  }
  function readout(pos: number) {
    const value = scoreAt(pos);
    const rating = gradeAt(Math.round(value));
    const clouds = Math.round(cloudAt(pos)) + '%';
    const moon = levels[moonlightAt(pos)]!;
    const time = clockTime(pos);
    const amount = Math.round(value).toString();
    show(score, amount);
    if (grade.dataset.grade !== String(rating)) grade.dataset.grade = String(rating);
    show(grade, grades[rating]!);
    show(cloud, clouds);
    show(light, moon);
    show(marker, time);
    ruler.style.setProperty('--at', pos / duration * 100 + '%');
    ruler.style.setProperty('--level', value + '%');
    const x = width * pos / duration;
    ruler.style.setProperty('--shift', Math.max(0, 14 - x) - Math.max(0, 14 - width + x) + 'px');
    if (!sky.querySelector('[data-painted]')) sky.style.setProperty('--haze', String(cloudAt(pos) / 100));
    if (target === pos || playing) {
      slider.valueAsNumber = pos;
      slider.setAttribute('aria-valuetext', [time, amount + '%', grades[rating],
        cloudLabel + ' ' + clouds,
        lightLabel + ' ' + moon].join(', '));
    }
  }
  function setPlay(value: boolean) {
    playing = value;
    play.toggleAttribute('data-playing', value);
    show(playText, (value ? play.dataset.pause : play.dataset.play)!);
    if (!value) target = position;
    readout(position);
    wake();
  }
  function paint(now: number) {
    frame = 0;
    if (!visible || document.hidden || document.querySelector('dialog[open]')) {
      last = 0;
      return;
    }
    const moving = playing || position !== target;
    const animateSky = draw && !paused();
    if (last && now - last < (moving ? 15 : 40) && (moving || animateSky)) {
      wake();
      return;
    }
    const dt = last ? Math.max(0,Math.min(.08,(now - last) / 1000)) : 0;
    last = now;
    if (animateSky) elapsed += dt;
    if (playing) {
      position = target = Math.min(duration, position + dt * .85);
      if (position >= duration) setPlay(false);
    } else if (target !== position) {
      position += (target - position) * (1 - Math.exp(-dt * 22));
      if (Math.abs(target - position) < .015 || paused()) position = target;
    }
    if (moving) readout(position);
    draw?.(position, cloudAt(position) / 100, elapsed);
    if (animateSky || playing || target !== position) wake();
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function select(value: number) {
    if (playing) setPlay(false);
    target = value;
    if (paused() || !visible || slider.matches(':active, :focus-visible')) position = target;
    slider.valueAsNumber = target;
    if (position === target) readout(position);
    wake();
  }
  slider.addEventListener('input', () => select(slider.valueAsNumber));
  slider.addEventListener('pointerdown', () => { if (playing) setPlay(false); });
  best.addEventListener('click', () => select(peak));
  play.addEventListener('click', () => {
    if (!playing && (position === peak || position >= duration)) target = position = 0;
    setPlay(!playing);
  });
  function syncMotion() {
    if (paused()) setPlay(false);
    last = 0;
    wake();
  }
  if (motion) new MutationObserver(syncMotion).observe(motion, { attributes: true, attributeFilter: ['data-paused'] });
  reduced.addEventListener('change', syncMotion);
  new ResizeObserver(() => {
    width = ruler.clientWidth;
    readout(position);
    wake();
  }).observe(preview);
  new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    if (!visible && playing) setPlay(false);
    if (visible && !started) {
      started = true;
      import('./atmosphere').then(({ prepareAtmosphere }) => prepareAtmosphere(sky, wake))
        .then(render => { draw = render; wake(); })
        .catch(() => { /* The responsive photograph and slider work on their own. */ });
    }
    last = 0;
    wake();
  }).observe(preview);
  document.addEventListener('close', wake, true);
  sky.querySelector('canvas')!.addEventListener('webglcontextlost', () => {
    draw = undefined;
    readout(position);
  });
  document.addEventListener('visibilitychange', () => { last = 0; wake(); });
  slider.disabled = best.disabled = play.disabled = false;
  readout(position);
}
