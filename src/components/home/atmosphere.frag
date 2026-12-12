#version 300 es
precision highp float;
uniform sampler2D photo, lunar, noiseMap;
uniform vec2 resolution;
uniform vec4 crop;
uniform vec3 state; // hours since 18:00 / clouds / elapsed
out vec4 outColor;

float noise(vec2 p) {
  vec2 f = fract(p);
  return texture(noiseMap,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
}
float vapour(vec2 p) {
  float n = 0., weight = .49;
  mat2 wind = mat2(1.8,1.,-1.,1.8);
  for (int i=0; i<6; ++i) {
    n += weight * noise(p);
    p = wind*p + 2.91;
    weight *= .52;
  }
  return n;
}
float streak(vec2 p, vec2 start, float angle, float t) {
  float k = fract(t/9.) * 8.;
  if (k > 1.) return 0.;
  vec2 dir = vec2(cos(angle), sin(angle));
  vec2 v = p - start - .45*k*dir;
  float lengthAlong = dot(v,dir);
  float across = dot(v,vec2(-dir.y,dir.x));
  return sin(3.14159*k)*(exp(-abs(across)*880.)*exp(-abs(lengthAlong)*14.)*step(lengthAlong,0.) +
    .74*exp(-length(v)*210.));
}
void main() {
  vec2 uv = vec2(gl_FragCoord.x, resolution.y-gl_FragCoord.y)/resolution;
  float aspect = resolution.x/resolution.y;
  vec2 coord = uv*crop.xy+crop.zw;
  vec3 raw = texture(photo,coord).rgb;
  float hour = state.x, cloud = state.y, t = state.z;
  // Leave the photographer's foreground and the observer completely still.
  float lum = dot(raw,vec3(.22,.65,.13));
  float air = smoothstep(.012,.12,lum);
  float dusk = 1.-smoothstep(0.,2.55,hour);
  float dawn = smoothstep(9.5,12.,hour);
  float day = max(dusk,dawn);
  float height = smoothstep(.33,.76,coord.y);
  vec3 twilight = mix(vec3(.17,.29,.57),mix(vec3(.97,.45,.23),vec3(1.,.71,.49),dawn),height*height);
  vec2 p = uv*vec2(aspect,1.);
  vec3 sky = raw * vec3(.85,.91,1.13) + vec3(.001,.01,.055);
  sky += smoothstep(.64,.9,lum)*(.075*sin(t*2.6 + 100.*raw.b)+.04);
  sky += vec3(.66,.79,1.) * streak(p,vec2(.23*aspect,.16),.62,t+7.);
  sky += vec3(1.,.94,.83) * streak(p,vec2(.59*aspect,.13),.88,t+3.);
  sky = mix(sky,twilight,.90*day);
  // A setting crescent in the same three moonlight bands as the walkthrough.
  vec2 centre = vec2(mix(.57,.84,hour/5.75)*aspect,.25+.52*pow(hour/5.75,1.55));
  vec2 m = p-centre;
  float moon = 1.-smoothstep(5.18,5.75,hour);
  float halo = exp(-length(m)*8.) * moon;
  sky += vec3(.11,.14,.23)*halo;
  vec4 disc = texture(lunar,m/.058+.5);
  sky += moon*disc.a*max(disc.rgb-.16,vec3(0.))*1.65;
  sky += vec3(.14,.18,.23)*exp(-length(m)*53.)*moon;
  // Wind moves two depths of cloud. A second density sample gives clouds
  // a rim on the illuminated side. Cloud amount follows the chart.
  vec2 q = vec2(p.x, p.y*2.15) * 3.2;
  q.x += t*.062 + hour*1.23;
  q.y += .4*noise(.75*q+vec2(0.,t*.05));
  float n = vapour(q);
  float density = smoothstep(.52,.83,n+cloud*.38);
  float rim = clamp((n - vapour(q+vec2(.047,.12)))*3.2,0.,1.);
  vec3 mist = mix(vec3(.105,.14,.239),vec3(.47,.48,.62),height*height*.65+halo*.6);
  mist = mix(mist,twilight*.91,day);
  vec3 clouds = mist*(1.16-density*.63)+vec3(.83,.8,1.)*rim*(.25+day*.3+halo*.38);
  float cover = density*smoothstep(0.,.45,cloud);
  sky = mix(sky,clouds,cover*.96);
  sky = mix(sky,sky*.72+mist*.28,cloud);
  vec3 colour = mix(raw,sky,air);
  outColor = vec4(colour,1.);
}
