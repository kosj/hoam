import*as e from"three";const r=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,u=`
precision highp float;
varying vec3 vDir;
uniform vec3 uMoonDir;
uniform float uTime;
uniform float uMoonSize;
uniform float uIntensity;
uniform float uCloud;
uniform float uDawn;
uniform float uDay;
uniform float uFull;       // 1 only while the image-based lighting is baked: the light level of the night was tuned with a full disc
uniform vec3 uSunDir;
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
#ifndef ENV
// The cloud sheet (tools/sky/clouds.py) lies on a plane overhead: heaps where the broad field lets them be, high streaks above them.
uniform sampler2D tCloud; uniform float uHasCloud;
vec2 plane(vec3 d) { return d.xz / (max(d.y, 0.0) + 0.13); }
float heap(vec2 p, float open) { p += vec2(uTime * 0.0040, uTime * 0.0016); float w = texture2D(tCloud, p * 0.021 + 0.31).b, a = texture2D(tCloud, p * 0.082).r, b = texture2D(tCloud, p * 0.235 + 0.17).r; return smoothstep(open - 0.62 * w, open - 0.62 * w + 0.62, a * 0.80 + b * 0.30); }
#endif
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.2, 1.0);
  // Base gradient: deep blue-black zenith to a paler, slightly green-blue horizon.
  vec3 zenith = vec3(0.004, 0.007, 0.018), horizon = vec3(0.03, 0.045, 0.075);
  // Daybreak (the ending): the sky lifts to a cold blue with a warm band over the eastern ridge.
  zenith = mix(zenith, mix(vec3(0.035, 0.085, 0.230), vec3(0.120, 0.290, 0.680), uDay), uDawn); horizon = mix(horizon, mix(vec3(0.200, 0.280, 0.420), vec3(0.66, 0.84, 1.05), uDay), uDawn);
  vec3 col = mix(horizon, zenith, pow(clamp(h * 1.25 + 0.08, 0.0, 1.0), 0.55));
  float sunAz = max(dot(normalize(vec3(d.x, 0.0001, d.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0);
  float lowSky = exp(-max(d.y, 0.0) * 6.5), sund = max(dot(d, uSunDir), 0.0), warm = uDawn * (1.0 - 0.72 * uDay);
  // Dawn is a band: amber where the sun is, rose to either side of it, and cold blue over the opposite horizon.
  col += warm * lowSky * (vec3(1.0, 0.34, 0.09) * pow(sunAz, 9.0) * 1.15 + vec3(0.40, 0.13, 0.12) * pow(sunAz, 3.0) * 0.45);
  col += uDawn * (vec3(1.0, 0.52, 0.20) * pow(sund, 30.0) * 0.34 + vec3(1.0, 0.68, 0.36) * pow(sund, 300.0) * 0.85);
  // The sun: a small disc far above white, with its corona.
  float sa = acos(clamp(dot(d, uSunDir), -1.0, 1.0)), disc = smoothstep(0.0265, 0.0235, sa);
  vec3 sun = uDawn * mix(vec3(1.0, 0.60, 0.26), vec3(1.0, 0.86, 0.66), uDay) * (disc * 16.0 + 1.5 * exp(-max(sa - 0.024, 0.0) * 55.0));
  float md = dot(d, uMoonDir), moonUp = 1.0 - smoothstep(0.08, 0.60, uDawn);
  vec3 mx = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir)), my = cross(uMoonDir, mx);      // mx points to the left of someone looking at the moon
  // Haze around the moon, centred on its lit limb.
  float mg = max(dot(d, normalize(uMoonDir + (mx * 0.62 - my * 0.40) * uMoonSize * (1.0 - uFull))), 0.0);
  col += moonUp * vec3(0.10, 0.13, 0.20) * pow(max(md, 0.0), 6.0) * 0.55;
  col += moonUp * (vec3(0.30, 0.36, 0.48) * pow(mg, 180.0) * mix(0.42, 0.9, uFull) + vec3(0.62, 0.68, 0.80) * pow(mg, 1500.0) * 0.55 * (1.0 - uFull));
  // Stars (fade near the moon and the horizon).
  vec3 sp = d * 220.0; vec3 cell = floor(sp); float st = hash(cell);
  vec3 off = vec3(hash(cell + 1.3), hash(cell + 2.7), hash(cell + 4.1));
  float sd = length(fract(sp) - 0.2 - 0.6 * off);
  float mag = fract(st * 917.3), star = smoothstep(0.11, 0.0, sd) * step(0.965, st) * (0.72 + 0.28 * sin(uTime * (1.0 + mag * 3.0) + st * 40.0)) * (0.22 + 2.6 * mag * mag * mag * mag);      // many faint ones, few bright ones
  { vec3 q = d * 410.0, c2 = floor(q); float s2 = hash(c2 + 7.7); star += smoothstep(0.17, 0.0, length(fract(q) - 0.25 - 0.5 * vec3(hash(c2 + 3.1), hash(c2 + 5.3), hash(c2 + 8.9)))) * step(0.93, s2) * 0.16; }
  col += mix(vec3(1.0, 0.86, 0.70), vec3(0.72, 0.84, 1.0), smoothstep(0.1, 0.6, fract(st * 311.7))) * star * 1.2 * smoothstep(0.02, 0.3, h) * (1.0 - pow(max(md, 0.0), 14.0)) * (1.0 - smoothstep(0.0, 0.5, uDawn)) * step(uMoonSize, acos(clamp(md, -1.0, 1.0)));
  // Geumeum: the old moon a breath before it is new. The sun waits below the eastern horizon, so a hair-thin limb is lit on
  // its left and lower side; the rest of the disc is only there by earthshine.
  float ang = acos(clamp(md, -1.0, 1.0)), r = ang / uMoonSize, burn = 0.0;      // burn: how much of this place is lit limb; only that comes through a cloud, the dark disc lies behind it like the sky (it stood in front of the clouds as a glass ball)
  if (r < 1.0 && moonUp > 0.0) {
    vec2 uv = vec2(dot(d, mx), dot(d, my)) / sin(uMoonSize);
    float z = sqrt(max(0.0, 1.0 - dot(uv, uv)));
    vec3 n = vec3(uv, z);
    float maria = fbm(n * 2.6 + 3.1), crat = fbm(n * 9.0 + 1.7);
    float alb = 0.62 + 0.38 * smoothstep(0.35, 0.7, maria) - 0.12 * smoothstep(0.55, 0.75, crat), rimA = smoothstep(1.0, 0.965, r);
    float lit = smoothstep(0.0, 0.16, dot(n, vec3(0.460, -0.300, -0.836)) + (crat - 0.5) * 0.05);
    vec3 cres = vec3(1.0, 0.96, 0.88) * (0.35 + 0.65 * alb) * lit * 9.0 + vec3(0.011, 0.014, 0.020) * alb * (0.55 + 0.45 * pow(z, 0.5));
    burn = max(lit, uFull) * rimA; col = mix(col, mix(col + cres, vec3(1.0, 0.97, 0.90) * alb * pow(z, 0.45) * 7.5, uFull), rimA * moonUp);
  }
#ifndef ENV
  // Clouds: broken heaps with the light coming through them from where the moon (at daybreak the sun) stands: thin edges burn silver, thick bellies stay slate; far above them a veil of ice.
  if (d.y > -0.01) {
    vec2 p = plane(d); float turn = smoothstep(0.25, 0.65, uDawn), open = 0.80 - 0.26 * uCloud + 0.10 * uDawn + 0.06 * uDay, a = heap(p, open);
    vec2 to = mix(plane(uMoonDir), plane(vec3(uSunDir.x, max(uSunDir.y, 0.03), uSunDir.z)), turn) - p; float len = length(to); to /= max(len, 1e-3); len = min(len, 3.0);
    float od = heap(p + to * min(0.22, len), open) * 0.6;
    #ifndef PLAIN
    od += heap(p + to * min(0.55, len), open) * 0.8 + heap(p + to * min(1.2, len), open) * 0.8;
    #endif
    float through = exp(-1.55 * (od + a * 0.55)), thick = 1.0 - exp(-3.4 * a), near = pow(max(md, 0.0), 3.0), veil = texture2D(tCloud, (p + vec2(uTime * 0.0065, 0.0)) * vec2(0.030, 0.045) + 0.4).g; veil *= veil;
    vec3 night = vec3(0.0200, 0.0240, 0.0325) * (0.70 + 0.7 * through) + vec3(0.200, 0.226, 0.278) * through * (0.24 + 0.85 * near + 1.5 * pow(max(md, 0.0), 26.0));
    vec3 morning = mix(vec3(0.120, 0.132, 0.190), vec3(0.42, 0.48, 0.58), uDay) + mix(vec3(1.15, 0.44, 0.19), vec3(0.80, 0.72, 0.62), uDay) * (0.12 + 1.10 * pow(sunAz, 3.0)) * exp(-max(d.y, 0.0) * 2.2) * through * 1.5 + vec3(1.0, 0.62, 0.34) * pow(sund, 40.0) * through * 0.9;
    float moonMask = 1.0 - 0.45 * burn, low = smoothstep(-0.01, 0.10, d.y), hide = thick * 0.94 * moonMask * low * uHasCloud, ice = veil * 0.30 * low * uHasCloud * (1.0 - uDawn * 0.4);
    col += ice * mix(vec3(0.062, 0.070, 0.086) * (0.25 + 1.6 * near), morning * 0.55, uDawn);
    col = mix(col, mix(night, morning, uDawn), hide); sun *= 1.0 - 0.80 * thick * uHasCloud;
  }
#else
  // Clouds: two drifting layers lit from the moon side.
  if (h > -0.02) {
    vec2 cuv = d.xz / (d.y + 0.22);
    float c1 = fbm(vec3(cuv * 0.9 + vec2(uTime * 0.006, uTime * 0.002), 3.0));
    float c2 = fbm(vec3(cuv * 2.1 - vec2(uTime * 0.01, 0.0), 9.0));
    float cover = smoothstep(0.52 - uCloud * 0.25 + 0.10 * uDawn + 0.10 * uDay, 0.86 + 0.08 * uDay, c1 * 0.72 + c2 * 0.38);
    vec3 cc = mix(vec3(0.012, 0.016, 0.028), vec3(0.20, 0.24, 0.33), pow(max(md, 0.0), 3.0) * 0.9 + 0.08);
    cc += vec3(0.5, 0.55, 0.66) * pow(max(md, 0.0), 40.0) * (1.0 - cover) * mix(0.8, 1.2, uFull) * moonUp;
    // by day: slate above, their bellies burning amber and rose towards the sun, white once it is up
    vec3 dc = mix(vec3(0.150, 0.165, 0.235), vec3(0.62, 0.68, 0.78), uDay) + mix(vec3(1.05, 0.40, 0.17), vec3(0.42, 0.34, 0.26), uDay) * (0.10 + 1.15 * pow(sunAz, 3.0)) * exp(-max(d.y, 0.0) * 2.6);
    cc = mix(cc, dc + vec3(1.0, 0.62, 0.34) * pow(sund, 40.0) * (1.0 - cover) * 0.7, uDawn);
    float moonMask = 1.0 - 0.45 * burn; sun *= 1.0 - 0.62 * cover;
    col = mix(col, cc, cover * 0.82 * moonMask * smoothstep(-0.02, 0.18, h));
  }
#endif
  col += sun;
  gl_FragColor = vec4(col * uIntensity, 1.0);
}`;class m{constructor(i,a,t=!1){this.uniforms={uMoonDir:{value:a.clone().normalize()},uTime:{value:0},uMoonSize:{value:.021},uIntensity:{value:1},uCloud:{value:.5},uDawn:{value:0},uDay:{value:0},uFull:{value:0},uSunDir:{value:new e.Vector3(1,.2,.15).normalize()}},this.cloud={value:null},this.hasCloud={value:0},this.mat=new e.ShaderMaterial({vertexShader:r,fragmentShader:u,defines:t?{PLAIN:1}:{},uniforms:Object.assign({tCloud:this.cloud,uHasCloud:this.hasCloud},this.uniforms),side:e.BackSide,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1}),this.mesh=new e.Mesh(new e.SphereGeometry(1,48,24),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.mesh.name="sky",i.add(this.mesh),new e.TextureLoader().load("./assets/textures/clouds.webp",o=>{o.wrapS=o.wrapT=e.RepeatWrapping,o.colorSpace=e.NoColorSpace,o.anisotropy=t?2:8,this.cloud.value=o,this.hasCloud.value=1})}update(i){this.uniforms.uTime.value+=i}buildEnvironment(i){const a=new e.Scene,t=new e.Mesh(new e.SphereGeometry(50,32,16),this.mat.clone());t.material.uniforms=e.UniformsUtils.clone(this.uniforms),t.material.defines={ENV:1},t.material.uniforms.uIntensity.value=1.6,t.material.uniforms.uFull.value=1,a.add(t);const o=new e.Mesh(new e.CircleGeometry(60,24),new e.MeshBasicMaterial({color:new e.Color(.02,.024,.032)}));o.rotation.x=-Math.PI/2,o.position.y=-1.5,a.add(o);const n=new e.Mesh(new e.SphereGeometry(6,12,8),new e.MeshBasicMaterial({color:new e.Color(.22,.09,.025)}));n.position.set(30,1,22),a.add(n);const s=new e.PMREMGenerator(i),l=s.fromScene(a,.02,.1,100);return this._envs===void 0?this._envs=null:(this._envs&&this._envs.dispose(),this._envs=l),s.dispose(),t.geometry.dispose(),o.geometry.dispose(),n.geometry.dispose(),l.texture}}export{m as Sky};
