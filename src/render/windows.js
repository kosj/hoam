import"three";const o=`
uniform float uPapT; varying vec3 vPapW;
float ppEll(vec2 p, vec2 r) { float k = length(p / r); return (k - 1.0) * min(r.x, r.y); }
float ppBox(vec2 p, vec2 b, float r) { vec2 d = abs(p) - b + r; return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r; }
float ppTrap(vec2 p, float h, float lo, float hi) { float t = clamp(p.y / h, 0.0, 1.0), w = mix(lo, hi, t); return max(max(-p.y, p.y - h), (abs(p.x) - w) * 0.93); }
float ppSeg(vec2 p, vec2 a, vec2 b, float r) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)) - r; }
float ppLit(float d, float soft) { return smoothstep(-soft, soft, d); }
`;function d(e,{time:a,low:c=!1}){return e.userData.paper||(e.userData.paper=!0,e.onBeforeCompile=p=>{p.uniforms.uPapT=a,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPapW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPapW = (modelMatrix * vec4(position, 1.0)).xyz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
`+o).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      {
        float T = uPapT, bay = floor((vPapW.x + 2.375) / 4.75); vec2 p = vec2(vPapW.x - bay * 4.75, vPapW.y - 4.81);      // from the middle of the bay, up from the sill
        // candles: where they stand differs from bay to bay
        float f1 = 1.0 + 0.05 * sin(T * 7.1 + bay * 2.0) + 0.045 * sin(T * 12.7 + bay * 5.0) + 0.05 * sin(T * 2.3 + bay), f2 = 1.0 + 0.06 * sin(T * 8.9 + 1.0 + bay * 3.0) + 0.04 * sin(T * 3.1);
        vec2 c1 = vec2(-1.15 + 0.35 * bay, 0.95), c2 = vec2(1.25 + 0.25 * bay, 1.15);
        float lit = 0.10 + 0.78 * f1 * exp(-dot((p - c1) * vec2(0.85, 0.72), (p - c1) * vec2(0.85, 0.72))) + 0.68 * f2 * exp(-dot((p - c2) * vec2(0.9, 0.75), (p - c2) * vec2(0.9, 0.75))) + 0.10 * exp(-p.y * 0.5);
        float sh = 1.0; p /= 1.42;                                          // (the candles stand on the floor: the shadows are larger than the people)
        ${c?"":`
        if (bay < -0.5) {                                                   // the secretary at his desk, nodding over the brush
          float nod = 0.03 * sin(T * 0.9) + 0.02 * sin(T * 0.37 + 1.0); vec2 q = p - vec2(0.42, -0.45);
          float d = ppTrap(q, 1.02, 0.52, 0.24); vec2 h = q - vec2(-0.05 + nod, 1.2 - nod * 0.4); d = min(d, ppEll(h, vec2(0.125, 0.16)));
          d = min(d, ppEll(h - vec2(-0.01, 0.13), vec2(0.36, 0.028))); d = min(d, ppBox(h - vec2(-0.005, 0.26), vec2(0.105, 0.13), 0.02));
          d = min(d, ppSeg(q, vec2(-0.2, 0.78), vec2(-0.62, 0.62 + nod), 0.065)); d = min(d, ppBox(q - vec2(-0.95, 0.44), vec2(0.42, 0.035), 0.01)); d = min(d, ppSeg(q, vec2(-0.63, 0.62 + nod), vec2(-0.70, 0.5), 0.014));
          sh = ppLit(d, 0.05);
        } else if (bay > 0.5) {                                             // the officer: up and down, with a look out of the window at either end
          float w = T * 0.21, s = sin(w), x = 1.15 * clamp(s * 1.45, -1.0, 1.0), go = cos(w) * step(abs(s * 1.45), 1.0), st = sin(T * 3.4) * abs(sign(go)); vec2 q = p - vec2(x, -0.55 + 0.015 * abs(st));
          float d = ppTrap(q - vec2(0.0, 0.55), 0.95, 0.33, 0.27), m = q.x * sign(go + 0.001); vec2 h = q - vec2(0.02 * sign(go), 1.7);
          d = min(d, ppEll(h, vec2(0.115, 0.15))); d = min(d, ppEll(h - vec2(0.0, 0.1), vec2(0.27, 0.035))); d = min(d, ppEll(h - vec2(0.0, 0.16), vec2(0.13, 0.12))); d = min(d, ppSeg(h, vec2(0.0, 0.26), vec2(-0.12 * sign(go), 0.36), 0.02));
          d = min(d, ppSeg(q, vec2(-0.24, 1.38), vec2(-0.33, 0.95), 0.07)); d = min(d, ppSeg(q, vec2(0.24, 1.38), vec2(0.34, 1.02), 0.07)); d = min(d, ppSeg(q, vec2(0.36, 0.2), vec2(0.42, 2.35), 0.017)); d = min(d, ppEll(q - vec2(0.426, 2.46), vec2(0.045, 0.16)));
          d = min(d, ppSeg(q, vec2(-0.12, 0.6), vec2(-0.14 + 0.12 * st, 0.0), 0.1)); d = min(d, ppSeg(q, vec2(0.12, 0.6), vec2(0.14 - 0.12 * st, 0.0), 0.1));
          sh = ppLit(d, 0.075 + 0.03 * s);
        } else {                                                            // the empty seat, its folding screen behind
          vec2 q = p - vec2(0.0, -0.1); float d = ppBox(q - vec2(0.0, 0.62), vec2(0.42, 0.62), 0.06); d = min(d, ppEll(q - vec2(0.0, 1.27), vec2(0.36, 0.13))); d = min(d, ppBox(q - vec2(0.0, 0.42), vec2(0.62, 0.05), 0.03)); d = min(d, ppBox(vec2(abs(q.x) - 0.58, q.y - 0.26), vec2(0.04, 0.26), 0.02));
          sh = ppLit(d, 0.06); float e = ppBox(q - vec2(0.0, 0.8), vec2(1.55, 1.0), 0.02), fold = 0.5 + 0.5 * cos(q.x * 8.1); sh *= mix(0.70 + 0.12 * fold, 1.0, ppLit(e, 0.09));
        }`}
        totalEmissiveRadiance *= lit * mix(0.05, 1.0, sh); diffuseColor.rgb *= mix(0.22, 0.6, sh);
      }`)},e.customProgramCacheKey=()=>"paper"+(c?"l":"h"),e.needsUpdate=!0),e}export{d as paperMaterial};
