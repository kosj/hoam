import*as n from"three";import{SNOW as s}from"./ground.js";import{land as v,snowLight as u}from"./scans.js";const a=(e,o,r)=>{const t=new n.DataTexture(new Uint8Array([e,o,r,255]),1,1);return t.needsUpdate=!0,t},c={value:a(84,84,86)},i={value:a(128,128,128)};let l=!1;function k(){if(l)return;l=!0;const e=new n.TextureLoader,o=r=>t=>{t.wrapS=t.wrapT=n.RepeatWrapping,t.anisotropy=8,t.colorSpace=n.NoColorSpace,r.value=t};e.load("./assets/textures/cliff_c.webp",o(c)),e.load("./assets/textures/cliff_n.webp",o(i))}function m(e){k(),e.uniforms.uRkC=c,e.uniforms.uRkN=i}const x=`
uniform sampler2D uRkC, uRkN; vec3 rkC, rkN; float rkH, rkF;
float rkh(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float rkn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(rkh(i), rkh(i + vec2(1.0, 0.0)), f.x), mix(rkh(i + vec2(0.0, 1.0)), rkh(i + vec2(1.0, 1.0)), f.x), f.y); }
// one side: u, v along the world axes T and B; the second copy is turned by 0.65 rad
void rkSide(vec2 u, vec3 T, vec3 B, float w) {
  if (w < 0.02) return;
  const mat2 R = mat2(0.796, 0.605, -0.605, 0.796); vec2 v = R * u * 0.31 + 0.37;
  vec3 a = texture2D(uRkN, u).rgb, b = texture2D(uRkN, v).rgb;
  vec2 na = a.xy * 2.0 - 1.0, nb = (b.xy * 2.0 - 1.0) * R; vec2 n = na * 0.85 + nb * 0.95;       // vector times matrix turns it back
  if (rkF > 0.0) { vec3 q = texture2D(uRkN, u * 3.7 + 0.21).rgb; n += (q.xy * 2.0 - 1.0) * 0.7 * rkF; a.b = mix(a.b, q.b, 0.4 * rkF); }                // its grain, near by
  vec3 c = texture2D(uRkC, u).rgb; rkC += w * c * c * (0.30 + 1.75 * texture2D(uRkC, v).g); rkH += w * (a.b * 0.42 + b.b * 0.58); rkN += w * (T * n.x + B * n.y);
}
void rock(vec3 P, vec3 N, float sc) {
  vec3 w = abs(N); w *= w; w *= w; w /= w.x + w.y + w.z; vec3 Q = P / sc;
  rkC = vec3(0.0); rkN = vec3(0.0); rkH = 0.0;
  rkSide(Q.zy, vec3(0.0, 0.0, 1.0), vec3(0.0, 1.0, 0.0), w.x); rkSide(Q.xy + 0.41, vec3(1.0, 0.0, 0.0), vec3(0.0, 1.0, 0.0), w.z); rkSide(Q.xz + 0.73, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), w.y);
  rkN = normalize(N + rkN);
}
`,f=e=>`vec3(${e.map(o=>o.toFixed(3)).join(", ")})`;function d(e,o={}){return o.low||(e.map=e.normalMap=e.roughnessMap=e.metalnessMap=e.aoMap=null,e.metalness=0,e.roughness=1,e.color.set(16777215),e.onBeforeCompile=r=>{m(r),v(r,"uGrC","uGrN","uGrm"),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRkP; varying vec3 vRkN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRkP = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vRkN = normalize(mat3(modelMatrix) * objectNormal);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRkP; varying vec3 vRkN; float rkSnow, rkRo; uniform sampler2D uGrC, uGrN, uGrm;
`+x).replace("#include <color_fragment>",`
        { vec3 N = normalize(vRkN); float d = length(vViewPosition); rkF = 1.0 - smoothstep(4.0, 11.0, d); rock(vRkP, N, 1.9);
          float big = rkn(vRkP.xz * 0.21 + vRkP.y * 0.13), sm = rkn(vRkP.xz * 5.3 + vRkP.y * 3.1), fine = mix(0.5, rkn(vRkP.xz * 31.0 + vRkP.yx * 17.0), 1.0 - smoothstep(6.0, 15.0, d));
          vec3 c = rkC * mix(vec3(1.02, 0.99, 0.95), vec3(0.88, 0.94, 1.03), big) * 3.4 * vColor.rgb * mix(0.42, 1.08, smoothstep(0.18, 0.62, rkH)) * (0.9 + 0.2 * fine);
          vec3 aN = abs(cross(dFdx(vRkP), dFdy(vRkP))); vec2 q = aN.y > max(aN.x, aN.z) ? vRkP.xz : aN.x > aN.z ? vRkP.zy : vRkP.xy; vec3 T = aN.x > aN.z && aN.x > aN.y ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0), B = aN.y > max(aN.x, aN.z) ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);      // (which way a face looks is asked of the triangle, not of the pixel: so no mip breaks inside it)
          vec3 gc = texture2D(uGrC, q / 0.9).rgb, gn = texture2D(uGrN, q / 0.9).rgb, g1 = texture2D(uGrm, q / 2.3 + 0.21).rgb, g2 = texture2D(uGrm, q.yx / 0.61).rgb; gc *= gc; float nr = 1.0 - smoothstep(10.0, 26.0, d);
          c *= mix(vec3(1.0), gc / 0.25, 0.60) * mix(0.72, 1.16, g1.g); rkN = normalize(rkN + ((0.5 - gn.x) * T + (0.5 - gn.y) * B) * 1.5 * nr);      // the minerals of the stone, its grain under the light
          float lk = g1.r * 0.42 + g2.r * 0.38 + big * 0.12 + 0.10 * N.y, l1 = smoothstep(0.545, 0.575, lk), l2 = smoothstep(0.565, 0.585, g2.g * 0.55 + g1.b * 0.45) * (1.0 - l1), foot = smoothstep(0.55, 0.0, vColor.g) * 0.5;
          c = mix(c, vec3(0.235, 0.255, 0.215) * (0.55 + 0.9 * gn.b), l1 * 0.62); c = mix(c, c * 0.42, l2 * 0.70); c = mix(c, vec3(0.050, 0.060, 0.028) * (0.6 + gn.b), smoothstep(0.50, 0.70, g2.b * 0.5 + g1.r * 0.5) * foot);      // pale crusts, black ones, moss where it stays damp
          rkRo = mix(0.80, 0.97, max(l1, g2.g)) - 0.16 * smoothstep(0.30, 0.10, gc.g);
          // powder on whatever faces up: the ledges of the relief first, then the hollows behind them
          { float up = rkN.y * 0.62 + N.y * 0.34 + (g1.r - 0.5) * 0.34 + (g2.r - 0.5) * 0.16 + (0.5 - rkH) * 0.20; rkSnow = smoothstep(0.690, 0.735 + 0.002 * d, up) * smoothstep(0.35, 0.8, vColor.g); c *= 1.0 - 0.42 * smoothstep(0.58, 0.690, up) * (1.0 - rkSnow); }      // (wet and dark along the edge of the snow)
          diffuseColor.rgb = mix(c, ${f(s)} * (0.70 + 0.25 * fine), rkSnow); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(rkRo, 0.92, rkSnow);").replace("#include <normal_fragment_maps>","normal = normalize(mix(normal, normalize((viewMatrix * vec4(rkN, 0.0)).xyz), 1.0 - 0.6 * rkSnow)); slA = rkSnow;"),u(r)},e.customProgramCacheKey=()=>"boulder",e.needsUpdate=!0),e}export{x as ROCK_GLSL,d as rockMaterial,m as rockUniforms};
