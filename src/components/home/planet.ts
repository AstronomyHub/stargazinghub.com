import { createScene } from './scene';
import source from './planet.frag?raw';

export interface Camera {
  x: number;
  y: number;
  r: number;
  yaw: number;
  pitch: number;
  roll: number;
  sun: number;
  exposure: number;
}

export async function createPlanet(canvas: HTMLCanvasElement) {
  const scene = createScene(canvas, source);
  if (!scene) return null;
  const { gl, loc, bind, noiseTexture } = scene;
  const small = innerWidth <= 700 || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096;
  const maps = await Promise.all(
    [small ? 'earth-small' : 'earth', 'clouds'].map(async (name) => {
      const img = new Image();
      img.src = '/images/home/' + name + '.webp';
      await img.decode();
      return img;
    }),
  );
  maps.forEach((img, index) => {
    bind(index, ['earth', 'clouds'][index]!);
    gl.texImage2D(gl.TEXTURE_2D, 0, index ? gl.R8 : gl.RGBA, index ? gl.RED : gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  });
  noiseTexture(2);
  const centre = loc('centre'),
    radius = loc('radius'),
    size = loc('size'),
    res = loc('resolution');
  const sun = loc('sun'),
    yaw = loc('yaw'),
    pitch = loc('pitch'),
    roll = loc('roll'),
    time = loc('time'),
    exposure = loc('exposure');
  return (camera: Camera, width: number, height: number, seconds: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(res, canvas.width, canvas.height);
    gl.uniform2f(size, width, height);
    gl.uniform2f(centre, camera.x, camera.y);
    gl.uniform1f(radius, camera.r);
    gl.uniform1f(yaw, camera.yaw);
    gl.uniform1f(pitch, camera.pitch);
    gl.uniform1f(roll, camera.roll);
    gl.uniform1f(sun, camera.sun);
    gl.uniform1f(exposure, camera.exposure);
    gl.uniform1f(time, seconds);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
