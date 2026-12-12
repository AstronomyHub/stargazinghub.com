#version 300 es
precision highp float;
uniform sampler2D earth, clouds, noiseMap;
uniform vec2 resolution, size, centre;
uniform float radius, yaw, pitch, roll, time, sun, exposure;
out vec4 pixel;

const float PI = 3.14159265;
mat2 rotate(float a) {
  return mat2(cos(a), sin(a), -sin(a), cos(a));
}

// Dust in the background sky. The noise texture is repeatable across frames.
float noise(vec2 position) { return texture(noiseMap, position / 256.).r; }
float filaments(vec2 p) {
  float n = 0., w = .55;
  for (int i = 0; i < 7; i++) {
    n += w * noise(p);
    p = mat2(1.67, 1.21, -1.21, 1.67) * p + 8.3;
    w *= .54;
  }
  return n;
}
vec3 sky(vec2 p) {
  vec2 q = rotate(-.63) * (p + vec2(.65,-1.09));
  q *= vec2(2., 6.);
  q.y += .78 * noise(q*2.) - .4;
  float dust = filaments(q*4. + filaments(q*2.) * 2.7);
  float gas = max(0., dust - .28) * exp(-abs(q.y)*.81);
  return vec3(.009,.016,.047) + vec3(.21,.27,.58) * gas
    + vec3(.16,.11,.35)*max(0.,gas-.18) + vec3(.012,.018,.046)*dust;
}

void main() {
  vec2 screen = vec2(gl_FragCoord.x, resolution.y-gl_FragCoord.y) * size / resolution;
  vec2 p = (screen-centre) / radius;
  p.y = -p.y;
  float dist = length(p);
  vec2 light = vec2(-sin(sun),cos(sun));
  float lightDistance = length(light-p);
  float scatter = exp(-lightDistance*2.8);
  float edge = abs(1.-dist);
  float limb = .33 + .67*max(0., dot(light, normalize(p)));
  vec3 col;
  if (dist < 1.) {
    // Analytic intersection of the view ray and a sphere of unit radius.
    const float camera = 2.6;
    float t = sqrt(max(0., 1.-dist*dist));
    vec3 n = vec3(rotate(-roll) * p * 2.4, camera*t+1.) / (camera+t);
    n.yz = rotate(-pitch) * n.yz;
    vec2 uv = vec2(.5 + (yaw+atan(n.x,n.z))/(2.*PI), .5-asin(clamp(n.y,-1.,1.))/PI);
    vec3 ground = texture(earth,uv).rgb;
    float lights = max(ground.r-.57*ground.b-.004, 0.);
    float bloom = max(0.,textureLod(earth,uv,2.5).r-.043);
    float terrain = min(.26,ground.b);
    vec2 wind = uv + vec2(time*.00051,.0);
    float cloud = texture(clouds,wind).r;
    float highlight = max(0.,cloud-texture(clouds,wind+vec2(.0003,.0016)).r);
    float daylight = exp(-edge*13.) * (.34 + scatter);
    vec3 sea = vec3(.009,.024,.066) + vec3(.08,.22,.46)*terrain;
    vec3 land = sea + vec3(.045,.18,.47)*daylight;
    vec3 city = (vec3(1.,.57,.16) * 2.35 + vec3(.11,.56,.73)*lights)*lights;
    city += bloom * vec3(.72,.29,.08);
    vec3 vapor = vec3(.40,.62,1.) * (cloud+.47*highlight) * (.19+.8*daylight+.22*scatter);
    col = land + vapor + city*(1.-.65*cloud);
    col += vec3(.04,.22,.55)*exp(-edge*36.)*limb;
    col += vec3(.65,.27,.079)*exp(-edge*13.)*scatter;
  } else {
    col = sky(p);
    col += vec3(.045,.17,.53) * exp(-edge*6.1)*limb;
    col += vec3(.075,.32,.73) * exp(-edge*48.)*limb;
  }
  // Scale heights for the blue atmospheric band and the narrow sunlit limb.
  col += vec3(.22,.56,1.) * exp(-edge*121.)*limb;
  col += vec3(.5,.82,1.) * exp(-edge*390.)*limb;
  col += vec3(.15,.16,.41) * exp(-edge*12.) * scatter;
  vec2 s = p-light;
  float ray = atan(s.y,s.x);
  float shafts = pow(abs(cos(6.*ray+.25)),22.)*.4 + .15*noise(vec2(ray*52.,0.));
  float flare = .015 / (.008+lightDistance*lightDistance*18.);
  float core = exp(-lightDistance*63.);
  float beam = exp(-abs(s.y)*220.-abs(s.x)*5.);
  col += exposure * (vec3(1.,.54,.24) * (flare + .43*exp(-lightDistance*6.) + shafts*exp(-lightDistance*13.))
    + vec3(1.,.83,.62) * (core*2.1 + beam*.62) + vec3(.35,.63,1.) * exp(-abs(s.y)*620.-abs(s.x)*4.));
  col += (noise(gl_FragCoord.xy)-.5)/140.;
  col = min(col,.72) + .28 * (1. - exp(-max(vec3(0.),col-.72)*3.57));
  pixel = vec4(col,1.);
}
