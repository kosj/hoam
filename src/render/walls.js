import*as n from"three";function f(r,o={}){const t=!!o.low;r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWalW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWalW = (modelMatrix * vec4(position, 1.0)).xyz;`);let e=a.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWalW;
      float wlH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      float wlN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(wlH(i), wlH(i + vec2(1.0, 0.0)), f.x), mix(wlH(i + vec2(0.0, 1.0)), wlH(i + vec2(1.0, 1.0)), f.x), f.y); }
      vec2 wlA, wlB, wlX, wlY; float wlM;
      vec4 wlTex(sampler2D t, vec2 uv) { return mix(textureGrad(t, uv + wlA, wlX, wlY), textureGrad(t, uv + wlB, wlX, wlY), wlM); }`);if(!t){const l=(c,v)=>{e=e.replace(`#include <${c}>`,n.ShaderChunk[v||c].replace(/texture2D\(\s*(\w+)\s*,\s*(v\w+Uv)\s*\)/g,"wlTex($1, $2)"))};e=e.replace("#include <map_fragment>",`
        #ifdef USE_MAP
        {
          vec2 wp = vec2(vWalW.x + vWalW.z, vWalW.y);
          float k = wlN(wp * vec2(0.62, 0.80) + 7.3) * 7.0, i = floor(k);
          wlX = dFdx(vMapUv); wlY = dFdy(vMapUv);
          wlA = fract(sin(vec2(3.0, 7.0) * i) * 43.7); wlB = fract(sin(vec2(3.0, 7.0) * (i + 1.0)) * 43.7);
          vec3 ca = textureGrad(map, vMapUv + wlA, wlX, wlY).rgb, cb = textureGrad(map, vMapUv + wlB, wlX, wlY).rgb;
          float t = k - i; wlM = smoothstep(-0.10, 0.10, (t - 0.5) * 0.9 + dot(cb - ca, vec3(0.9)) * (1.0 - abs(2.0 * t - 1.0)));
        }
        #endif
        #include <map_fragment>`),l("map_fragment"),l("normal_fragment_maps"),l("roughnessmap_fragment"),l("metalnessmap_fragment"),l("aomap_fragment")}e=e.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 q = vec2(vWalW.x + vWalW.z, vWalW.y);
        float a = wlN(q * vec2(0.23, 0.42) + 3.1), b = wlN(q * vec2(0.9, 1.3) + 17.0), run = wlN(vec2(q.x * 2.7, q.y * 0.22) + 41.0);
        vec3 tint = mix(vec3(0.74, 0.80, 0.90), vec3(1.16, 1.05, 0.90), smoothstep(0.25, 0.75, a));
        diffuseColor.rgb *= tint * (0.84 + 0.34 * b);
        diffuseColor.rgb *= 1.0 - 0.40 * smoothstep(0.52, 0.80, run);                                   // damp from the coping
        float lichen = smoothstep(0.62, 0.80, wlN(q * 1.9 + 60.0) * 0.6 + b * 0.4) * smoothstep(0.35, 0.7, a);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.33, 0.24) * (0.6 + dot(diffuseColor.rgb, vec3(1.2))), lichen * 0.45);
      }`),a.fragmentShader=e},r.customProgramCacheKey=()=>"wall1"+(t?"l":"h")}export{f as wallMaterial};
