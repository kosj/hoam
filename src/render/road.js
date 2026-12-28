import{GROUND as p,GROUND_FINE as r,GROUND_GLSL as n}from"./ground.js";import{land as a,snowLight as c}from"./scans.js";const m=`
      {
        vec2 p = vPavW.xz; vec4 gm = gMap(p); float up = smoothstep(0.55, 0.85, vPavUp), dist = length(vViewPosition), fine = 1.0 - smoothstep(7.0, 19.0, dist), px = fwidth(p.x) + fwidth(p.y);
        float grain = mix(0.5, pvN(p * 23.0) * 0.6 + pvN(p * 71.0) * 0.4, fine), scan = smoothstep(0.20, 0.44, dot(sampledDiffuseColor.rgb, vec3(0.333))), big = pvN(p * 0.55 + 12.0);
        vec3 c = min(sampledDiffuseColor.rgb, vec3(0.205, 0.182, 0.160)); c = c * (1.45 + 0.80 * big) * mix(vec3(1.06, 1.0, 0.90), vec3(0.92, 0.98, 1.04), pvN(p * 0.8 + 7.0)) * clamp(vColor.g * 1.5, 0.0, 1.0);
        pvGrad = vec2(0.0);
        if (fine > 0.0) for (int k = 0; k < 2; k++) {      // stones trodden into it
          vec2 g = p * (k == 0 ? 6.3 : 15.0) + float(k) * 3.7, id = floor(g), q = fract(g) - 0.5; float r = pvH(id + 2.3), much = k == 0 ? 0.26 : 0.40; if (r > much) continue;
          q -= (vec2(pvH(id + 7.7), pvH(id + 4.1)) - 0.5) * 0.45; float a = r * 40.0; q = vec2(q.x * cos(a) - q.y * sin(a), (q.x * sin(a) + q.y * cos(a)) * 1.45); float R = 0.14 + 0.16 * pvH(id + 11.3), d = length(q) / R, on = 1.0 - smoothstep(0.86, 1.0, d);
          c = mix(c * (1.0 - 0.45 * smoothstep(1.35, 0.95, d) * fine), vec3(0.235, 0.230, 0.220) * (0.65 + 0.7 * pvH(id + 19.0)) * (0.8 + 0.4 * grain), on * fine); vec2 n = q / max(length(q), 0.001) * smoothstep(0.35, 1.0, d) * on; pvGrad += vec2(n.x * cos(a) + n.y * sin(a), -n.x * sin(a) + n.y * cos(a)) * 0.55 * fine; }
        pvWet = up * smoothstep(0.25, 0.9, gm.g + (pvN(p * 1.9 + 4.0) - 0.5) * 0.6); c *= 1.0 - 0.22 * pvWet;
        c = mix(c, vec3(0.032, 0.028, 0.026) + 0.13 * step(0.80, pvN(p * 31.0)), smoothstep(0.15, 0.85, gm.a * up + (grain - 0.5) * 0.5) * 0.85);
        float pool = gm.b + (pvN(p * 1.7 + 21.0) - 0.5) * 0.20 + (pvN(p * 5.1) - 0.5) * 0.17 + (pvN(p * 14.3 + 4.0) - 0.5) * 0.06 + (0.5 - scan) * 0.02; pvIce = up * smoothstep(0.500, 0.515 + px * 0.05, pool);
        if (pvIce > 0.0) { c = gIce(p, c, pool, grain, px); pvGrad *= 1.0 - 0.95 * pvIce; }
        // ---- the snow on it has a body (ground.js); its rim melts into the mud, darkens it and leaves it soft and shining
        float lod = max(log2(px * ${(512/4.3).toFixed(1)}), 0.0), more = (scan - 0.42) * 0.12, k0 = gm.r + gFray0(p) + more, ks = k0, worn = smoothstep(0.20, 0.85, gm.g) * up; vec3 Ve = normalize(cameraPosition - vPavW); vec4 s2 = texture2D(uGrm, p.yx / 1.15);
        vec2 ps = gMeet(p, ks, Ve.xz / max(Ve.y, 0.17), lod, px, up * (1.0 - smoothstep(12.0, 16.0, dist)), more); float trod = pvWet, melt = smoothstep(0.13, 0.015, 0.5 - k0) * up; c *= 1.0 - 0.24 * melt; pvWet = max(pvWet, melt * 0.7);
        c *= 1.0 - up * gShade(p, k0, lod, more, dist);
        float crumb = texture2D(uGrm, ps.yx / 0.33).r - 0.5; pvSnow = up * smoothstep(0.0, 0.030 + px * 0.05, ks - 0.496 + crumb * 0.10 * fine * smoothstep(0.075, 0.015, ks - 0.5)); float much = clamp((ks - 0.5) * 5.0, 0.0, 1.0);
        c = mix(c, SNOW * 0.72, up * smoothstep(-0.13, 0.0, k0 - 0.5) * smoothstep(0.42, 0.68, s2.r + (scan - 0.4) * 0.3 - crumb * 0.4 * fine) * (1.0 - 0.7 * pvIce) * (1.0 - 0.8 * trod) * 0.50);      // powder in the lee of the clods
        if (pvSnow > 0.0) {
          vec3 cr = gCrust(ps, dist), sn = gSnow(ps, cr, much, worn) * mix(vec3(0.58, 0.60, 0.62), vec3(1.0), smoothstep(0.0, 0.070, ks - 0.5 + crumb * 0.06)) * (0.94 + 0.24 * crumb); vec2 g = snGr + cr.xy * (0.25 + 0.75 * much) * mix(1.0, 0.45, worn);
          if (fine > 0.0) { vec3 pr = gPrint(ps, 0.16 + 0.62 * smoothstep(0.10, 0.5, gm.g)); pr *= fine * smoothstep(0.05, 0.4, much + 0.25); sn *= 1.0 - 0.24 * pr.x; g += pr.yz * 0.55; }
          c = mix(c, sn, pvSnow); pvGrad = mix(pvGrad, -g, pvSnow);
        }
        diffuseColor.rgb = c;
      }`,i=`
      {
        vec2 p = vPavW.xz; vec4 gm = gMap(p); float up = smoothstep(0.55, 0.85, vPavUp), m = pvN(p * 5.3), scan = smoothstep(0.20, 0.44, dot(sampledDiffuseColor.rgb, vec3(0.333)));
        vec3 c = min(sampledDiffuseColor.rgb, vec3(0.205, 0.182, 0.160)) * 1.8 * clamp(vColor.g * 1.5, 0.0, 1.0); pvWet = up * smoothstep(0.25, 0.9, gm.g); c *= 1.0 - 0.22 * pvWet; c = mix(c, vec3(0.036, 0.032, 0.029), gm.a * up * 0.8); pvIce = 0.0;
        float k0 = gm.r + (pvN(p * 1.6) - 0.5) * 0.22 + (m - 0.5) * 0.12 + (scan - 0.42) * 0.2; pvSnow = up * smoothstep(0.50, 0.55, k0);
        diffuseColor.rgb = mix(c, SNOW * (0.86 + 0.2 * m), max(pvSnow * 0.97, smoothstep(0.32, 0.5, k0) * up * 0.2));
      }`;function l(t,{low:o}={}){return t.onBeforeCompile=e=>{Object.assign(e.uniforms,p),o||a(e,"uGrm","uSnN"),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPavW; varying float vPavUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPavW = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vPavUp = normalize(mat3(modelMatrix) * objectNormal).y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vPavUp; vec2 pvGrad;
`+(o?"":`#define STEPS 5
`)+n+(o?"":r)).replace("#include <color_fragment>",`#include <color_fragment>
`+(o?i:m)).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(mix(roughnessFactor, `+(o?"0.62":"0.46")+", pvWet * 0.7), 0.13, pvIce), 0.90, pvSnow);"),o||(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(mix(normal, nonPerturbedNormal, max(pvIce * 0.94, pvSnow * 0.85)) + (viewMatrix * vec4(pvGrad.x, 0.0, pvGrad.y, 0.0)).xyz);
slGrain(vPavW.xz, normal, pvSnow, length(vViewPosition));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        { float sp = max(reflectedLight.directSpecular.r, max(reflectedLight.directSpecular.g, reflectedLight.directSpecular.b)); reflectedLight.directSpecular *= mix(0.6, 0.66, pvIce) / (1.0 + mix(2.0, 1.8, pvIce) * sp); }`)),o||c(e)},t.customProgramCacheKey=()=>"road"+(o?"l":"h"),t.needsUpdate=!0,t}export{l as roadMaterial};
