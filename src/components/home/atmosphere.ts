import { createScene } from './scene';
import shader from './atmosphere.frag?raw';

export async function prepareAtmosphere(root: HTMLElement, wake: () => void) {
  const canvas = root.querySelector('canvas')!;
  const landscape = root.querySelector('img')!;
  const moon = new Image();
  moon.src = canvas.dataset.moon!;
  await Promise.all([landscape.decode(), moon.decode()]);
  const scene = createScene(canvas, shader);
  if (!scene) return;
  const { gl, bind, loc, noiseTexture } = scene;
  bind(0, 'photo');
  bind(1, 'lunar');
  function upload(img: HTMLImageElement, index: number) {
    gl.activeTexture(gl.TEXTURE0 + index);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_2D);
  }
  upload(landscape, 0);
  upload(moon, 1);
  noiseTexture(2);
  const resolution = loc('resolution'), state = loc('state'), crop = loc('crop');
  function resize() {
    const { width: w, height: h } = canvas.getBoundingClientRect();
    if (!w || !h) return;
    const scale = Math.min(devicePixelRatio, 2, Math.sqrt(1450000 / (w * h)));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    const small = innerWidth <= 700;
    // Mirror the original photograph's object-fit in CSS.
    const fit = (w/h) / (1365/2048);
    const cw = Math.min(1,fit), ch = Math.min(1,1/fit);
    gl.uniform4f(crop, cw, ch, (1-cw)*.62, (1-ch)*(small ? .76 : .81));
    wake();
  }
  resize();
  new ResizeObserver(resize).observe(root);
  landscape.addEventListener('load', () => { upload(landscape, 0); wake(); });
  canvas.addEventListener('webglcontextlost', () => { delete canvas.dataset.painted; });
  return (hour: number, cloud: number, elapsed: number) => {
    if (gl.isContextLost()) return;
    gl.uniform3f(state, hour, cloud, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!canvas.hasAttribute('data-painted')) canvas.dataset.painted = '';
  };
}
