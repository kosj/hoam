import*as r from"three";import{CharLight as H}from"./charlight.js";import{Lean as I}from"./lean.js";import{Unseen as q}from"./unseen.js";import{Contact as G,CONTACT as V}from"./underfoot.js";const j=`
in vec3 position;
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,D=`
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 fragColor;
`,z=`
uniform sampler2D tDepth;
uniform float uNear;
uniform float uFar;
float viewZ(float d) { // positive distance along view direction
  float z = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}
`,W=D+z+`
uniform vec2 uTexel;        // 1 / full resolution
uniform mat4 uProj;
uniform mat4 uInvProj;
uniform float uRadius;
uniform float uIntensity;
uniform float uFrame;
const int SAMPLES = SAMPLE_COUNT;

vec3 viewPos(vec2 uv) {
  uv = (floor(uv / uTexel) + 0.5) * uTexel;      // (the middle of a point of the depth: half-size points lie exactly between two of them, and where rounding tips from one to the other dark lines stood in the picture)
  float d = texture(tDepth, uv).x;
  vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
  vec4 v = uInvProj * clip;
  return v.xyz / v.w;
}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

void main() {
  float d0 = texture(tDepth, vUv).x;
  if (d0 >= 0.99999) { fragColor = vec4(1.0); return; }
  vec3 p = viewPos(vUv);
  // Normal from depth: choose the nearer neighbour on each axis to avoid edge artefacts.
  vec3 pr = viewPos(vUv + vec2(uTexel.x, 0.0)), pl = viewPos(vUv - vec2(uTexel.x, 0.0));
  vec3 pu = viewPos(vUv + vec2(0.0, uTexel.y)), pd = viewPos(vUv - vec2(0.0, uTexel.y));
  vec3 dx = abs(pr.z - p.z) < abs(p.z - pl.z) ? pr - p : p - pl;
  vec3 dy = abs(pu.z - p.z) < abs(p.z - pd.z) ? pu - p : p - pd;
  vec3 n = normalize(cross(dx, dy));
  float noise = ign(gl_FragCoord.xy + uFrame * 7.31);
  float ang = noise * 6.2831853;
  float occ = 0.0;
  float radius = uRadius;
  // Project the world-space radius to screen space.
  float rScreen = radius * uProj[1][1] / max(-p.z, 0.05) * 0.5;
  for (int i = 0; i < SAMPLES; i++) {
    float fi = (float(i) + 0.5) / float(SAMPLES);
    float r = sqrt(fi) * rScreen;
    float a = ang + float(i) * 2.39996323;
    vec2 uv = vUv + vec2(cos(a), sin(a)) * r * vec2(uTexel.x / uTexel.y, 1.0);
    vec3 s = viewPos(uv);
    vec3 v = s - p;
    float dist2 = dot(v, v);
    float nv = dot(n, v) - 0.02 * -p.z * 0.1 - 0.01;
    float fall = max(1.0 - dist2 / (radius * radius), 0.0);
    occ += max(nv, 0.0) / (dist2 + 0.001) * fall * 0.35;
  }
  occ = 1.0 - clamp(occ * uIntensity / float(SAMPLES) * 4.0, 0.0, 1.0);
  fragColor = vec4(occ, 0.0, 0.0, 1.0);
}
`,X=D+z+`
uniform sampler2D tAO;
uniform vec2 uDir;   // texel-sized step
void main() {
  float zc = viewZ(texture(tDepth, vUv).x);
  float sum = 0.0, wsum = 0.0;
  for (int i = -3; i <= 3; i++) {
    vec2 uv = vUv + uDir * float(i);
    float z = viewZ(texture(tDepth, uv).x);
    float w = exp(-float(i * i) * 0.18) * max(0.0, 1.0 - abs(z - zc) / (0.06 * zc + 0.05));
    sum += texture(tAO, uv).x * w; wsum += w;
  }
  fragColor = vec4(sum / max(wsum, 1e-4), 0.0, 0.0, 1.0);
}
`,K=D+z+`
uniform sampler2D tColor;
uniform sampler2D tAO;
uniform float uAOStrength;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec3 uFogColor;
uniform vec3 uFogGlowColor;
uniform vec3 uGlowDir;
uniform float uFogDensity;
uniform float uFogHeightFalloff;
uniform float uFogBase;
uniform float uFogMax;
uniform float uTime;
#ifdef FX
uniform sampler2D tFx;               // effects: premultiplied, already fogged by their own distance
#endif
#ifdef DISTORT
uniform sampler2D tDist;             // screen offsets
uniform float uDist;                 // 0 while nothing distorts
#endif
uniform float uDither;              // > 0 only when the HDR chain had to fall back to 8 bits
#if SCATTER > 0
uniform vec4 uLightPos[SCATTER];    // xyz world position, w = range
uniform vec3 uLightCol[SCATTER];    // colour * intensity * gain / (4 pi)
uniform vec4 uLightClip[SCATTER];   // plane of a wall right behind the light (lit side positive), or (0, 0, 0, 1)
uniform int uLightCount;
uniform float uScatterCore;         // (core radius)^2: the source is a flame, not a point
uniform vec3 uHaze;                  // the far air: per metre, from how far on, and how thick the mist lies in the hollows
uniform float uScatterHeight;       // 0..1: how much the glow follows the height falloff of the fog
#ifdef SCATTER_NOISE
uniform sampler2D tNoise;           // tiling value noise
uniform float uScatterNoise;        // 0..1: unevenness of the lit mist
uniform vec4 uDrift;                // wind drift of the two noise layers
#endif
#endif
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`+V+`
void main() {
  vec2 suv = vUv;
#ifdef DISTORT
  // Bent air: rg = how far aside to look (share of the picture), a = its weight, b / a = how far away it is. What stands before it is never drawn into it, and
  // the fighters (alpha 2, see charlight.js) keep their shape: only the night behind them bends, and no piece of one is ever shown beside him.
  vec2 bent = vec2(0.0);
  if (uDist > 0.5) {
    vec4 D = texture(tDist, vUv); bent = clamp(D.rg, -0.10, 0.10);
    if (dot(bent, bent) > 1e-8) {
      if (texture(tColor, vUv).a > 1.5) bent = vec2(0.0);
      float near = D.a > 1e-5 ? D.b / D.a - 0.15 : 0.0;
      for (int i = 0; i < 2; i++) {
        suv = clamp(vUv + bent, 0.001, 0.999);
        if (texture(tColor, suv).a < 1.5 && viewZ(texture(tDepth, suv).x) >= near) break;
        bent *= i == 0 ? 0.4 : 0.0; suv = vUv;
      }
    }
  }
#endif
  vec4 src = texture(tColor, suv);
#ifdef DISTORT
  // Glass parts the colours at a bend, and the bend catches the moon.
  if (dot(bent, bent) > 4e-7) { src.r = texture(tColor, clamp(vUv + bent * 1.055, 0.001, 0.999)).r; src.b = texture(tColor, clamp(vUv + bent * 0.945, 0.001, 0.999)).b; src.rgb *= 1.0 + clamp(dot(bent, vec2(-6.0, 11.0)), -0.26, 0.50); }
#endif
  vec3 col = src.rgb;      // (alpha above 1: a fighter, see charlight.js)
  float d = texture(tDepth, suv).x;
  float ao = mix(1.0, texture(tAO, vUv).x, uAOStrength);
  bool sky = d >= 0.99999;
  if (!sky) col *= ao;
  vec4 clip = vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec4 vdir = uInvProj * clip;
  vec3 rayV = normalize(vdir.xyz / vdir.w);
  vec3 ray = normalize((uCamWorld * vec4(rayV, 0.0)).xyz);
  float dist = sky ? 260.0 : viewZ(d) / max(-rayV.z, 1e-3);
#if CONTACTS > 0
  if (!sky && dist < 32.0 && src.a < 1.15) { vec3 wp = uCamPos + ray * dist; col *= contact(wp);
#if BLAZES > 0
    col *= blaze(wp);
#endif
  }
#endif
  // Analytic exponential height fog (integrated along the view ray).
  float b = max(uFogHeightFalloff, 1e-4);
  float h0 = uCamPos.y - uFogBase;
  float ry = abs(ray.y) < 1e-4 ? 1e-4 : ray.y;
  float relCam = exp(-h0 * b), densCam = uFogDensity * relCam;       // density at eye height
  float fogInt = densCam * (1.0 - exp(-dist * ry * b)) / (ry * b);
  float fog = clamp(1.0 - exp(-max(fogInt, 0.0)), 0.0, uFogMax);
  float glow = pow(max(dot(ray, uGlowDir), 0.0), 6.0);
  vec3 fogCol = mix(uFogColor, uFogGlowColor, glow * 0.85);
  // The night air itself, which no height ends: what stands beyond the walls goes back into it, wood behind wood. And between the walls and the hills mist lies in the hollows, round the feet of the trees.
  if (!sky && dist > uHaze.y && dist < 210.0 && uHaze.x > 0.0) {
    float far = 1.0 - exp(-uHaze.x * max(dist - uHaze.y, 0.0)), y = uCamPos.y + ray.y * dist - uFogBase;
    float lies = uHaze.z * smoothstep(uHaze.y + 14.0, uHaze.y + 52.0, dist) * exp(-max(y - 1.5, 0.0) * 0.17);
#ifdef SCATTER_NOISE
    if (lies > 0.03) { vec2 hq = (uCamPos.xz + ray.xz * dist) * 0.011; float hn = texture(tNoise, hq + uDrift.xy * 0.4).r * 0.65 + texture(tNoise, hq.yx * 2.7 + uDrift.zw * 0.4).r * 0.35; lies *= smoothstep(0.22, 0.70, hn); }
#else
    lies *= 0.62;
#endif
    col = mix(col, mix(uFogColor * 1.7, uFogGlowColor, glow * 0.6), far); col = mix(col, mix(uFogColor * 2.7, uFogGlowColor * 1.1, glow * 0.6), lies);
  }
  else if (sky) col += mix(uFogColor, uFogGlowColor, glow * 0.5) * min(uHaze.x * 95.0, 1.0) * exp(-max(ray.y, 0.0) * 5.5);      // the sky over the hills is never as dark as the zenith: woods stand against it
  col = mix(col, fogCol, fog);
#if SCATTER > 0
  // Airlight. Along the ray o + t*d a light at p (intensity I) adds  sigma/(4 pi) * I * Int w(r)/(r^2 + c^2) dt
  // over the part of [0, dist] inside its range R, where r is the distance to the light. With the window
  // w = (1 - r^2/R^2)^2 the integral stays closed-form (s = t - t0 measured from the closest approach,
  // H^2 = h^2 + c^2, K = 1 + c^2/R^2):   K^2 atan(s/H)/H - ((2K - H^2/R^2) s/R - (s/R)^3 / 3) / R
  // and falls to exactly zero (as the 5th power of the chord) at the range, so there is no edge to see.
  // Stopping at the scene depth is what lets a fighter in front of the fire cut a clean silhouette out of the glow.
  // There are no shadows: only a wall standing right behind a light is honoured, as a plane that ends the segment
  // (without it the air seen through the gate arch would glow from fire baskets that stand outside the wall).
  vec3 air = vec3(0.0);
  for (int i = 0; i < SCATTER; i++) {
    if (i >= uLightCount) break;
    vec3 L = uLightPos[i].xyz - uCamPos;
    float R = uLightPos[i].w;
    float t0 = dot(L, ray);
    float h2 = max(dot(L, L) - t0 * t0, 0.0);
    float a2 = R * R - h2;
    if (a2 <= 0.0) continue;
    float a = sqrt(a2);
    float s0 = max(-t0, -a), s1 = min(dist - t0, a);
    vec4 pl = uLightClip[i];
    float pn = dot(pl.xyz, ray), po = dot(pl.xyz, uCamPos) + pl.w;      // the ray is lit where po + t * pn > 0
    if (abs(pn) > 1e-5) { float sp = -po / pn - t0; if (pn > 0.0) s0 = max(s0, sp); else s1 = min(s1, sp); }
    else if (po < 0.0) continue;
    if (s1 <= s0) continue;
    float iR = 1.0 / R, H2 = h2 + uScatterCore, H = sqrt(H2);
    float K = 1.0 + uScatterCore * iR * iR, x0 = s0 * iR, x1 = s1 * iR;
    float g = K * K * atan(H * (s1 - s0), H2 + s0 * s1) / H
            - iR * ((2.0 * K - H2 * iR * iR) * (x1 - x0) - (x1 * x1 * x1 - x0 * x0 * x0) / 3.0);
    // Fog density and the fog between the eye and the glow, both taken where the ray passes closest to the light.
    float tc = t0 + clamp(0.0, s0, s1);
    float e = exp(clamp(-tc * ry * b, -8.0, 1.0));
    float dens = uFogDensity * mix(1.0, relCam * e, uScatterHeight);
    float tr = exp(-max(densCam * (1.0 - e) / (ry * b), 0.0));
#ifdef SCATTER_NOISE
    // Mist is never even: two drifting layers of soft noise, read where the ray passes the light.
    vec3 pc = uCamPos + ray * tc;
    vec2 q = pc.xz + pc.y * vec2(0.37, -0.29);
    float n = texture(tNoise, q * 0.047 + uDrift.xy).r * 0.62 + texture(tNoise, q.yx * 0.121 + uDrift.zw).r * 0.38;
    dens *= 1.0 + uScatterNoise * (n * 2.0 - 1.0);
#endif
    air += uLightCol[i] * (dens * tr * max(g, 0.0));
  }
  col += air;
#endif
#ifdef FX
  // over the airlight: a flame cuts clearly out of the glow it makes in the mist around it
  vec4 fx = texture(tFx, vUv);      // (light, sparks and the stroke itself are not bent)
  col = col * (1.0 - fx.a) + fx.rgb;
#endif
  col += (ign(gl_FragCoord.xy) - 0.5) * uDither;
  fragColor = vec4(max(col, vec3(0.0)), max(src.a, 1.0));
}
`,k=`
uniform float uFocus;
uniform float uInvFar;
uniform float uInvNear;
float cocAt(float z) {
  float f = clamp((z - uFocus) * uInvFar, 0.0, 1.0), n = clamp((uFocus - z) * uInvNear, 0.0, 1.0);
  return f * f * (3.0 - 2.0 * f) - n * n * (3.0 - 2.0 * n);
}
`,Z=D+z+k+`
uniform sampler2D tColor;
uniform vec2 uTexel;        // texel of the blur buffer
void main() {
  vec2 d = uTexel * 0.25;
  vec3 c[4]; float k[4];
  for (int i = 0; i < 4; i++) {
    vec2 uv = vUv + vec2(i == 0 || i == 2 ? -d.x : d.x, i < 2 ? -d.y : d.y);
    c[i] = texture(tColor, uv).rgb; k[i] = cocAt(viewZ(texture(tDepth, uv).x));
  }
  vec3 sum = vec3(0.0), avg = vec3(0.0); float ws = 0.0, kmin = 1.0, kmax = -1.0;
  for (int i = 0; i < 4; i++) {
    float w = abs(k[i]) / (1.0 + max(c[i].r, max(c[i].g, c[i].b)));       // Karis term: sparks must not turn into confetti
    sum += c[i] * w; ws += w; avg += c[i] * 0.25; kmin = min(kmin, k[i]); kmax = max(kmax, k[i]);
  }
  fragColor = vec4(ws > 1e-5 ? sum / ws : avg, -kmin > kmax ? kmin : kmax);
}
`,Q=D+`
uniform sampler2D tColor;   // rgb, a = signed blur amount (nearest filtered)
uniform vec2 uTexel;
uniform float uRadius;      // largest blur radius, in texels of this buffer
uniform float uFrame;
uniform float uNearOn;
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec4 c0 = texture(tColor, vUv);
  float rot = ign(gl_FragCoord.xy + uFrame * 5.588) * 6.2831853;
  float r = max(max(c0.a, 0.0) * uRadius, 2.5);
  vec3 acc = vec3(0.0); float wsum = 0.0;
  for (int i = 0; i < TAPS; i++) {
    float d = sqrt((float(i) + 0.5) / float(TAPS)) * r, a = rot + float(i) * 2.39996323;
    vec4 s = texture(tColor, vUv + vec2(cos(a), sin(a)) * d * uTexel);
    float fs = max(s.a, 0.0) * uRadius;
    float w = clamp(fs - d + 1.0, 0.0, 1.0) * clamp(fs, 0.0, 1.0);
    acc += s.rgb * w; wsum += w;
  }
  vec3 col = wsum > 1e-4 ? acc / wsum : c0.rgb;
  float alpha = 0.0;
  if (uNearOn > 0.5) {
    vec3 nacc = vec3(0.0); float na = 0.0;
    for (int i = 0; i < NEAR_TAPS; i++) {
      float d = sqrt((float(i) + 0.5) / float(NEAR_TAPS)) * uRadius, a = rot + 1.3 + float(i) * 2.39996323;
      vec4 s = texture(tColor, vUv + vec2(cos(a), sin(a)) * d * uTexel);
      float n = clamp(-s.a, 0.0, 1.0);
      nacc += s.rgb * n; na += n;
    }
    alpha = clamp(na / float(NEAR_TAPS) * 2.0, 0.0, 1.0);
    if (na > 1e-4) col = mix(col, nacc / na, alpha);
  }
  fragColor = vec4(col, alpha);
}
`,Y=D+`
uniform sampler2D tColor;
uniform vec2 uTexel;
void main() {
  vec4 s = texture(tColor, vUv) * 4.0;
  s += (texture(tColor, vUv + vec2(-uTexel.x, 0.0)) + texture(tColor, vUv + vec2(uTexel.x, 0.0))
      + texture(tColor, vUv + vec2(0.0, -uTexel.y)) + texture(tColor, vUv + vec2(0.0, uTexel.y))) * 2.0;
  s += texture(tColor, vUv + vec2(-uTexel.x, -uTexel.y)) + texture(tColor, vUv + vec2(uTexel.x, -uTexel.y))
     + texture(tColor, vUv + vec2(-uTexel.x, uTexel.y)) + texture(tColor, vUv + vec2(uTexel.x, uTexel.y));
  fragColor = s / 16.0;
}
`,J=D+z+`
uniform sampler2D tFx; uniform float uFxOn; uniform sampler2D tColor; uniform mat4 uBack; uniform vec2 uMost; uniform float uFrame, uOpen;      // from this picture's clip space to the last one's; longest streak (uv)
float ignS(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec4 c = texture(tColor, vUv); if (c.a > 1.4) { fragColor = c; return; }
  float d = texture(tDepth, vUv).x; vec4 q = uBack * vec4(vec3(vUv, d) * 2.0 - 1.0, 1.0); vec2 v = (vUv - (q.xy / q.w * 0.5 + 0.5)) * uOpen; float l = length(v / uMost); if (l > 1.0) v /= l;
  if (length(v * vec2(textureSize(tColor, 0))) < 0.6) { fragColor = c; return; }
  // (the effects are taken off the picture first and laid over it again crisp: a streak of the shutter's few steps made ladders of the sparks and smeared the blood along the wall)
  vec4 fx = texture(tFx, vUv) * uFxOn; vec3 s = max(c.rgb - fx.rgb, 0.0) / max(1.0 - fx.a, 0.25); float n = 1.0, j = ignS(gl_FragCoord.xy + uFrame * 5.588) - 0.5;
  for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 at = vUv + v * (float(i) + j) / 3.0; vec4 t = texture(tColor, at), f = texture(tFx, at) * uFxOn; float w = 1.0 - step(1.4, t.a); s += min(max(t.rgb - f.rgb, 0.0) / max(1.0 - f.a, 0.25), vec3(24.0)) * w; n += w; }
  fragColor = vec4(s / n * (1.0 - fx.a) + fx.rgb, c.a);
}
`,$=D+z+k+`
uniform sampler2D tColor;
uniform sampler2D tDof;
uniform float uRadiusPx;    // largest blur radius in full-resolution pixels
#ifdef FX
uniform sampler2D tFx;
#endif
void main() {
  vec4 src = texture(tColor, vUv); vec3 sharp = src.rgb;
  vec4 dof = texture(tDof, vUv);
  float coc = cocAt(viewZ(texture(tDepth, vUv).x));
  float far = smoothstep(0.5, 2.0, max(coc, 0.0) * uRadiusPx);
#ifdef FX
  // Blood leaves no depth behind, so the wall beyond it would decide its blur; it flies where the lens is focused. So it is laid over the blurred
  // wall, crisp: never the crisp wall let through with it (the fringe of a flame is as red as blood, and the window lattice behind a fire basket
  // stood sharp in the air above it). Blood is as blue as it is green, a flame has no blue at all.
  vec4 fx = texture(tFx, vUv);
  dof.rgb = mix(dof.rgb, dof.rgb * (1.0 - fx.a) + fx.rgb, smoothstep(0.15, 0.6, fx.a) * smoothstep(1.8, 3.2, fx.r / (max(fx.g, fx.b) + 1e-4)) * (1.0 - smoothstep(0.3, 0.8, fx.r)) * (1.0 - smoothstep(2.5, 4.5, fx.g / (fx.b + 1e-4))));
  // The same for the sheet a blade leaves (steel, frost or red, never as yellow as a flame): crisp on the bodies and smeared on the wall behind them it was cut off along their outlines.
  { float g = fx.g / (fx.b + 1e-4), red = fx.r / (max(fx.g, fx.b) + 1e-4); dof.rgb = mix(dof.rgb, dof.rgb * (1.0 - fx.a) + fx.rgb, smoothstep(0.03, 0.14, max(fx.a, max(fx.r, fx.b) * 0.5)) * (1.0 - smoothstep(1.25, 1.9, g)) * (1.0 - smoothstep(1.8, 3.2, red))); }
  // Sparks give light and cover nothing: they fly where the fighters are, so their lines stay hair-thin over a blurred wall.
  dof.rgb += fx.rgb * (1.0 - smoothstep(0.02, 0.10, fx.a)) * smoothstep(0.25, 0.80, max(fx.r, fx.b));
#endif
  fragColor = vec4(mix(sharp, dof.rgb, far + dof.a - far * dof.a), src.a);
}
`,ee=D+`
uniform sampler2D tColor;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
vec3 pre(vec3 c) {
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  return min(c * contrib, vec3(40.0));
}
void main() {
  vec3 a = pre(texture(tColor, vUv + uTexel * vec2(-1.0, -1.0)).rgb);
  vec3 b = pre(texture(tColor, vUv + uTexel * vec2( 1.0, -1.0)).rgb);
  vec3 c = pre(texture(tColor, vUv + uTexel * vec2(-1.0,  1.0)).rgb);
  vec3 d = pre(texture(tColor, vUv + uTexel * vec2( 1.0,  1.0)).rgb);
  // Karis average to suppress fireflies.
  float wa = 1.0 / (1.0 + max(a.r, max(a.g, a.b)));
  float wb = 1.0 / (1.0 + max(b.r, max(b.g, b.b)));
  float wc = 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
  float wd = 1.0 / (1.0 + max(d.r, max(d.g, d.b)));
  fragColor = vec4((a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd), 1.0);
}
`,te=D+`
uniform sampler2D tColor;
uniform vec2 uTexel;
void main() {
  vec3 a = texture(tColor, vUv + uTexel * vec2(-2.0,  2.0)).rgb;
  vec3 b = texture(tColor, vUv + uTexel * vec2( 0.0,  2.0)).rgb;
  vec3 c = texture(tColor, vUv + uTexel * vec2( 2.0,  2.0)).rgb;
  vec3 d = texture(tColor, vUv + uTexel * vec2(-2.0,  0.0)).rgb;
  vec3 e = texture(tColor, vUv).rgb;
  vec3 f = texture(tColor, vUv + uTexel * vec2( 2.0,  0.0)).rgb;
  vec3 g = texture(tColor, vUv + uTexel * vec2(-2.0, -2.0)).rgb;
  vec3 h = texture(tColor, vUv + uTexel * vec2( 0.0, -2.0)).rgb;
  vec3 i = texture(tColor, vUv + uTexel * vec2( 2.0, -2.0)).rgb;
  vec3 j = texture(tColor, vUv + uTexel * vec2(-1.0,  1.0)).rgb;
  vec3 k = texture(tColor, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
  vec3 l = texture(tColor, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  vec3 m = texture(tColor, vUv + uTexel * vec2( 1.0, -1.0)).rgb;
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  fragColor = vec4(col, 1.0);
}
`,ae=D+`
uniform sampler2D tColor;   // lower mip (smaller)
uniform sampler2D tBase;    // current mip
uniform vec2 uTexel;
uniform float uRadius;
void main() {
  vec2 t = uTexel * uRadius;
  vec3 s = texture(tColor, vUv).rgb * 4.0;
  s += (texture(tColor, vUv + vec2(-t.x, 0.0)).rgb + texture(tColor, vUv + vec2(t.x, 0.0)).rgb
      + texture(tColor, vUv + vec2(0.0, -t.y)).rgb + texture(tColor, vUv + vec2(0.0, t.y)).rgb) * 2.0;
  s += texture(tColor, vUv + vec2(-t.x, -t.y)).rgb + texture(tColor, vUv + vec2(t.x, -t.y)).rgb
     + texture(tColor, vUv + vec2(-t.x, t.y)).rgb + texture(tColor, vUv + vec2(t.x, t.y)).rgb;
  fragColor = vec4(texture(tBase, vUv).rgb + s / 16.0, 1.0);
}
`,oe=D+`
uniform sampler2D tColor;    // bright pass of the frame
uniform vec2 uSun;           // where the sun is, 0..1
uniform float uAspect;
uniform float uGain;
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec2 v = (uSun - vUv) / 22.0; vec3 acc = vec3(0.0); float w = 1.0, j = ign(gl_FragCoord.xy);
  for (int i = 0; i < 22; i++) {
    vec2 u = vUv + v * (float(i) + j) * 0.92, q = (u - uSun) * vec2(uAspect, 1.0);
    acc += min(texture(tColor, u).rgb, vec3(4.0)) * smoothstep(0.55, 0.04, length(q)) * w; w *= 0.965;      // only the sky close to the sun throws them
  }
  vec2 q = (vUv - uSun) * vec2(uAspect, 1.0);
  fragColor = vec4(acc / 22.0 * uGain * exp(-dot(q, q) * 1.6), 0.0);
}
`,re=D+`
uniform sampler2D tColor;
uniform sampler2D tBloom;
uniform vec2 uTexel;
uniform float uExposure;
uniform float uBloom;
uniform float uAberration;
uniform float uImpact;        // radial blur strength (0..1)
uniform vec2 uImpactCenter;
uniform float uVignette; uniform float uMid; uniform mat3 uSight; uniform float uSightOn;
uniform float uGrain;
uniform float uTime;
uniform float uSaturation;
uniform float uContrast;
uniform vec3 uTintShadows;
uniform vec3 uTintHighlights;
uniform float uDesaturate;    // 0..1 (death / execution)
uniform vec3 uFlashColor;
uniform float uFlash;
uniform float uFade;          // 0 = visible, 1 = black
uniform float uRedVignette;   // low health / damage pulse
uniform float uLetterbox;
// The hush: at the height of a fight the world behind the fighters goes dark and still for a moment, and only they and the light remain (see spectacle.js).
uniform float uHush;
uniform vec4 uCut;            // where the blow landed (uv) and which way it went (unit, in the picture)
uniform vec2 uShear;          // the picture slips apart along the cut (share of its height); aspect

// ACES filmic (Stephen Hill fit)
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 aces(vec3 color) {
  const mat3 inM = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
  const mat3 outM = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
  color = inM * color;
  color = RRTAndODTFit(color);
  return clamp(outM * color, 0.0, 1.0);
}
// AgX (Troy Sobotka; the fit three.js uses): colours pale as they get brighter, the way film and an eye see them, instead of running into pure orange and pure blue.
vec3 agx(vec3 c) {
  const mat3 toRec = mat3(0.6274, 0.0691, 0.0164, 0.3293, 0.9195, 0.0880, 0.0433, 0.0113, 0.8956), toRgb = mat3(1.6605, -0.1246, -0.0182, -0.5876, 1.1329, -0.1006, -0.0728, -0.0083, 1.1187);
  const mat3 inM = mat3(0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859);
  const mat3 outM = mat3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405);
  c = clamp((log2(max(inM * (toRec * max(c, 0.0)), 1e-10)) + 12.47393) / 16.5, 0.0, 1.0);
  vec3 a = c * c, b = a * a; c = 15.5 * b * a - 40.14 * b * c + 31.96 * b - 6.868 * a * c + 0.4298 * a + 0.1191 * c - 0.00232;
  return clamp(toRgb * pow(max(outM * c, 0.0), vec3(2.2)), 0.0, 1.0);
}
uniform float uFlame; uniform float uHalation; uniform vec4 uFilm;      // share of it; its exposure, contrast (round the grey of a night) and saturation
float hash(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }

// The grain of film: clumps a pixel and a half wide, not one speck to a pixel; most of it in the middle greys, little in deep black and in white.
vec3 hash3(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }
vec3 clump(vec2 p) { p = mat2(0.7986, 0.6018, -0.6018, 0.7986) * p; vec2 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(mix(hash3(i), hash3(i + vec2(1.0, 0.0)), f.x), mix(hash3(i + vec2(0.0, 1.0)), hash3(i + vec2(1.0, 1.0)), f.x), f.y) - 0.5; }      // (turned: a net that runs with the pixels beats against them and looks like canvas)

// Fighters are marked in the alpha channel.
float figure(vec2 uv) { return smoothstep(1.15, 1.75, texture(tColor, uv).a); }


// Halation: strong light goes through the film, comes back from its rear side and fogs the red layer round the bright spot.
vec3 sampleScene(vec2 uv) {
  vec3 c = texture(tColor, uv).rgb, b = texture(tBloom, uv).rgb * uBloom;
  return c + b + vec3(1.0, 0.24, 0.05) * uHalation * b.r * smoothstep(0.55, 0.95, b.r / max(max(b.g, b.b), 1e-4)) * (1.0 - smoothstep(0.25, 1.10, max(c.r, c.g)));
}

void main() {
  vec2 uv = vUv; 
  if (abs(uShear.x) > 1e-5) {
    vec2 q = (uv - uCut.xy) * vec2(uShear.y, 1.0); float d = q.x * -uCut.w + q.y * uCut.z, along = dot(q, uCut.zw), near = exp(-along * along * 9.0); uv -= uCut.zw * vec2(1.0 / uShear.y, 1.0) * sign(d) * uShear.x * near * exp(-abs(d) * 3.0);      // (only round the wound, so no edge runs across the picture)
    uv = 1.0 - abs(1.0 - abs(uv));
  }
  vec2 fromC = uv - 0.5;
  float r2 = dot(fromC, fromC);
  vec3 col;
  vec2 ca = fromC * (uAberration * (0.6 + r2 * 2.5));
  if (uImpact > 0.001) {
    vec2 dir = (uv - uImpactCenter) * uImpact * 0.12;
    vec3 acc = vec3(0.0);
    float j = hash(gl_FragCoord.xy + uTime);
    for (int i = 0; i < 8; i++) {
      float t = (float(i) + j) / 8.0;
      vec2 u = uv - dir * t;
      acc += vec3(sampleScene(u + ca).r, sampleScene(u).g, sampleScene(u - ca).b);
    }
    col = acc / 8.0;
  } else {
    col = vec3(sampleScene(uv + ca).r, sampleScene(uv).g, sampleScene(uv - ca).b);
  }
  col *= uExposure;
  { float red = smoothstep(0.70, 0.90, (col.r - max(col.g, col.b)) / max(col.r, 1e-4)) * smoothstep(0.20, 0.80, col.r);      // the red of a blow that no guard stops is a sign, not a light: it stays red
    float top = max(col.r, 1e-4), flame = smoothstep(0.45, 0.80, (col.r - col.b) / top) * smoothstep(0.18, 0.40, col.g / top) * smoothstep(0.55, 1.60, col.r) * (1.0 - red);      // a flame keeps its amber: on this film it would turn to salmon
    vec3 f = agx(col * uFilm.y); float y = max(dot(f, vec3(0.2126, 0.7152, 0.0722)), 1e-5), k = pow(y / 0.10, uFilm.z - 1.0); f = mix(vec3(y), f, uFilm.w) * k; f = max(f, 0.0); { float t = max(f.r, max(f.g, f.b)); if (t > 1.0) f = mix(f / t, vec3(1.0), clamp(1.0 - 1.0 / t, 0.0, 1.0)); } col = mix(aces(col), f, uFilm.x * (1.0 - 0.85 * red - uFlame * flame)); }
  // Grade in display-linear space.
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma), col, uSaturation);
  col = mix(col, col * uTintShadows * 2.0, (1.0 - smoothstep(0.0, 0.45, luma)) * 0.55);
  col = mix(col, col * uTintHighlights * 2.0, smoothstep(0.35, 1.0, luma) * 0.55);
  col = mix(max((col - 0.18) * uContrast + 0.18, 0.0), 0.18 * pow(max(col, 0.0) / 0.18, vec3(uContrast)), 0.5);      // (a straight line through the middle grey cut everything below one per cent off to plain black: doors, stairs, the wood under the roofs)
  // The middle tones come up, most where the fight is (the middle of the picture); the black of the night and what is lit already stay as they are.
  { float m = dot(col, vec3(0.2126, 0.7152, 0.0722)); col *= 1.0 + uMid * smoothstep(0.0015, 0.022, m) * (1.0 - smoothstep(0.10, 0.50, m)) * (1.0 - 0.65 * smoothstep(0.10, 0.42, r2 * 1.6)); }
  float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, vec3(l2) * vec3(1.02, 0.97, 0.94), uDesaturate);
  if (uHush > 0.002) { float w = uHush * (1.0 - 0.80 * figure(uv)) * (1.0 - smoothstep(0.30, 0.85, l2)); col = mix(col, vec3(l2) * vec3(0.44, 0.48, 0.56), w); }
  float vig = smoothstep(0.95, 0.15, r2 * uVignette * 2.4);
  col *= mix(1.0, vig, 0.60);
  col = mix(col, vec3(0.55, 0.02, 0.01) * (0.4 + l2), uRedVignette * smoothstep(0.08, 0.5, r2));
  col += uFlashColor * uFlash;
  if (uSightOn > 0.5) col = clamp(uSight * clamp(col, 0.0, 1.0), 0.0, 1.0);
  col = pow(col, vec3(1.0 / 2.2));
  { vec2 gp = gl_FragCoord.xy * uTexel.y * 1000.0 + fract(floor(uTime * 24.0) * 0.6180) * vec2(311.0, 173.0); vec3 gc = clump(gp / 1.45); float g = gc.y * 0.80 + (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.40, v = dot(col, vec3(0.30, 0.59, 0.11));
    col += (g + vec3(gc.x, 0.0, gc.z) * 0.35) * uGrain * 1.9 * (0.30 + 0.70 * smoothstep(0.02, 0.22, v)) * (1.0 - 0.75 * smoothstep(0.45, 0.95, v)); }      // twenty-four pictures a second
  col *= 1.0 - uFade;
  float lb = step(uLetterbox * 0.5, uv.y) * step(uv.y, 1.0 - uLetterbox * 0.5);
  col *= lb;
  fragColor = vec4(clamp(col, 0.0, 1.0), dot(clamp(col, 0.0, 1.0), vec3(0.299, 0.587, 0.114)));
}
`,le=D+`
uniform sampler2D tColor;
uniform vec2 uTexel;
uniform float uSharpen;
void main() {
  vec4 cM = texture(tColor, vUv);
  float lM = cM.a;
  float lN = textureOffset(tColor, vUv, ivec2(0, 1)).a;
  float lS = textureOffset(tColor, vUv, ivec2(0, -1)).a;
  float lE = textureOffset(tColor, vUv, ivec2(1, 0)).a;
  float lW = textureOffset(tColor, vUv, ivec2(-1, 0)).a;
  float lMin = min(lM, min(min(lN, lS), min(lE, lW)));
  float lMax = max(lM, max(max(lN, lS), max(lE, lW)));
  float range = lMax - lMin;
  if (range < max(0.0312, lMax * 0.125)) {
    // No edge: optional mild sharpening.
    vec3 blur = (textureOffset(tColor, vUv, ivec2(0, 1)).rgb + textureOffset(tColor, vUv, ivec2(0, -1)).rgb
               + textureOffset(tColor, vUv, ivec2(1, 0)).rgb + textureOffset(tColor, vUv, ivec2(-1, 0)).rgb) * 0.25;
    fragColor = vec4(clamp(cM.rgb + (cM.rgb - blur) * uSharpen, 0.0, 1.0), 1.0);
    return;
  }
  float lNW = textureOffset(tColor, vUv, ivec2(-1, 1)).a;
  float lNE = textureOffset(tColor, vUv, ivec2(1, 1)).a;
  float lSW = textureOffset(tColor, vUv, ivec2(-1, -1)).a;
  float lSE = textureOffset(tColor, vUv, ivec2(1, -1)).a;
  float edgeH = abs(lNW + lSW - 2.0 * lW) + 2.0 * abs(lN + lS - 2.0 * lM) + abs(lNE + lSE - 2.0 * lE);
  float edgeV = abs(lNW + lNE - 2.0 * lN) + 2.0 * abs(lW + lE - 2.0 * lM) + abs(lSW + lSE - 2.0 * lS);
  bool horz = edgeH >= edgeV;
  float l1 = horz ? lS : lW;
  float l2 = horz ? lN : lE;
  float g1 = l1 - lM, g2 = l2 - lM;
  bool steep1 = abs(g1) >= abs(g2);
  float gradScaled = 0.25 * max(abs(g1), abs(g2));
  float stepLen = horz ? uTexel.y : uTexel.x;
  float lumaLocalAvg;
  if (steep1) { stepLen = -stepLen; lumaLocalAvg = 0.5 * (l1 + lM); } else { lumaLocalAvg = 0.5 * (l2 + lM); }
  vec2 uv = vUv;
  if (horz) uv.y += stepLen * 0.5; else uv.x += stepLen * 0.5;
  vec2 off = horz ? vec2(uTexel.x, 0.0) : vec2(0.0, uTexel.y);
  vec2 uv1 = uv - off, uv2 = uv + off;
  float e1 = texture(tColor, uv1).a - lumaLocalAvg;
  float e2 = texture(tColor, uv2).a - lumaLocalAvg;
  bool r1 = abs(e1) >= gradScaled, r2 = abs(e2) >= gradScaled;
  const float Q[8] = float[8](1.5, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0, 8.0);
  for (int i = 0; i < 8; i++) {
    if (r1 && r2) break;
    if (!r1) { uv1 -= off * Q[i]; e1 = texture(tColor, uv1).a - lumaLocalAvg; r1 = abs(e1) >= gradScaled; }
    if (!r2) { uv2 += off * Q[i]; e2 = texture(tColor, uv2).a - lumaLocalAvg; r2 = abs(e2) >= gradScaled; }
  }
  float d1 = horz ? (vUv.x - uv1.x) : (vUv.y - uv1.y);
  float d2 = horz ? (uv2.x - vUv.x) : (uv2.y - vUv.y);
  bool dir1 = d1 < d2;
  float dFinal = min(d1, d2);
  float edgeLen = d1 + d2;
  float pixOff = -dFinal / edgeLen + 0.5;
  bool lumaCenterSmaller = lM < lumaLocalAvg;
  bool correct = ((dir1 ? e1 : e2) < 0.0) != lumaCenterSmaller;
  float finalOff = correct ? pixOff : 0.0;
  float lAvg = (1.0 / 12.0) * (2.0 * (lN + lS + lE + lW) + lNW + lNE + lSW + lSE);
  float sub1 = clamp(abs(lAvg - lM) / range, 0.0, 1.0);
  float sub2 = (-2.0 * sub1 + 3.0) * sub1 * sub1;
  finalOff = max(finalOff, sub2 * sub2 * 0.75);
  vec2 fuv = vUv;
  if (horz) fuv.y += finalOff * stepLen; else fuv.x += finalOff * stepLen;
  fragColor = vec4(texture(tColor, fuv).rgb, 1.0);
}
`;function ie(){const i=new Float32Array(64),t=new Uint8Array(4096);let e=2654435769;const o=()=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),e^=e>>>15,(e>>>0)/4294967296);for(let l=0;l<64;l++)i[l]=o();const s=(l,u)=>i[(u%8+8)%8*8+(l%8+8)%8];for(let l=0;l<64;l++)for(let u=0;u<64;u++){const b=u/64*8,p=l/64*8,g=Math.floor(b),C=Math.floor(p);let w=b-g,v=p-C;w=w*w*(3-2*w),v=v*v*(3-2*v);const U=(s(g,C)*(1-w)+s(g+1,C)*w)*(1-v)+(s(g,C+1)*(1-w)+s(g+1,C+1)*w)*v;t[l*64+u]=Math.round(U*255)}let f=255,x=0,c=0;for(const l of t)l<f&&(f=l),l>x&&(x=l),c+=l;const h=c/t.length,m=127/Math.max(x-h,h-f,1);for(let l=0;l<t.length;l++)t[l]=Math.round(127.5+(t[l]-h)*m);const a=new r.DataTexture(t,64,64,r.RedFormat,r.UnsignedByteType);return a.wrapS=a.wrapT=r.RepeatWrapping,a.minFilter=a.magFilter=r.LinearFilter,a.generateMipmaps=!1,a.colorSpace=r.NoColorSpace,a.needsUpdate=!0,a}function M(P,n,i){return new r.RawShaderMaterial({glslVersion:r.GLSL3,vertexShader:j,fragmentShader:P,uniforms:n,defines:i||{},depthTest:!1,depthWrite:!1,toneMapped:!1})}const E={low:{scale:.6,blazes:[0,0],msaa:0,ao:!1,aoSamples:8,bloomLevels:4,fxaa:!0,shadow:1024,maxPixelRatio:1,shadowEvery:2,scatter:3,scatterFx:1,scatterNoise:!1,dof:0,fx:!1},medium:{scale:.85,blazes:[2,5],msaa:0,ao:!0,aoSamples:10,bloomLevels:5,fxaa:!0,shadow:2048,maxPixelRatio:1.25,scatter:5,scatterFx:2,scatterNoise:!0,dof:16,fx:!0},high:{scale:1,blazes:[3,8],msaa:4,ao:!0,aoSamples:16,bloomLevels:6,fxaa:!0,shadow:2048,maxPixelRatio:1.5,scatter:8,scatterFx:2,scatterNoise:!0,dof:32,fx:!0},ultra:{scale:1,blazes:[3,8],msaa:4,ao:!0,aoSamples:24,bloomLevels:6,fxaa:!0,shadow:4096,maxPixelRatio:2,scatter:8,scatterFx:2,scatterNoise:!0,dof:48,fx:!0}},A=48,se=6,ue=[[0,0,.97],[-.8,-.7,.97],[.8,.7,.97],[0,0,.999],[.8,-.7,.999]],B=.02,ne=540;function me(){Object.assign(E.low,{scale:.72,maxPixelRatio:2,fxaa:!0,shadow:1024}),Object.assign(E.medium,{scale:.82,maxPixelRatio:2,aoSamples:8,shadow:1024,dof:12}),Object.assign(E.high,{scale:.9,maxPixelRatio:2,msaa:0,aoSamples:10,shadow:2048,dof:16}),Object.assign(E.ultra,{scale:1,maxPixelRatio:2.5,msaa:4,aoSamples:16,shadow:2048})}class xe{constructor(n,i,t,e="high"){const o=n.getContext();if(this.hdrType=o.getExtension("EXT_color_buffer_half_float")||o.getExtension("EXT_color_buffer_float")?r.HalfFloatType:r.UnsignedByteType,this.hdrType===r.HalfFloatType)try{const h=o.createTexture(),m=o.createFramebuffer();o.bindTexture(o.TEXTURE_2D,h),o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,4,4,0,o.RGBA,o.HALF_FLOAT,null),o.bindFramebuffer(o.FRAMEBUFFER,m),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,h,0),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE&&(this.hdrType=r.UnsignedByteType),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindTexture(o.TEXTURE_2D,null),o.deleteFramebuffer(m),o.deleteTexture(h),n.resetState()}catch{this.hdrType=r.UnsignedByteType}this.ldrFallback=this.hdrType!==r.HalfFloatType,this.renderer=n,this.scene=i,this.camera=t,this.q={...E[e]},this.qualityName=e,this.tri=new r.Mesh(new r.BufferGeometry,null),this.tri.geometry.setAttribute("position",new r.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.tri.frustumCulled=!1,this.quadScene=new r.Scene,this.quadScene.add(this.tri),this.quadCam=new r.OrthographicCamera(-1,1,1,-1,0,1),this.frame=0,this.time=0,this.dynScale=1,this.unseen=new q,this.lean=new I,this.chars=new H;{const h=this.compile=n.compile;n.compile=(m,a,l)=>(this.chars.dress(i),h.call(n,m,a,l))}this.params={exposure:1,bloom:.55,bloomThreshold:1,bloomKnee:.6,bloomRadius:1,aoStrength:.9,aoRadius:.55,aoIntensity:1.6,fogColor:new r.Color(.038,.047,.064),fogGlowColor:new r.Color(.24,.27,.33),glowDir:new r.Vector3(.3,.5,-.8).normalize(),fogDensity:.0155,fogHeightFalloff:.16,fogBase:0,fogMax:.92,haze:new r.Vector3(.009,30,.5),scatter:.72,scatterRange:.85,scatterCore:.35,scatterHeight:1,scatterNoise:.4,dof:0,dofFocus:4,dofRange:8,shutter:1,aberration:3e-4,plain:0,impact:0,impactCenter:new r.Vector2(.5,.5),vignette:1,mid:0,grain:.012,saturation:1.05,contrast:1.095,film:new r.Vector4(1,.48,1.5,1.13),tintShadows:new r.Color(.47,.5,.56),tintHighlights:new r.Color(.53,.5,.46),rays:0,raysDir:new r.Vector3(0,1,0),charKey:1,charRim:1,charWarm:0,charLow:0,hush:0,cut:new r.Vector4(.5,.5,1,0),shear:0,desaturate:0,flashColor:new r.Color(1,1,1),flash:0,fade:0,redVignette:0,letterbox:0,sharpen:.16};const s=this.params;this.mAO=M(W,{tDepth:{value:null},uNear:{value:.1},uFar:{value:100},uTexel:{value:new r.Vector2},uProj:{value:new r.Matrix4},uInvProj:{value:new r.Matrix4},uRadius:{value:s.aoRadius},uIntensity:{value:s.aoIntensity},uFrame:{value:0}},{SAMPLE_COUNT:this.q.aoSamples}),this.mAOBlur=M(X,{tDepth:{value:null},tAO:{value:null},uNear:{value:.1},uFar:{value:100},uDir:{value:new r.Vector2}}),this._src=new Float32Array(A*8),this._srcN=0,this._pick=new Int16Array(A+1),this._score=new Float32Array(A+1),this._srcClip=new Float32Array(A*4),this._lightPos=new Float32Array(A*4),this._lightCol=new Float32Array(A*3),this._lightClip=new Float32Array(A*4),this._frustum=new r.Frustum,this._m4=new r.Matrix4,this._v3=new r.Vector3,this._texel=new r.Vector2;const f=this.q.scatter+this.q.scatterFx,x=this.qualityName==="low"?3:8;this.contact=new G(x,this.q.blazes[0],this.q.blazes[1]),this.mFog=M(K,{tColor:{value:null},tDepth:{value:null},tAO:{value:null},uAOStrength:{value:1},uNear:{value:.1},uFar:{value:100},uInvProj:{value:new r.Matrix4},uCamWorld:{value:new r.Matrix4},uCamPos:{value:new r.Vector3},uFogColor:{value:s.fogColor},uHaze:{value:s.haze},uFogGlowColor:{value:s.fogGlowColor},uGlowDir:{value:s.glowDir},uFogDensity:{value:0},uFogHeightFalloff:{value:0},uFogBase:{value:0},uFogMax:{value:1},uTime:{value:0},uDither:{value:this.ldrFallback?1/255:0},uLightPos:{value:this._lightPos.subarray(0,Math.max(1,f)*4)},uLightCol:{value:this._lightCol.subarray(0,Math.max(1,f)*3)},uLightClip:{value:this._lightClip.subarray(0,Math.max(1,f)*4)},uLightCount:{value:0},uScatterCore:{value:.1},uScatterHeight:{value:1},tNoise:{value:ie()},uScatterNoise:{value:0},uDrift:{value:new r.Vector4},tFx:{value:null},tDist:{value:null},uDist:{value:0}},{SCATTER:f,CONTACTS:x,BLAZES:this.q.blazes[0],LIMBS:this.q.blazes[1]}),Object.assign(this.mFog.uniforms,this.contact.u,this.contact.f),this.q.scatterNoise&&(this.mFog.defines.SCATTER_NOISE=1),this.fx=null;const c=()=>({uFocus:{value:4},uInvFar:{value:.1},uInvNear:{value:.3},tDepth:{value:null},uNear:{value:.1},uFar:{value:100}});this.mDofPre=M(Z,{tColor:{value:null},uTexel:{value:new r.Vector2},...c()}),this.mDofBlur=M(Q,{tColor:{value:null},uTexel:{value:new r.Vector2},uRadius:{value:0},uFrame:{value:0},uNearOn:{value:0}},{TAPS:Math.max(1,this.q.dof),NEAR_TAPS:Math.max(1,this.q.dof>>1)}),this.mDofTent=M(Y,{tColor:{value:null},uTexel:{value:new r.Vector2}}),this.mDofMix=M($,{tFx:{value:null},tColor:{value:null},tDof:{value:null},uRadiusPx:{value:0},...c()}),this.mShut=M(J,{tFx:{value:null},uFxOn:{value:0},tColor:{value:null},tDepth:{value:null},uNear:{value:.1},uFar:{value:100},uBack:{value:new r.Matrix4},uMost:{value:new r.Vector2(.02,.035)},uFrame:{value:0},uOpen:{value:.5}}),this.mPre=M(ee,{tColor:{value:null},uTexel:{value:new r.Vector2},uThreshold:{value:1},uKnee:{value:.5}}),this.mDown=M(te,{tColor:{value:null},uTexel:{value:new r.Vector2}}),this.mUp=M(ae,{tColor:{value:null},tBase:{value:null},uTexel:{value:new r.Vector2},uRadius:{value:1}}),this.mRays=M(oe,{tColor:{value:null},uSun:{value:new r.Vector2},uAspect:{value:1},uGain:{value:0}}),this.mRays.blending=r.CustomBlending,this.mRays.blendSrc=this.mRays.blendDst=r.OneFactor,this.mRays.transparent=!0,this.mFinal=M(re,{tColor:{value:null},tBloom:{value:null},uTexel:{value:new r.Vector2},uExposure:{value:1},uBloom:{value:.5},uAberration:{value:0},uImpact:{value:0},uImpactCenter:{value:s.impactCenter},uVignette:{value:1},uSight:{value:new r.Matrix3},uSightOn:{value:0},uMid:{value:0},uGrain:{value:0},uTime:{value:0},uSaturation:{value:1},uContrast:{value:1},uTintShadows:{value:s.tintShadows},uTintHighlights:{value:s.tintHighlights},uDesaturate:{value:0},uFlashColor:{value:s.flashColor},uFlash:{value:0},uFade:{value:0},uFlame:{value:.7},uHalation:{value:.42},uFilm:{value:s.film},uRedVignette:{value:0},uLetterbox:{value:0},uHush:{value:0},uCut:{value:s.cut},uShear:{value:new r.Vector2(0,1.78)}}),this.mFXAA=M(le,{tColor:{value:null},uTexel:{value:new r.Vector2},uSharpen:{value:.25}}),this.targets=null,this.setSize(window.innerWidth,window.innerHeight)}_rt(n,i,t={}){const e=new r.WebGLRenderTarget(Math.max(1,n|0),Math.max(1,i|0),{type:t.type||this.hdrType,format:t.format||r.RGBAFormat,minFilter:t.nearest?r.NearestFilter:r.LinearFilter,magFilter:t.nearest?r.NearestFilter:r.LinearFilter,depthBuffer:!!t.depth,samples:t.samples||0,stencilBuffer:!1,generateMipmaps:!1});return e.texture.colorSpace=r.NoColorSpace,t.depth&&(e.depthTexture=new r.DepthTexture(Math.max(1,n|0),Math.max(1,i|0)),e.depthTexture.type=r.UnsignedIntType,e.depthTexture.minFilter=r.NearestFilter,e.depthTexture.magFilter=r.NearestFilter),e}setSize(n,i){this.cssW=n,this.cssH=i;const t=Math.min(window.devicePixelRatio||1,this.q.maxPixelRatio)*this.q.scale*this.dynScale,e=Math.max(160,Math.round(n*t)),o=Math.max(90,Math.round(i*t));if(this.targets&&this.w===e&&this.h===o)return;if(this.w=e,this.h=o,this.targets)for(const c in this.targets){const h=this.targets[c];(Array.isArray(h)?h:[h]).forEach(m=>m&&m.dispose())}const s={};if(s.scene=this._rt(e,o,{depth:!0,samples:this.q.msaa}),s.aoA=this._rt(e/2,o/2,{type:r.UnsignedByteType}),s.aoB=this._rt(e/2,o/2,{type:r.UnsignedByteType}),s.hdr=this._rt(e,o),this.fx&&this.q.fx&&(s.fx=this._rt(e,o)),this.fx&&!this.ldrFallback&&(s.dist=this._rt(e/2,o/2)),this.q.dof){const c=Math.max(2,Math.ceil(o/ne)),h=Math.round(e/c),m=Math.round(o/c);s.dofA=this._rt(h,m,{nearest:!0}),s.dofB=this._rt(h,m),s.dofC=this._rt(h,m),s.dofOut=this._rt(e,o),s.shut=this._rt(e,o)}s.bloom=[];let f=e/2,x=o/2;for(let c=0;c<this.q.bloomLevels&&(s.bloom.push(this._rt(f,x)),f/=2,x/=2,!(f<4||x<4));c++);s.bloomUp=s.bloom.map(c=>this._rt(c.width,c.height)),s.ldr=this._rt(e,o,{type:r.UnsignedByteType}),this.targets=s,this.renderer.setPixelRatio(1),this.renderer.setSize(e,o,!1)}setFx(n){this.fx=n,this._fxDefines(),this.w=0,this.setSize(this.cssW,this.cssH)}_fxDefines(){const n=!!(this.fx&&this.q.fx),i=this.mFog.defines;this.fx&&this.fx.setSeparatePass(n);const t=this.mDofMix;t&&(n?t.defines.FX=1:delete t.defines.FX,t.needsUpdate=!0),n?i.FX=1:delete i.FX,this.fx&&!this.ldrFallback?i.DISTORT=1:delete i.DISTORT,this.mFog.needsUpdate=!0}setSight(n){const i={protan:[.152286,1.052583,-.204868,.114503,.786281,.099216,-.003882,-.048116,1.051998],deutan:[.367322,.860646,-.227968,.280085,.672501,.047413,-.01182,.04294,.968881],tritan:[1.255528,-.076749,-.178779,-.078411,.930809,.147602,.004733,.691367,.3039]}[n],t=this.mFinal.uniforms;if(t.uSightOn.value=i?1:0,!i)return;const e=n==="tritan"?[1,0,.7,0,1,.7,0,0,0]:[0,0,0,.7,1,0,.7,0,1],o=[];for(let s=0;s<3;s++)for(let f=0;f<3;f++){let x=s===f?1:0;for(let c=0;c<3;c++)x+=e[s*3+c]*((c===f?1:0)-i[c*3+f]);o.push(x)}t.uSight.value.set(...o)}setQuality(n){this.qualityName=n,this.q={...E[n]},this._fxDefines(),this.mAO.defines.SAMPLE_COUNT=this.q.aoSamples,this.mAO.needsUpdate=!0;const i=this.q.scatter+this.q.scatterFx,t=this.mFog.uniforms;t.uLightPos.value=this._lightPos.subarray(0,Math.max(1,i)*4),t.uLightCol.value=this._lightCol.subarray(0,Math.max(1,i)*3),t.uLightClip.value=this._lightClip.subarray(0,Math.max(1,i)*4),this.mFog.defines.SCATTER=i,this.q.scatterNoise?this.mFog.defines.SCATTER_NOISE=1:delete this.mFog.defines.SCATTER_NOISE,this.mFog.needsUpdate=!0,this.mDofBlur.defines.TAPS=Math.max(1,this.q.dof),this.mDofBlur.defines.NEAR_TAPS=Math.max(1,this.q.dof>>1),this.mDofBlur.needsUpdate=!0,this.w=0,this.setSize(this.cssW,this.cssH)}clearLights(){this._srcN=0}addLight(n,i,t,e,o,s,f,x,c=!1,h=null){if(this._srcN>=A||!(f>.001)||!(x>.01))return;const m=this._src,a=this._srcClip,l=this._srcN++*8,u=l>>1;m[l]=n,m[l+1]=i,m[l+2]=t,m[l+3]=x,m[l+4]=e*f,m[l+5]=o*f,m[l+6]=s*f,m[l+7]=c?1:0,h?(a[u]=h[0],a[u+1]=h[1],a[u+2]=h[2],a[u+3]=h[3]):(a[u]=a[u+1]=a[u+2]=0,a[u+3]=1)}_selectLights(n){const i=this.q.scatter,t=this.q.scatterFx,e=this._src,o=this._srcN,s=this.params.scatter/(4*Math.PI),f=this.params.scatterRange;if(i+t===0||o===0||!(s>0)||!(f>0))return 0;const x=this._pick,c=this._score,h=this._lightPos,m=this._lightCol,a=this._lightClip,l=this._srcClip,u=this._v3,b=n.matrixWorld.elements[12],p=n.matrixWorld.elements[13],g=n.matrixWorld.elements[14],C=this._frustum.setFromProjectionMatrix(this._m4.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)).planes;let w=0,v=0;for(let T=0;T<o;T++){const y=T*8,S=e[y+3]*f;u.set(e[y],e[y+1],e[y+2]);let O=0;for(let R=0;R<6;R++){const F=-C[R].distanceToPoint(u);F>O&&(O=F)}if(O>=S)continue;const L=Math.hypot(e[y]-b,e[y+1]-p,e[y+2]-g);if(e[y+7]>.5){if(t===0)continue;const R=-(e[y+4]+e[y+5]+e[y+6])/(1+L*.15);let F=v;if(F<t)v++;else{if(R>=c[A-(t-1)])continue;F=t-1}for(;F>0&&c[A-(F-1)]>R;)c[A-F]=c[A-(F-1)],x[A-F]=x[A-(F-1)],F--;c[A-F]=R,x[A-F]=T}else{if(i===0)continue;const R=Math.min(1,Math.max(0,(O/S-.5)*2)),F=L+400*R*R*(3-2*R);let _=w;if(_<=i)w++;else{if(F>=c[i])continue;_=i}for(;_>0&&c[_-1]>F;)c[_]=c[_-1],x[_]=x[_-1],_--;c[_]=F,x[_]=T}}const U=w>i?c[i]:1/0,N=Math.min(w,i);let d=0;for(let T=0;T<N+v;T++){const y=T<N,S=(y?x[T]:x[A-(T-N)])*8,O=s*(y?Math.min(1,(U-c[T])/se):1);O>1e-5&&(h[d*4]=e[S],h[d*4+1]=e[S+1],h[d*4+2]=e[S+2],h[d*4+3]=e[S+3]*f,m[d*3]=e[S+4]*O,m[d*3+1]=e[S+5]*O,m[d*3+2]=e[S+6]*O,a[d*4]=l[S>>1],a[d*4+1]=l[(S>>1)+1],a[d*4+2]=l[(S>>1)+2],a[d*4+3]=l[(S>>1)+3],d++)}return d}_pass(n,i){this.tri.material=n,this.renderer.setRenderTarget(i),this.renderer.render(this.quadScene,this.quadCam)}render(n){const i=this.renderer,t=this.targets,e=this.params,o=this.camera;this.frame++,this.time+=n;const s=this.qualityName==="low"||!!(this.lean.game&&this.lean.game.isTouch);this.unseen.update(this.lean.game,o,s),this.lean.update(o,this.h,s),this.chars.update(o,e.glowDir,e.charKey,e.charRim,e.charWarm,e.charLow),this.lamps&&this.chars.fires(this.lamps,o),i.setRenderTarget(t.scene),i.clear(),i.render(this.scene,o);const f=t.scene.depthTexture,x=this._texel.set(1/this.w,1/this.h),c=o.projectionMatrixInverse;if(t.fx){const a=this.fx.renderPass(i,o,t.fx,t.dist||null,f,e),l=this.mFog.uniforms;l.tFx.value=t.fx.texture,l.tDist.value=t.dist?t.dist.texture:null,l.uDist.value=a?1:0}else if(t.dist){const a=this.mFog.uniforms;a.tDist.value=t.dist.texture,a.uDist.value=this.fx.renderDist(i,o,t.dist,f)?1:0}let h=null;if(this.q.ao){const a=this.mAO.uniforms;a.tDepth.value=f,a.uNear.value=o.near,a.uFar.value=o.far,a.uTexel.value.copy(x),a.uProj.value.copy(o.projectionMatrix),a.uInvProj.value.copy(c),a.uRadius.value=e.aoRadius,a.uIntensity.value=e.aoIntensity,a.uFrame.value=this.frame%8,this._pass(this.mAO,t.aoA);const l=this.mAOBlur.uniforms;l.tDepth.value=f,l.uNear.value=o.near,l.uFar.value=o.far,l.tAO.value=t.aoA.texture,l.uDir.value.set(2/this.w,0),this._pass(this.mAOBlur,t.aoB),l.tAO.value=t.aoB.texture,l.uDir.value.set(0,2/this.h),this._pass(this.mAOBlur,t.aoA),h=t.aoA.texture}this.contact.update(this.lean.game&&this.lean.game.characters,o,s?3:8),this.contact.blazes(this.lamps,this.lean.game);{const a=this.mFog.uniforms;a.tColor.value=t.scene.texture,a.tDepth.value=f,a.tAO.value=h||t.scene.texture,a.uAOStrength.value=h?e.aoStrength:0,a.uNear.value=o.near,a.uFar.value=o.far,a.uInvProj.value.copy(c),a.uCamWorld.value.copy(o.matrixWorld),a.uCamPos.value.setFromMatrixPosition(o.matrixWorld),a.uFogDensity.value=e.fogDensity,a.uFogHeightFalloff.value=e.fogHeightFalloff,a.uFogBase.value=e.fogBase,a.uFogMax.value=e.fogMax,a.uTime.value=this.time,a.uLightCount.value=this._selectLights(o),a.uScatterCore.value=e.scatterCore*e.scatterCore,a.uScatterHeight.value=e.scatterHeight,a.uScatterNoise.value=e.scatterNoise,a.uDrift.value.set(this.time*.019,this.time*.007,this.time*-.013,this.time*.031),this._pass(this.mFog,t.hdr)}let m=t.hdr.texture;if(t.dofA&&e.dof>.004){const a=this.mDofBlur.uniforms.uTexel.value.set(1/t.dofA.width,1/t.dofA.height),l=1/Math.max(e.dofRange,.01),u=1/Math.max(Math.min(e.dofRange,e.dofFocus*1.5),.05),b=this.mDofPre.uniforms,p=this.mDofMix.uniforms;for(let w=0;w<2;w++){const v=w?p:b;v.tDepth.value=f,v.uNear.value=o.near,v.uFar.value=o.far,v.uFocus.value=e.dofFocus,v.uInvFar.value=l,v.uInvNear.value=u}b.tColor.value=t.hdr.texture,b.uTexel.value.copy(a),this._pass(this.mDofPre,t.dofA);const g=this.mDofBlur.uniforms;g.tColor.value=t.dofA.texture,g.uRadius.value=e.dof*B*t.dofA.height,g.uFrame.value=this.frame%16,g.uNearOn.value=e.dofFocus>.3?1:0,this._pass(this.mDofBlur,t.dofB);const C=this.mDofTent.uniforms;C.tColor.value=t.dofB.texture,C.uTexel.value.copy(a),this._pass(this.mDofTent,t.dofC),p.tFx.value=t.fx?t.fx.texture:null,p.tColor.value=t.hdr.texture,p.tDof.value=t.dofC.texture,p.uRadiusPx.value=e.dof*B*this.h,this._pass(this.mDofMix,t.dofOut),m=t.dofOut.texture}if(t.shut){const a=this._vp||(this._vp=[new r.Matrix4,new r.Matrix4,new r.Matrix4]),[l,u,b]=a;l.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const p=o.matrixWorld.elements,g=this._lens||(this._lens=new Float64Array(6)),C=Math.max(1,n*60),w=Math.hypot(p[12]-g[0],p[13]-g[1],p[14]-g[2])>.42*C||p[8]*g[3]+p[9]*g[4]+p[10]*g[5]<Math.cos(Math.min(1.2,.17*C));if(g.set([p[12],p[13],p[14],p[8],p[9],p[10]]),this._vpOn&&e.shutter>0&&!w){u.copy(l).invert().premultiply(b);const v=u.elements;let U=0;for(const[d,T,y]of ue){const S=v[3]*d+v[7]*T+v[11]*y+v[15];U=Math.max(U,Math.abs((v[0]*d+v[4]*T+v[8]*y+v[12])/S-d)*this.w,Math.abs((v[1]*d+v[5]*T+v[9]*y+v[13])/S-T)*this.h)}const N=Math.min(1,e.shutter/120/Math.max(n,1/240));if(U*N>1.5&&U<.5*this.w){const d=this.mShut.uniforms;d.tFx.value=t.fx?t.fx.texture:null,d.uFxOn.value=t.fx?1:0,d.tColor.value=m,d.tDepth.value=f,d.uBack.value.copy(u),d.uFrame.value=this.frame%16,d.uOpen.value=N,d.uMost.value.set(.02*this.h/this.w*1.78,.035),this._pass(this.mShut,t.shut),m=t.shut.texture}}b.copy(l),this._vpOn=!0}{const a=this.mPre.uniforms;a.tColor.value=m,a.uTexel.value.copy(x),a.uThreshold.value=this.ldrFallback?.72:e.bloomThreshold,a.uKnee.value=this.ldrFallback?.2:e.bloomKnee,this._pass(this.mPre,t.bloom[0]);for(let u=1;u<t.bloom.length;u++){const b=this.mDown.uniforms;b.tColor.value=t.bloom[u-1].texture,b.uTexel.value.set(1/t.bloom[u-1].width,1/t.bloom[u-1].height),this._pass(this.mDown,t.bloom[u])}let l=t.bloom[t.bloom.length-1];for(let u=t.bloom.length-2;u>=0;u--){const b=this.mUp.uniforms;b.tColor.value=l.texture,b.tBase.value=t.bloom[u].texture,b.uTexel.value.set(1/l.width,1/l.height),b.uRadius.value=e.bloomRadius,this._pass(this.mUp,t.bloomUp[u]),l=t.bloomUp[u]}if(this.bloomTex=l.texture,e.rays>.01&&t.bloom.length>4){const u=this._v3.copy(e.raysDir).transformDirection(o.matrixWorldInverse);if(u.z<-.2){const b=o.projectionMatrix.elements,p=u.x/-u.z*b[0],g=u.y/-u.z*b[5],C=this.mRays.uniforms,w=Math.max(Math.abs(p),Math.abs(g)),v=e.rays*Math.min(1,Math.max(0,(1.7-w)/.8));if(v>.01){C.tColor.value=t.bloom[1].texture,C.uSun.value.set(p*.5+.5,g*.5+.5),C.uAspect.value=this.w/this.h,C.uGain.value=v*2;const U=i.autoClear;i.autoClear=!1,this._pass(this.mRays,l),i.autoClear=U}}}}{const a=this.mFinal.uniforms;if(a.tColor.value=m,a.tBloom.value=this.bloomTex,a.uTexel.value.copy(x),a.uExposure.value=e.exposure,a.uBloom.value=e.bloom/Math.max(1,t.bloom.length*.5),a.uAberration.value=(Math.max(0,e.aberration*(1-Math.min(1,Math.max(0,(840-this.h)/390))))+e.impact*.01)*(1-e.plain),a.uImpact.value=e.impact,a.uVignette.value=e.vignette,a.uMid.value=e.mid,a.uGrain.value=e.grain,a.uTime.value=this.time,a.uSaturation.value=e.saturation,a.uContrast.value=e.contrast,a.uDesaturate.value=e.desaturate,a.uFlash.value=e.flash,a.uFade.value=e.fade,a.uRedVignette.value=e.redVignette,a.uLetterbox.value=e.letterbox,a.uHush.value=e.hush,a.uShear.value.set(e.shear,this.w/this.h),this.q.fxaa){this._pass(this.mFinal,t.ldr);const l=this.mFXAA.uniforms;l.tColor.value=t.ldr.texture,l.uTexel.value.copy(x),l.uSharpen.value=e.sharpen,this._pass(this.mFXAA,null)}else this._pass(this.mFinal,null)}}}export{xe as PostFX,E as QUALITY,me as applyMobilePresets};
