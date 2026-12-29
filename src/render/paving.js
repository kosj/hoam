import*as p from"three";import{GROUND as m,GROUND_GLSL as l,GROUND_FINE as d,GROUND_LOW as f}from"./ground.js";import{land as g,snowLight as h}from"./scans.js";const u={value:1},x=`
flat varying vec4 vSlab; varying vec3 vPavN; vec2 pvGrad; vec3 pvG3 = vec3(0.0); float pvJ = 0.0, pvEa = 0.0, pvR = 0.7; uniform sampler2D uGrC, uGrN;
`,i=16.6,n={value:null};function w(){if(n.value)return;const e=n.value=new p.DataTexture(new Uint8Array(4),1,1);e.needsUpdate=!0,new p.TextureLoader().load("./assets/textures/ring.webp",r=>{r.flipY=!1,r.anisotropy=8,r.colorSpace=p.NoColorSpace,n.value=r})}const c=e=>`vec2 rq = p - vec2(${e.inlay[0].toFixed(2)}, ${e.inlay[2].toFixed(2)}); float rr = length(rq); pvBr = 0.0; pvGlow = vec3(0.0); vec2 rX = dFdx(p) / ${i.toFixed(1)}, rY = dFdy(p) / ${i.toFixed(1)}; vec3 ik = vec3(0.0); bool inR = rr < 8.28 && abs(vPavW.y - ${e.inlay[1].toFixed(2)}) < 0.10;`,b=e=>e.inlay?`
          ${c(e)}
          if (inR && up > 0.0) {
            vec2 ru = rq / ${i.toFixed(1)} + 0.5; ik = textureGrad(uRing, ru, rX, rY).rgb * up; float wear = smoothstep(0.62, 0.80, pvN(p * 1.3 + 50.0) * 0.6 + pvN(p * 4.7) * 0.4), band = smoothstep(4.98, 5.04, rr) * (1.0 - smoothstep(7.40, 7.46, rr));
            c *= 1.0 + 0.35 * band; c = mix(c, c * vec3(0.30, 0.32, 0.36), ik.g * (0.95 - 0.25 * wear)); c = mix(c, vec3(0.021, 0.023, 0.027) * (0.6 + 0.8 * grain), ik.r * (1.0 - 0.45 * wear)); pvBr = ik.b;
            c = mix(c, mix(vec3(0.42, 0.25, 0.09), vec3(0.055, 0.105, 0.085), smoothstep(0.50, 0.72, pvN(p * 9.0) * 0.6 + grain * 0.4) * 0.8), pvBr);
            if (fine > 0.0) { const float e = 0.012; vec2 g1 = vec2(textureGrad(uRing, ru + vec2(e / ${i.toFixed(1)}, 0.0), rX, rY).g, textureGrad(uRing, ru + vec2(0.0, e / ${i.toFixed(1)}), rX, rY).g) - ik.g; pvGrad -= g1 * 0.42 * fine; }
          }`:"",v=(e,r)=>e.inlay?`
          if (uEmber.y > 0.0 && up > 0.0 && rr < 17.0) {
            float fr = (rr - uEmber.x) / 0.9, wave = exp(-fr * fr) * uEmber.w, puls = 0.62 + 0.38 * sin(uEmber.z * 2.3 + pvN(p * 1.1) * 12.0), line = 0.0;
            if (inR) { vec3 k = textureGrad(uRing, rq / ${i.toFixed(1)} + 0.5, rX * 1.5 + vec2(0.0011, 0.0), rY * 1.5 + vec2(0.0, 0.0011)).rgb; line = smoothstep(0.35, 1.0, 4.0 * k.g * (1.0 - k.g)) * smoothstep(4.9, 5.1, rr) * (1.0 - smoothstep(7.35, 7.5, rr)) + 1.5 * k.b; }
            float on = 1.0 - smoothstep(-0.6, 0.4, fr); pvGlow = vec3(2.3, 0.46, 0.045) * (line * (on * uEmber.y * puls * (0.45 + 0.9 * pvN(p * 2.7 + uEmber.z * 0.15)) + wave * 1.6)${r?" + smoothstep(0.005, 0.012, -h0) * (1.0 - smoothstep(11.0, 17.0, rr)) * (1.0 - pvIce) * fine * (wave * 1.2 + 0.30 * on * uEmber.y * smoothstep(0.66, 0.86, pvN(p * 0.8 + 70.0)) * puls)":""});
          }`:"",y=`uniform sampler2D uRing; uniform vec4 uEmber; float pvBr = 0.0; vec3 pvGlow = vec3(0.0);
`,N=e=>e?`
          { vec2 dc = p - vec2(${e[0].toFixed(2)}, ${e[1].toFixed(2)}); float dr = length(dc), in1 = up * (1.0 - smoothstep(${(e[2]*.7).toFixed(2)}, ${e[2].toFixed(2)}, dr));
            if (in1 > 0.0) {
              float st = smoothstep(0.60, 0.72, pvN(p * 0.83 + 40.0) * 0.7 + pvN(p * 2.9 + 9.0) * 0.3) * (0.55 + 0.45 * grain); c *= mix(vec3(1.0), vec3(0.52, 0.33, 0.29), st * in1 * 0.8);
              for (int k = 0; k < 2; k++) { vec2 g0 = p * (k == 0 ? 0.62 : 0.41) + float(k) * 7.3, id = floor(g0), q = fract(g0) - 0.5; float r1 = pvH(id + 3.1), r2 = pvH(id + 17.7), an = r1 * 6.283; vec2 ax = vec2(cos(an), sin(an)); q -= (vec2(r2, pvH(id + 5.5)) - 0.5) * 0.35;
                float al = dot(q, ax), ac = dot(q, vec2(-ax.y, ax.x)) + al * al * (r2 - 0.5) * 0.9, L = 0.16 + 0.24 * r2, w = 0.0095 * (1.0 - smoothstep(L * 0.35, L, abs(al))) * (0.5 + 1.0 * pvN(vec2(al * 38.0, r1 * 90.0))), aa = fwidth(ac) * 0.9, on = step(0.52, r1) * in1 * step(abs(al), L);
                float cut = on * (1.0 - smoothstep(w, w + aa + 0.003, abs(ac))) * min(1.0, w / (aa + 1e-5)); c = mix(c, c * 0.34, cut * (0.45 + 0.5 * pvN(vec2(al * 16.0, r2 * 70.0)))); float lip = on * (1.0 - smoothstep(0.0, w + aa + 0.004, abs(ac - w * 1.7))) * min(1.0, w / (aa + 1e-5)); c += lip * 0.16; }
            }
          }`:"",k=e=>`
        {
          vec3 pv = vPavW, Nw = normalize(vPavN), aN = abs(Nw), Tx = vec3(1.0, 0.0, 0.0), Ty = vec3(0.0, 0.0, 1.0); vec2 p = pv.xz, u2 = p, hs = vSlab.zw, q = p - vSlab.xy; vec4 gm = gMap(p);
          float isJ = step(hs.x, -0.5), up = max(smoothstep(0.75, 0.95, Nw.y), isJ * step(0.15, Nw.y)), dist = length(vViewPosition), fine = 1.0 - smoothstep(7.0, 19.0, dist), on = step(0.05, hs.x), rd = step(hs.y, -0.05), px = 0.5 * (fwidth(p.x) + fwidth(p.y));
          if (isJ < 0.5 && aN.y < 0.6) { if (aN.x > aN.z) { u2 = pv.zy; Tx = vec3(0.0, 0.0, 1.0); } else u2 = pv.xy; Ty = vec3(0.0, 1.0, 0.0); }
          float id = pvH(vSlab.xy * 7.13 + 1.7), id2 = pvH(vSlab.yx * 3.17 + 8.3), id3 = pvH(vSlab.xy * 2.31 + 4.4), worn = smoothstep(0.20, 0.85, gm.g) * up;
          // ---- the stone: three minerals and the mason's hammer, turned another way on every flag
          float an = id * 6.2832 * on, cs = cos(an), sn_ = sin(an); mat2 Rt = mat2(cs, sn_, -sn_, cs); vec2 su = Rt * u2 / 0.80 + vec2(id2, id3) * on;      // (all of this is one number to a flag, so the card's own mip is right up to the edge)
          float nr = 1.0 - smoothstep(9.0, 13.0, dist); gNr = 1.0 - smoothstep(11.0, 17.0, dist); vec3 gc = vec3(0.50, 0.49, 0.465), gn = vec3(0.5), st = texture2D(uGrm, u2 / 3.7 + 0.21).rgb, s2 = st.brg;
          if (nr > 0.0) { gc = mix(gc, texture2D(uGrC, su).rgb, mix(0.35, 0.52, smoothstep(2.0, 9.0, dist)) * nr); gn = mix(gn, texture2D(uGrN, su).rgb, nr); }      // (further off its grains are smaller than a pixel: one grey)
          if (gNr > 0.0) s2 = mix(s2, texture2D(uGrm, u2.yx / 1.15 + vec2(id, id3) * on).rgb, gNr);
          float grain = mix(0.5, clamp(0.5 + (gn.b - 0.5) * 1.6, 0.0, 1.0), 0.35 + 0.65 * fine), polish = clamp(worn * 0.75 + (id3 - 0.5) * 0.5 + (st.g - 0.5) * 0.5, 0.0, 1.0);
          pvGrad = ((0.5 - gn.xy) * 2.0) * Rt * mix(1.05, 0.38, polish); vec3 c = gc * gc; float dry = dot(c, vec3(0.333));
          { float pat = smoothstep(0.30, 0.66, st.g * 0.6 + s2.r * 0.4) * (1.0 - 0.6 * polish); c = mix(c, vec3(0.235, 0.228, 0.212) * (0.72 + 0.56 * grain), pat * 0.62); }      // a skin of dirt and lichen dulls the grain where nobody walks
          c = mix(vec3(dry), c, 0.8) * diffuseColor.rgb * mix(vec3(0.94, 0.99, 1.03), vec3(1.07, 1.0, 0.90), mix(0.5, id2, on) * 0.7 + st.r * 0.3) * ${(e.gain*.76).toFixed(3)} * mix(1.0, 0.86 + 0.26 * id3 * id3, on);
          c *= mix(0.68, 1.12, smoothstep(0.24, 0.72, st.g * 0.65 + s2.g * 0.35)) * mix(1.0, 0.86 + 0.28 * s2.r, 0.8); c = mix(c, c * vec3(1.10, 0.96, 0.78), smoothstep(0.56, 0.78, s2.g) * 0.45);      // years of rain, tide marks, here and there a breath of rust
          c *= mix(0.82, 1.02, smoothstep(0.18, 0.55, gn.b)); pvR = mix(0.86, 0.58, polish) + (0.5 - s2.g) * 0.20 + (0.5 - gc.g) * mix(0.42, 0.10, smoothstep(2.0, 9.0, dist));      // close to the eye the minerals differ in how they shine, not in how dark they are
          if (up < 0.5) { float st0 = floor(pv.y / 0.15 + 0.1), sb = floor((pv.x + pvH(vec2(st0, 5.0))) / 1.15), fl = step(abs(pv.x), 5.3) * step(0.5, Nw.z), run = texture2D(uGrm, vec2(pv.x + pv.z, pv.y * 0.8) / 2.3 + fl * vec2(pvH(vec2(st0, sb)), pvH(vec2(sb, st0)))).b; c *= mix(1.04, 0.88, smoothstep(0.46, 0.72, run)) * (1.0 + 0.55 * fl); c = mix(c, SNOW * 0.62, fl * 0.60 * gStep(pv) * smoothstep(0.55, 0.0, fract(pv.y / 0.15 + 0.02) + (s2.r - 0.5) * 0.9 - 0.25 * smoothstep(1.2, 3.6, abs(pv.x)))); pvR += 0.05; }      // what the rain has washed down its face; on the stairs it starts anew on every step and every stone, and powder clings to the foot of each
          if (up < 0.5 && pv.z < -84.0 && pv.z > -128.0 && abs(pv.y - 2.2) < 0.06 && Nw.y < 0.9) { vec3 ea = texture2D(uGrm, (p + pv.y * vec2(2.6, -1.9)) / 0.83).rgb; c = vec3(0.270, 0.243, 0.213) * (0.60 + 0.8 * ea.g) * mix(0.42, 1.0, smoothstep(0.38, 0.52, ea.r)); pvEa = 1.0; }      // (the flank of a stepping stone is not seen: earth lies against it and takes the light as the ground does)
          // ---- how it lies, and where the frost has cracked it
          float crack = 0.0, h0 = 0.0, jf = isJ, more = 0.0, tread = 0.0; vec2 lie = (vec2(id, id2) - 0.5) * 0.085 * on + ((vec2(s2.g, s2.r) - 0.5) * 0.34 + (vec2(st.r, st.b) - 0.5) * 0.10) * (1.0 - 0.45 * polish) * gNr;      // no mason made it flat: under a low moon it is all shallow bowls and ridges

          if (on > 0.0 && id2 > 0.80) {
            float ca = id3 * 6.283, wv = (s2.r - 0.5) * 0.36 + (texture2D(uGrm, p / 0.37).r - 0.5) * 0.05; vec2 ax = vec2(cos(ca), sin(ca)); float f = dot(q, ax) + wv; crack = 1.0 - smoothstep(0.0015, 0.0045 + px * 0.8, abs(f)); lie += ax * sign(f) * 0.022;
            crack *= min(1.0, 0.007 / (px + 1e-4)) * smoothstep(0.30, 0.55, st.r + s2.g * 0.3);
          }
          // ---- its edge: rounded by feet, chipped, never straight; the joint beside it is full of grit, and fuller here than there
          vec2 dd = hs - abs(q); float e = min(dd.x, dd.y);
          if (rd > 0.5) {      // a stepping stone of the path: earth has crept over its rim, and over most of them a tongue of snow from one side
            float rr = length(q / hs) + (s2.r - 0.5) * 0.40, a0 = id * 6.2832; more = 0.55 * smoothstep(0.20, 0.85, dot(q / hs, vec2(cos(a0), sin(a0))) + (s2.r - 0.5) * 1.1 + (st.r - 0.5) * 0.9) * step(0.25, id3);
            c *= 0.78 + 0.44 * id3; float ea = smoothstep(0.74, 0.86, rr + (texture2D(uGrm, p / 0.83).r - 0.5) * 0.9 + (st.g - 0.5) * 0.45); c = mix(c, vec3(0.255, 0.229, 0.200) * (0.60 + 0.8 * s2.g), ea * 0.94); more -= 0.16 * ea * step(more, 0.10); gm.r += more;
          } else if (on > 0.0 && up > 0.5 && e < 0.115) {
            float nw = 0.0, chip = 0.0; if (gNr > 0.0) { nw = (texture2D(uGrm, p / 0.62 + id).r - 0.5) * gNr; chip = smoothstep(0.62, 0.80, texture2D(uGrm, p / 1.45 + vec2(id2, 0.0)).g) * gNr; }
            float cor = length(max(0.055 - dd, 0.0)) - 0.055, fill = 0.0025 + max(nw * 0.036, 0.0) + chip * 0.019 * step(0.45, id3) + max(cor + 0.012, 0.0) * 1.3, e1 = e - fill, w = max(0.0035, px);
            jf = 1.0 - smoothstep(-w, w, e1); float ar = 1.0 - clamp(e1 / (0.016 + 0.020 * id2), 0.0, 1.0); ar *= ar * fine; vec2 n2 = dd.x < dd.y ? vec2(sign(q.x), 0.0) : vec2(0.0, sign(q.y));
            pvGrad -= n2 * ar * 0.62; c *= 1.0 - 0.22 * ar * ar; pvR += 0.12 * ar; h0 = -0.011 * max(jf, ar * ar);
          } else if (isJ > 0.5) h0 = -0.012;
          if (on > 0.0 && up > 0.5 && hs.y < 0.24 && hs.x > 0.42 && rd < 0.5) { more = 0.36 * gStep(pv + vec3(0.0, 0.01, 0.0)) * smoothstep(0.22, 0.0, q.y + hs.y + (st.r - 0.5) * 0.08) * (1.0 - 0.70 * worn); gm.r += more; tread = 1.0; }      // on a step it lies in the corner the broom does not reach
          pvGrad += lie; c *= 1.0 - 0.60 * crack;
          c = mix(c, vec3(0.050, 0.058, 0.030) * (0.7 + 0.6 * grain), smoothstep(0.55, 0.76, st.g * 0.55 + s2.r * 0.45) * smoothstep(0.55, 0.25, gn.b) * 0.55 * (1.0 - worn));      // moss in what stays damp${b(e)}${N(e.duel)}
          // ---- wet where men walk, black where the fires stand
          pvWet = up * smoothstep(0.25, 0.9, gm.g + (st.r - 0.5) * 0.9 + (s2.g - 0.5) * 0.3);
          { float s = gm.a * up, fl = step(0.80, s2.r + (gc.g - 0.5) * 0.4); c = mix(c, mix(vec3(0.030, 0.027, 0.025), vec3(0.20, 0.19, 0.18), fl * 0.7), smoothstep(0.15, 0.85, s + (grain - 0.5) * 0.5) * 0.88); }
          // ---- the snow on it: how deep, where the eye meets it, and what its rim does to the stone beside it
          float lod = max(log2(px * ${(1024/4.3).toFixed(1)}), 0.0), fld = pv.y < 0.5 ? smoothstep(9.0, 5.0, abs(p.x)) * smoothstep(-5.0, -2.0, p.y) * smoothstep(24.0, 20.0, p.y) : 0.0, k0 = gm.r + gFrayF(p, gm.r) * (1.0 - 0.65 * tread - 0.35 * fld) - 0.018 * fld, ks = k0;      // fld: the middle of the yard, where the fighting is: fewer scraps
          vec3 Ve = normalize(cameraPosition - pv);
          if (jf > 0.0) { vec4 jc = vec4(c * 0.84, 0.0); if (gNr > 0.0) { vec4 j1 = gJoint(p, k0, worn, dist); j1.rgb = mix(min(j1.rgb, c * 0.86), j1.rgb, j1.a); jc = vec4(mix(j1.rgb, jc.rgb, smoothstep(5.0, 17.0, dist)), j1.a); } c = mix(c * mix(0.35, 1.0, up), jc.rgb, jf * up); pvGrad = mix(pvGrad, (vec2(s2.r, gn.b) - 0.5) * 0.35 * fine, jf); pvR = mix(pvR, 0.93, jf); pvWet *= 1.0 - 0.75 * jf; }      // far off it is thinner than a pixel and takes on what lies round it
          vec2 ps = gMeet(p, ks, Ve.xz / max(Ve.y, 0.32), lod, px, up * (1.0 - tread) * (1.0 - smoothstep(12.0, 16.0, dist)), more);
          float trod = pvWet, melt = smoothstep(0.125, 0.02, 0.5 - k0) * (1.0 - pvWet) * up; pvWet = max(pvWet, melt * 0.60); c *= 1.0 - (0.44 - 0.18 * polish) * pvWet; pvR = mix(pvR, 0.36 + 0.20 * (1.0 - polish) * s2.g, pvWet * 0.85 * (1.0 - jf)); pvGrad *= 1.0 - 0.45 * pvWet;      // the melt draws into the stone round it
          c *= 1.0 - up * gShade(p, k0, lod, more, dist);      // the shade under its rim
          // ---- ice: it fills the joints and the sunken corners first; white and full of air at the rim, dark in the middle
          float pool = gm.b + (s2.r - 0.5) * 0.20 + (st.g - 0.5) * 0.10 - h0 * 3.5; pvIce = up * smoothstep(0.500, 0.512 + px * 0.05, pool);
          if (pvIce > 0.0) { c = gIce(p, c, pool, grain, px); pvGrad *= 1.0 - 0.97 * pvIce; pvR = mix(pvR, 0.13, pvIce); }
          float crumb = 0.0; if (k0 > 0.38 && gNr > 0.0) crumb = (texture2D(uGrm, ps.yx / 0.33).r - 0.5) * gNr; pvSnow = up * smoothstep(0.0, 0.030 + px * 0.05, ks - 0.496 + crumb * 0.10 * fine * smoothstep(0.075, 0.015, ks - 0.5)); float much = clamp((ks - 0.5) * 5.0, 0.0, 1.0);
          float rime = up * smoothstep(-0.10, 0.0, k0 - 0.5) * smoothstep(0.62, 0.22, gn.b + (s2.r - 0.5) * 0.8 + crumb * 0.5 * fine) * (1.0 - pvIce * 0.7) * (1.0 - trod) * (1.0 - 0.7 * jf) * 0.50; c = mix(c, SNOW * 0.72, rime);      // blown powder stays in the hammer marks, not on the grain between them
          if (pvSnow > 0.0) {
            vec3 cr = gCrust(ps, dist), sn = gSnow(ps, cr, much, worn) * mix(vec3(0.60, 0.62, 0.65), vec3(1.0), smoothstep(0.0, 0.070, ks - 0.5 + crumb * 0.06)) * (0.94 + 0.24 * crumb) * (1.0 - 0.27 * (1.0 - smoothstep(10.0, 15.0, dist)) * (1.0 - 0.45 * much)); vec2 g = snGr + cr.xy * (0.25 + 0.75 * much) * mix(1.0, 0.45, worn);
            if (fine > 0.0) { vec3 pr = gPrint(ps, 0.16 + 0.62 * smoothstep(0.10, 0.5, gm.g)); pr *= fine * smoothstep(0.05, 0.4, much + 0.25); sn *= 1.0 - 0.24 * pr.x; g += pr.yz * 0.55; }
            c = mix(c, sn, pvSnow); pvGrad = mix(pvGrad, g, pvSnow); pvR = mix(pvR, 0.86, pvSnow);
          }
          diffuseColor.rgb = c; pvG3 = Tx * pvGrad.x + Ty * pvGrad.y; pvJ = isJ * up;${v(e,!0)}
        }`,G=e=>`
        {
          vec2 p = vPavW.xz; vec4 gm = gMap(p); float up = smoothstep(0.75, 0.95, vPavUp), n = pvN(p * 1.6), m = pvN(p * 5.3), k0 = gCov1(p, gm.r, n, m); pvGrad = vec2(0.0);
          pvJ = smoothstep(0.12, 0.26, vPavUp) * (1.0 - smoothstep(0.86, 0.94, vPavUp)); up = max(up, pvJ * smoothstep(7.0, 17.0, length(vViewPosition)));      // a joint far off is thinner than a pixel: it takes the colour of what lies round it, or it would draw a dotted line
          vec3 c = diffuseColor.rgb; c = mix(vec3(dot(c, vec3(0.333))), c, 0.35) * mix(vec3(0.96, 1.0, 1.0), vec3(1.10, 1.0, 0.85), n) * ${e.gain.toFixed(2)};
          ${e.inlay?c(e)+`
          if (inR && up > 0.0) { ik = textureGrad(uRing, rq / ${i.toFixed(1)} + 0.5, rX, rY).rgb * up; c = mix(c, c * vec3(0.32, 0.34, 0.38), ik.g); c = mix(c, vec3(0.022, 0.024, 0.028), ik.r); c = mix(c, vec3(0.30, 0.18, 0.07), ik.b); }`:""}
          pvWet = up * smoothstep(0.25, 0.9, gm.g); c *= 1.0 - 0.36 * pvWet; c = mix(c, vec3(0.034, 0.031, 0.029), gm.a * up * 0.8);
          pvIce = up * smoothstep(0.50, 0.53, gm.b + (n - 0.5) * 0.16 + (m - 0.5) * 0.07); c = mix(c, c * vec3(0.30, 0.36, 0.40) + 0.10 * m, pvIce);
          pvSnow = up * smoothstep(0.50, 0.55, k0); diffuseColor.rgb = mix(c, SNOW * (0.86 + 0.2 * m), max(pvSnow * 0.97, smoothstep(0.34, 0.5, k0) * up * 0.24));
          if (pvJ > 0.0) diffuseColor.rgb = mix(diffuseColor.rgb, gJoint1(c * min(0.62 / max(vColor.g, 0.05), 5.0), k0, m), pvJ * (1.0 - up));${v(e,!1)}
        }`;function R(e,r={}){const t=Object.assign({gain:1.75,steps:5},r);return t.low||(e.map=e.normalMap=e.roughnessMap=e.metalnessMap=e.aoMap=null,e.metalness=0,e.roughness=1,e.color.set(16777215)),e.onBeforeCompile=o=>{if(Object.assign(o.uniforms,m),t.inlay&&(w(),o.uniforms.uRing=n),t.low||g(o,"uGrC","uGrN","uSnN","uGrm"),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPavW; varying float vPavUp;`+(t.low?"":" attribute vec4 aSlab; flat varying vec4 vSlab; varying vec3 vPavN;")).replace("#include <begin_vertex>",`#include <begin_vertex>
vPavW = (modelMatrix * vec4(position, 1.0)).xyz;`+(t.low?"":" vSlab = aSlab;")).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vec3 pvNw = normalize(mat3(modelMatrix) * objectNormal); vPavUp = pvNw.y;`+(t.low?"":" vPavN = pvNw;")),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vPavUp;
`+(t.low?"":`#define STEPS ${t.steps}
`)+l+(t.low?"":d)+(t.inlay?y:"")+(t.low?`vec2 pvGrad; float pvJ = 0.0;
`+f:x)).replace("#include <color_fragment>",`#include <color_fragment>
`+(t.low?G(t):k(t))).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.low?"roughnessFactor = mix(mix(mix(roughnessFactor, "+(t.inlay?"mix(0.50, 0.34, smoothstep(0.8, 1.0, pvWet) * step(0.001, uThaw.w))":"0.50")+", pvWet * 0.8), 0.13, pvIce), 0.92, pvSnow);":"roughnessFactor = clamp(pvR, 0.10, 1.0);"+(t.inlay?" roughnessFactor = mix(roughnessFactor, min(roughnessFactor, 0.30), smoothstep(0.8, 1.0, pvWet) * step(0.001, uThaw.w) * (1.0 - pvSnow));":""))).replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>"+(t.inlay?`
metalnessFactor = max(metalnessFactor, pvBr * 0.65 * (1.0 - pvSnow));`:"")).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>"+(t.inlay?`
totalEmissiveRadiance += pvGlow;`:"")).replace("#include <normal_fragment_maps>",t.low?`#include <normal_fragment_maps>
if (pvJ > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz, 0.85 * pvJ));`:`#include <normal_fragment_maps>
        if (pvJ > 0.0 || pvEa > 0.0) normal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);      // the flank of a joint is not seen: it is full
        normal = normalize(normal - (viewMatrix * vec4(pvG3, 0.0)).xyz); slGrain(vPavW.xz, normal, pvSnow, length(vViewPosition));`),t.low||h(o),o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        { float sp = max(reflectedLight.directSpecular.r, max(reflectedLight.directSpecular.g, reflectedLight.directSpecular.b)); reflectedLight.directSpecular *= mix(0.55, 0.70, pvIce) / (1.0 + mix(2.2, 1.6, pvIce) * sp); }`),!t.low&&t.windows){const a=t.windows;o.uniforms.uWin=u,o.fragmentShader=`uniform float uWin;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        if (vPavUp > 0.7 && vPavW.z < ${a.zMax.toFixed(2)} && vPavW.z > ${a.z.toFixed(2)}) {
          vec3 Vw = normalize(cameraPosition - vPavW), Nw = normalize(mix(inverseTransformDirection(normal, viewMatrix), vec3(0.0, 1.0, 0.0), 0.55 + 0.3 * pvIce)), Rw = reflect(-Vw, Nw);
          if (Rw.z < -0.02) {
            float t = (${a.z.toFixed(2)} - vPavW.z) / Rw.z; vec2 h = vPavW.xy + Rw.xy * t; float rg = mix(0.34, 0.24, pvIce); vec2 b = vec2(0.10 + t * rg * 0.16, 0.25 + t * rg * 0.55);
            float my = smoothstep(${a.y[0].toFixed(2)} - b.y, ${a.y[0].toFixed(2)} + b.y, h.y) * (1.0 - smoothstep(${a.y[1].toFixed(2)} - b.y, ${a.y[1].toFixed(2)} + b.y, h.y)), mx = 0.0;
            ${a.x.map(s=>`mx += smoothstep(${s[0].toFixed(2)} - b.x, ${s[0].toFixed(2)} + b.x, h.x) * (1.0 - smoothstep(${s[1].toFixed(2)} - b.x, ${s[1].toFixed(2)} + b.x, h.x));`).join("")}
            float fr = 0.04 + 0.96 * pow(1.0 - saturate(dot(Vw, Nw)), 5.0);
            outgoingLight += vec3(1.0, 0.66, 0.30) * 1.5 * uWin * mx * my * fr * (0.20 + 0.30 * pvIce + 0.30 * pvWet * (1.0 - pvIce)) * (0.45 + 0.85 * pvN(vPavW.xz * 1.3) * pvN(vPavW.xz * 4.7 + 3.0) * 2.0) * (1.0 - pvSnow);
          }
        }
        #include <opaque_fragment>`)}},e.customProgramCacheKey=()=>"paving"+(t.low?"l":"h"+t.steps)+(t.inlay?"r":""),e.needsUpdate=!0,e}export{R as pavingMaterial,u as windowLight};
