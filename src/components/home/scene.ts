// A single full-screen triangle. Both sky scenes use the same WebGL setup.
export function createScene(canvas: HTMLCanvasElement, source: string) {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const program = gl.createProgram()!;
  const compile = (stage: number, text: string) => {
    const shader = gl.createShader(stage)!;
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  };
  compile(
    gl.VERTEX_SHADER,
    `#version 300 es
    void main() {
      vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
      gl_Position = vec4(p, 0., 1.);
    }`,
  );
  compile(gl.FRAGMENT_SHADER, source);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program) || 'Shader error');
  gl.useProgram(program);
  const loc = (name: string) => gl.getUniformLocation(program, name);
  const bind = (index: number, name: string) => {
    gl.activeTexture(gl.TEXTURE0 + index);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.uniform1i(loc(name), index);
  };
  const noiseTexture = (index: number) => {
    bind(index, 'noiseMap');
    const data = new Uint8Array(256 * 256);
    let seed = 412;
    for (let i = 0; i < data.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      data[i] = seed >>> 24;
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  };
  return { gl, loc, bind, noiseTexture };
}
