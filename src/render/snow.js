import{GROUND as D,GROUND_FINE as M,GROUND_GLSL as L,SNOW as F}from"./ground.js";import{ROCK_GLSL as G,rockUniforms as H}from"./rock.js";import{land as C,snowLight as k}from"./scans.js";const P=`
#ifndef vSnowW
varying vec3 vSnowW;
#endif
float snH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float snN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(snH(i), snH(i + vec2(1.0, 0.0)), f.x), mix(snH(i + vec2(0.0, 1.0)), snH(i + vec2(1.0, 1.0)), f.x), f.y); }
`,R=`
vec4 rfRow(vec3 P, float d) {
  float east = 0.0, zc, t, r, sp = 0.31, L = 3.35; vec2 dir;
  if (P.y > 2.6 && P.y < 5.3 && P.z > -4.3 && P.z < 21.8 && P.x > -15.1 && P.x < 16.6 && abs(P.x) > 9.7) {
    east = step(0.0, P.x); zc = east > 0.5 ? 10.25 : P.z > 8.4 ? 15.6 : 1.8; t = east > 0.5 ? 1.0 - abs(P.x - 13.15) / 3.35 : (-10.4 - P.x) / 4.6; r = P.z - zc; dir = vec2(east > 0.5 ? sign(P.x - 13.15) * 0.57 : 0.32, 0.0);
  } else if (P.y > 7.7 && P.y < 15.3 && P.z < -9.9 && P.z > -60.4 && abs(P.x) < 8.4) {
    float hall = step(P.z, -40.0), rz = hall > 0.5 ? -52.8 : -12.5; L = hall > 0.5 ? 7.5 : 2.6; if (abs(P.z - rz) > L) return vec4(0.0); zc = 40.0 + hall; t = 1.0 - abs(P.z - rz) / L; r = P.x; sp = hall > 0.5 ? 0.33 : 0.31; dir = vec2(0.0, sign(P.z - rz) * (hall > 0.5 ? 0.7 : 0.5));
  } else return vec4(0.0);
  r /= sp; float id = floor(r + 0.5), q = abs(r - id) * sp / 0.070;
  if (q > 1.15 || t > 0.955) return vec4(0.0, 1.0, dir);
  vec2 k = vec2(id, zc + (dir.x + dir.y < 0.0 ? 0.0 : 31.0)); float h1 = snH(k + 3.1), h2 = snH(k + 17.7), h3 = snH(k + 41.3), broad = snN(vec2(id * 0.23, zc * 1.7)), top = 0.955 - 0.10 * h1 * h1;
  float len = smoothstep(0.46, 0.80, broad) * (0.16 + 0.62 * h2) * step(0.15, h3) * (L > 5.0 ? 0.62 : 1.0) + 0.05 * step(0.6, h2), m = min(top - t, t - top + len);                                         // from the ridge down
  float warm = east * max(exp(-pow((P.z - 4.9) / 1.25, 2.0)), exp(-pow((P.z - 15.4) / 1.0, 2.0))), mid = 0.42 + 0.30 * (h2 - 0.5), half_ = warm * (0.07 + 0.27 * h1) * step(0.22, h3);   // over the two rooms
  m = max(m, half_ - 0.02 - abs(t - mid)); if (m < -0.04) return vec4(0.0, 1.0, dir);
  float n = snN(P.xz * (dir.x != 0.0 ? vec2(9.0, 21.0) : vec2(21.0, 9.0))) - 0.5, g = (snN(vec2(P.x * 31.0, P.z * 47.0)) - 0.5) * (1.0 - smoothstep(9.0, 20.0, d)), a = m * L + n * 0.22 + g * 0.16;      // metres inside its end; the end is thin, wet and full of holes
  float wide = clamp(0.46 + a * 0.85, 0.0, 1.02), aa = 0.22 + 0.022 * d, jo = abs(fract(t * L * 3.2 + h1) - 0.5); return vec4(smoothstep(-0.04, 0.42, a) * smoothstep(wide + aa * 0.5, wide - aa * 0.5, q + n * 0.45 + g * 0.35) * (1.0 - 0.75 * smoothstep(0.40, 0.49, jo + n * 0.10) * smoothstep(0.75, 0.25, a)), 1.0, dir);      // (a tile is a foot long, and at its joint some snow stays)
}
`,E=`
float hlH(vec2 p) { vec2 w = vec2(dot(p, vec2(0.93, 0.36)), dot(p, vec2(-0.36, 0.93))); w.x += snN(p * 0.31) * 2.6; w.y += snN(p * 0.37 + 9.0) * 1.6;
  float a = 1.0 - abs(snN(w * vec2(0.95, 0.40)) * 2.0 - 1.0), b = 1.0 - abs(snN(w * vec2(2.6, 0.9) + 5.0) * 2.0 - 1.0); return a * a * 0.62 + b * b * 0.26 + snN(p * 0.33 + 3.0) * 0.8; }
`,U=`
        { vec2 p = vSnowW.xz; float far = smoothstep(70.0, 34.0, snD), e = 0.16, h = hlH(p), hx = hlH(p + vec2(e, 0.0)) - h, hz = hlH(p + vec2(0.0, e)) - h; snGrad = vec2(hx, hz) / e * 0.42 * far;
          vec3 N0 = normalize(vSnowN); float steep = 1.0 - clamp(N0.y, 0.0, 1.0), n = snN(p * 1.7 + 4.0), m = snN(p * 6.1), f = mix(clamp(0.5 + (texture2D(uGrm, p.yx / 1.7).r - 0.5) * 2.2, 0.0, 1.0), snN(p * 24.0), snFine);      // (from afar the tile gives the crumbs of the edge: its mips do not crawl)
          float bare = steep * 2.1 + (h - 0.86) * 0.95 + (n - 0.5) * 0.60 + (m - 0.5) * 0.42 + (f - 0.5) * 0.30; snBare = smoothstep(0.655, 0.715, bare) * smoothstep(62.0, 40.0, snD);
          vec3 earth = mix(vec3(0.060, 0.054, 0.048), vec3(0.150, 0.140, 0.128), smoothstep(0.35, 0.75, m * 0.5 + f * 0.5)) * (0.7 + 0.6 * n); earth = mix(earth, vec3(0.135, 0.100, 0.055), smoothstep(0.55, 0.75, snN(p * vec2(9.0, 31.0))) * 0.5);
          snGrad *= mix(1.0, 0.32, smoothstep(0.02, 0.17, steep)); vec3 cr = gCrust(p, snD), snowC = gSnow(p, cr, 1.0, 0.0) * (0.40 + 0.72 * vColor.g) * (0.86 + 0.20 * clamp(h, 0.0, 1.4)) * (1.0 - 0.18 * smoothstep(0.45, 0.62, bare)); snGrad += cr.xy * far * smoothstep(0.45, 0.8, N0.y);
          // Where it stands steep the snow slid off and the hill's own rock shows (rock.js): beds and broken blocks, white on every ledge, brown earth washed into the hollows.
          float cl = smoothstep(0.20, 0.34, steep + (n - 0.5) * 0.10) * smoothstep(62.0, 40.0, snD); snRock = 0.0;
          if (cl > 0.0) {
            rkF = snFine; rock(vSnowW, N0, 2.4); float side = snN(vec2(vSnowW.x + vSnowW.z, vSnowW.y) * 0.9), s2 = snN(vec2(vSnowW.x - vSnowW.z, vSnowW.y) * 4.7 + 3.0);
            float lie = rkN.y * 0.95 + (0.5 - rkH) * 0.35 + (side - 0.5) * 0.36 + (s2 - 0.5) * 0.24 + (f - 0.5) * 0.10, on = smoothstep(0.60, 0.72, lie + (1.0 - cl) * 0.8);
            vec3 stone = rkC * 1.25 * mix(vec3(1.05, 0.98, 0.90), vec3(0.88, 0.94, 1.02), side) * mix(0.30, 1.10, smoothstep(0.20, 0.62, rkH));
            stone = mix(stone, vec3(0.085, 0.066, 0.048) * (0.55 + 0.9 * f), smoothstep(0.50, 0.30, rkH + (side - 0.5) * 0.5) * 0.75);
            snRock = smoothstep(0.02, 0.5, cl); earth = mix(earth, stone, snRock); snBare = mix(snBare, 1.0 - on, snRock); snGrad *= 1.0 - snRock;
          }
          diffuseColor.rgb = mix(snowC, earth, snBare); snGrad += (vec2(m, n) - 0.5) * 1.1 * snBare * (1.0 - snRock); }`,B="",I=`
        #ifdef USE_COLOR
          float snRim = clamp((vColor.g / 0.84 - 0.5) * 2.0, 0.0, 1.0);            // 0 at the rim, 1 where the sheet is whole
          float snH0 = vSnowW.z > -5.5 ? 2.7 : vSnowW.z < -95.0 ? 8.4 : 5.0; snRoof = smoothstep(0.985, 0.955, vSnowN.y) * smoothstep(snH0, snH0 + 0.3, vSnowW.y);      // (nothing below that is a roof: the inner yard and the hermitage lie higher than the sheds of the outer one)
          float cap = step(6.2, vSnowW.y) * step(vSnowW.y, 6.8) * step(-5.5, vSnowW.z) * max(step(14.6, abs(vSnowW.x)), step(abs(vSnowW.z - 24.0), 0.6)); snRoof *= 1.0 - cap;      // the caps of the low battlements are round, but no roof either
          vec2 snA = mix(vec2(1.25, 0.72), vec2(0.62, 0.20), snRoof), snQ = snP * mix(1.0, 0.55, snRoof); const float e = 0.012;
          #define snFr(q) ((texture2D(uGrm, (q) / 3.3).r - 0.5) * snA.x + (texture2D(uGrm, (q).yx / 0.93 + 0.37).r - 0.5) * snA.y)
          float stp = (1.0 - snRoof) * smoothstep(0.84, 0.64, vSnowN.y); vec2 snV = vSnowW.xy; if (stp > 0.0) { vec3 aN = abs(cross(dFdx(vSnowW), dFdy(vSnowW))); snV = vec2(aN.x > aN.z ? vSnowW.z : vSnowW.x, vSnowW.y * 1.15) * 0.8 + 0.31; }
          float snF = snFr(snQ); if (stp > 0.0) snF = mix(snF, snFr(snV) * 0.7, stp);
          float str = step(abs(vSnowW.x), 5.05) * max(step(-11.2, vSnowW.z) * step(vSnowW.z, -5.9) * step(vSnowW.y, 2.6), step(-46.2, vSnowW.z) * step(vSnowW.z, -43.5) * step(vSnowW.y, 3.8)); snF *= 1.0 - 0.45 * str; float stE = str > 0.0 ? 0.76 * gStep(vSnowW) - 0.58 : 0.0;      // on the stairs it lies in the angle of the steps: here a wedge, there a remnant, on the next one nothing
          float led = cap * smoothstep(8.0, 20.0, snD); snF *= 1.0 - led; led *= smoothstep(0.03, -0.05, (cameraPosition.y - vSnowW.y) / snD);      // far off they have no fray, and what is seen of a cap from below is one bright pixel here and none there, a row of white dashes: that sliver takes the tone of the stone under it
          float rb = vColor.r / max(vColor.b, 0.02), loaf = step(vSnowW.z, -86.0) * smoothstep(1.02, 1.07, rb), solid = loaf * smoothstep(1.20, 1.28, rb); snRoof *= 1.0 - loaf;      // the loaf of snow on a field wall (wallSnow): it is thick to within a finger's breadth of the stones' edge and rounds off there. Torn like the sheet on the ground it stood as a board with saw teeth over the wall
          float E = snRim - 0.46 + stE - snF - 0.7 * smoothstep(1.9, 1.1, abs(vSnowW.x) + snF) * step(56.0, vSnowW.z) * step(vSnowW.z, 70.0), W = mix(0.30, 0.20, snRoof), x; if (loaf > 0.0) { float t = clamp((vColor.g / 0.84 - 0.72) / 0.28, 0.0, 1.0); E = mix(E, mix(t - 0.13 - snF * 0.20, 0.9, solid), loaf); W = mix(W, 0.42, loaf); snF *= 1.0 - 0.75 * loaf; }
          if (abs(vSnowW.x - 6.2) < 2.3 && abs(vSnowW.z - 8.2) < 3.4 && vSnowW.y > 2.1) { vec3 fn = cross(dFdx(vSnowW), dFdy(vSnowW)); E -= 0.20 + 0.40 * smoothstep(0.80, 0.62, abs(fn.y) / max(length(fn), 1e-9)) * smoothstep(0.95, 0.65, snRim); } x = clamp(E / W, 0.0, 1.0);      // the well roof: from board to board it breaks off, it does not hang down there in rags
          snIce = smoothstep(1.24, 1.32, vColor.b / max(vColor.r, 0.02)); if (E < 0.0 && snIce < 0.5) discard; vec4 rf = rfRow(vSnowW, snD); if (rf.x > 0.02 && snIce < 0.5) discard; rf.y *= snRoof;      // (the icicles are painted bluer than any snow)
          float cov = 0.0; if (snRoof < 0.5 && vSnowN.y > 0.90) cov = smoothstep(0.42, 0.54, gMap(vSnowW.xz).r + gFray0(vSnowW.xz) + (vSnowW.z > -11.2 && vSnowW.z < -5.9 ? 0.16 : 0.0));      // where the floor beside it is white as well it has no rim
          float k = 2.0 * (1.0 - x) / W * mix(0.050, 0.040, snRoof) * step(x, 0.999) * mix(smoothstep(40.0, 14.0, snD), smoothstep(90.0, 45.0, snD), snRoof); k *= 1.0 - max(0.90 * cov, rf.y); x = mix(x, 1.0, max(cov, rf.y)); snLipD = vec2(dFdx(snRim), dFdy(snRim)) * k;
          if (k > 0.0 && stp < 1.0) snGrad -= vec2(snFr(snQ + vec2(e, 0.0)) - snF, snFr(snQ + vec2(0.0, e)) - snF) / e * k * mix(1.0, 0.55, snRoof) * (1.0 - stp); snGrad /= 1.0 + 0.6 * length(snGrad);
          vec3 cr = gCrust(snP, snD); float much = max(max(smoothstep(0.0, 0.7, E), cov * 0.8), rf.y), side = smoothstep(0.75, 0.45, vSnowN.y); diffuseColor.rgb = gSnow(snP, mix(cr, vec3(0.0, 0.0, 0.5), side), much, 0.0) * mix(0.42 + 0.58 * smoothstep(0.0, 0.62, vColor.g / 0.84), 1.0, max(cov * 0.85, rf.y * smoothstep(0.30, 0.42, vColor.g))) * mix(0.88, 1.0, x) * (1.0 - 0.72 * led);      // its shade is baked in
          snGrad += cr.xy * (0.25 + 0.75 * much) * (1.0 - 0.6 * side) * mix(1.0, 0.45, snRoof);
          if (snIce > 0.5) { snGrad = vec2(0.0); snLipD = vec2(0.0); float r = snN(vec2(vSnowW.y * 46.0, (vSnowW.x + vSnowW.z) * 3.0)); diffuseColor.rgb = mix(vec3(0.16, 0.20, 0.225), vec3(0.46, 0.51, 0.54), smoothstep(0.55, 0.9, snN(vec2(vSnowW.y * 17.0, (vSnowW.x + vSnowW.z) * 40.0)))); snGrad = vec2(r - 0.5) * 0.7; }      // clear, ringed, with a milky vein here and there
        #endif`,A=`
        #ifdef USE_COLOR
          float snRim = clamp((vColor.g / 0.84 - 0.5) * 2.0, 0.0, 1.0);
          float snH0 = vSnowW.z > -5.5 ? 2.7 : vSnowW.z < -95.0 ? 8.4 : 5.0; snRoof = smoothstep(0.985, 0.955, vSnowN.y) * smoothstep(snH0, snH0 + 0.3, vSnowW.y);
          vec2 snQ = snP * mix(1.0, 0.62, snRoof); float snB = snN(snQ * 1.5) * 0.52 + snN(snQ * 4.7) * mix(0.30, 0.20, snRoof) + snN(snQ * 15.0) * mix(0.10, 0.03, snRoof) + 0.04, snE = snRim - snB * mix(1.05, 0.70, snRoof) + mix(0.10, 0.12, snRoof);
          vec4 rf = rfRow(vSnowW, snD); if (rf.x > 0.02 || snE < mix(0.0, (snN(snP * 47.0) * 0.6 + snH(floor(snP * 170.0)) * 0.4) * 0.13, snFine)) discard; snE += rf.y * snRoof;
          diffuseColor.rgb = SNOW * (diffuseColor.rgb / max(vColor.rgb, vec3(0.05))).g * 1.48 * (0.55 + 0.45 * smoothstep(0.0, 0.55, vColor.g / 0.84)) * mix(mix(0.84, 0.62, snRoof), 1.0, smoothstep(0.0, mix(0.30, 0.16, snRoof), snE));
        #endif`;function T(r,u={}){const n=!!u.whole,l=!!u.low;return l||(r.map=r.normalMap=r.roughnessMap=r.metalnessMap=r.aoMap=null,r.metalness=0,r.roughness=.86,r.color.set(16777215)),r.onBeforeCompile=d=>{n&&l||Object.assign(d.uniforms,D),l||C(d,"uGrm","uSnN"),n&&!l&&H(d),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPavW; varying vec3 vSnowN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPavW = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vSnowN = normalize(mat3(modelMatrix) * objectNormal);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
#define vSnowW vPavW
varying vec3 vSnowN; vec2 snGrad, snLipD; float snBare, snRock, snRoof, snIce;
`+(n&&l?`varying vec3 vPavW;
`:(l?"":`#define STEPS 0
`)+L+(l?"":M))+P+(n?"":R)+(n?E+(l?"":G):"")).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 snP = vSnowW.xz + (vSnowN.y > 0.60 ? 0.0 : vSnowW.y * 0.7);      // (x + 0.7 y stands still on a slope that falls just so: the snow on the boulders was combed into streaks)
        snGrad = snLipD = vec2(0.0); snBare = snRoof = snIce = 0.0;
        float snD = length(vViewPosition), snFine = 1.0 - smoothstep(6.0, 16.0, snD);
        ${n?l?B:U:l?A:I}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 0.90, snBare), 0.12, snIce);`),l||(d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = normalize(normal - (viewMatrix * vec4(snGrad.x, 0.0, snGrad.y, 0.0)).xyz);
        if (abs(snLipD.x) + abs(snLipD.y) > 1e-6) { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); normal = normalize(abs(det) * normal - sign(det) * (snLipD.x * r1 + snLipD.y * r2)); }
        ${n?"if (snRock > 0.0) normal = normalize(mix(normal, normalize((viewMatrix * vec4(rkN, 0.0)).xyz), snRock * mix(0.45, 1.0, snBare)));":""}
        slGrain(snP, normal, 1.0 - snBare, snD); if (snIce > 0.5) slG = 0.0;`),k(d))},r.customProgramCacheKey=()=>"snow"+(l?"l":"h")+(n?"w":""),r.needsUpdate=!0,r}function V(r,u){const l=(s,a)=>Math.floor(s/.24)*73856093^Math.floor(a/.24)*19349663,d=new Map,g=(s,a)=>{s.updateWorldMatrix(!0,!1);const p=s.geometry.attributes.position,f=s.matrixWorld.elements;for(let c=0;c<p.count;c++){const o=p.getX(c),i=p.getY(c),h=p.getZ(c);a(f[0]*o+f[4]*i+f[8]*h+f[12],f[1]*o+f[5]*i+f[9]*h+f[13],f[2]*o+f[6]*i+f[10]*h+f[14],c)}},z=(s,a,p)=>{for(let f=-2;f<=2;f++)for(let c=-2;c<=2;c++){const o=d.get(l(s+f*.24,a+c*.24));if(o)for(let i=0;i<o.length;i+=3)Math.hypot(o[i]-s,o[i+2]-a)<.45&&p(o[i],o[i+1],o[i+2])}};for(const s of u)g(s,(a,p,f)=>{const c=l(a,f),o=d.get(c);o?o.push(a,p,f):d.set(c,[a,p,f])});let x=0;for(const s of r){const a=s.geometry.attributes.color;if(!a)continue;let p=!1;g(s,(f,c,o,i)=>{if(o>-86)return;let h=1e9,y=-1e9;if(z(f,o,(N,w)=>{w<h&&(h=w),w>y&&(y=w)}),y-h<.3||c<y-.25)return;let b=9;z(f,o,(N,w,_)=>{w>y-.3&&(b=Math.min(b,Math.hypot(N-f,w-c,_-o)))}),b<.27&&(a.setX(i,Math.min(1,a.getZ(i)*1.12)),a.setZ(i,a.getX(i)/1.12),x++,p=!0)}),p&&(a.needsUpdate=!0),a.data&&(a.data.needsUpdate=!0)}return x}function X(r,u=0){const n=r.geometry,l=n.attributes.position,d=n.attributes.normal,g=n.attributes.color,z=n.index;if(!g||!z||!d||n.userData.roofSnow)return 0;n.userData.roofSnow=!0,r.updateWorldMatrix(!0,!1);const x=r.matrixWorld.elements,s=l.count,a=new Float32Array(s*3),p=new Uint8Array(s),f=Math.hypot(x[1],x[5],x[9])||1;for(let e=0;e<s;e++){const t=l.getX(e),m=l.getY(e),v=l.getZ(e);for(let W=0;W<3;W++)a[e*3+W]=x[W]*t+x[4+W]*m+x[8+W]*v+x[12+W];const S=(x[1]*d.getX(e)+x[5]*d.getY(e)+x[9]*d.getZ(e))/f;p[e]=a[e*3+1]>(u||(a[e*3+2]>-5.5?2.7:5))&&S<.965&&S>.35?1:0}const c=new Map;for(let e=0;e<z.count;e+=3)for(let t=0;t<3;t++){const m=z.getX(e+t),v=z.getX(e+(t+1)%3);if(!p[m]||!p[v])continue;const S=m<v?m*s+v:v*s+m;c.set(S,(c.get(S)||0)+1)}if(!c.size)return 0;const o=new Float32Array(s),i=new Float32Array(s),h=new Float32Array(s),y=new Uint8Array(s),b=new Int32Array(c.size*2),N=new Float32Array(c.size);let w=0;for(let e=0;e<s;e++)o[e]=g.getY(e);for(const[e,t]of c){const m=Math.floor(e/s),v=e-m*s,S=(a[m*3]-a[v*3])**2+(a[m*3+1]-a[v*3+1])**2+(a[m*3+2]-a[v*3+2])**2;if(b[w*2]=m,b[w*2+1]=v,N[w++]=1/Math.max(S,1e-4)**1.5,t<2)for(const W of[m,v])o[W]<.6&&(y[W]=1)}for(let e=0;e<2;e++){i.set(o);for(let t=0;t<w;t++)if(N[t]>125){const m=b[t*2],v=b[t*2+1];o[v]<i[m]&&(i[m]=o[v]),o[m]<i[v]&&(i[v]=o[m])}o.set(i)}for(let e=0;e<s;e++)y[e]&&(o[e]=.42);for(let e=0;e<8;e++){i.fill(0),h.fill(0);for(let t=0;t<w;t++){const m=b[t*2],v=b[t*2+1],S=N[t];i[m]+=o[v]*S,h[m]+=S,i[v]+=o[m]*S,h[v]+=S}for(let t=0;t<s;t++)h[t]&&!y[t]&&(o[t]+=(i[t]/h[t]-o[t])*.6)}let _=0;for(let e=0;e<s;e++)if(p[e]&&(h[e]||y[e])){const t=o[e]/Math.max(g.getY(e),.02);g.setXYZ(e,Math.min(1,g.getX(e)*t),Math.min(1,o[e]),Math.min(1,g.getZ(e)*t)),_++}return(g.isInterleavedBufferAttribute?g.data:g).needsUpdate=!0,_}function Q(r,u=1){return r.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSnowW; varying float vSnowUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSnowW = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vSnowUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vSnowUp; float snTop;
`+P).replace("#include <color_fragment>",`#include <color_fragment>
        { vec2 p = vSnowW.xz * 1.3 + vSnowW.y * vec2(0.9, -0.7); float n = snN(p * 4.0) * 0.5 + snN(p * 13.0) * 0.3 + snN(p * 43.0) * 0.2;
          snTop = smoothstep(${(.96-.42*u).toFixed(2)}, ${(1.16-.42*u).toFixed(2)}, vSnowUp * 0.74 + n * 0.46);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.60, 0.64, 0.72) * (0.86 + 0.2 * n), snTop); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.92, snTop);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1.0 - snTop;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(mix(normal, nonPerturbedNormal, snTop * 0.7));`)},r.customProgramCacheKey=()=>"snowtop"+u,r}function Z(r,u={}){return u.low?(r.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSnowW; varying float vSnowUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSnowW = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vSnowUp = normalize(mat3(modelMatrix) * objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vSnowUp; float tlS; vec4 rf;
`+P+R).replace("#include <color_fragment>",`#include <color_fragment>
        tlS = smoothstep(0.02, 0.20, vSnowUp) * smoothstep(0.12, 0.17, snN(vSnowW.xz * 0.21 + 3.0)); rf = rfRow(vSnowW, length(vViewPosition)); if (vSnowUp < 0.02) rf = vec4(0.0); if (rf.y > 0.5) tlS = 1.0 - rf.x; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${F.map(l=>l.toFixed(3)).join(", ")}) * mix(0.50 + 0.40 * smoothstep(0.1, 0.6, vColor.g), 1.02, rf.y), tlS);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.92, tlS);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1.0 - tlS;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (rf.y > 0.5) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vec3(rf.z, 1.0, rf.w)), 0.0)).xyz, tlS * 0.85));`)},r.customProgramCacheKey=()=>"giwa-l",r.needsUpdate=!0,r):(r.onBeforeCompile=n=>{C(n,"uGrm"),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSnowW; varying vec3 vSnowN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSnowW = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vSnowN = normalize(mat3(modelMatrix) * objectNormal);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSnowN; float tlD, tlS; vec4 rf; uniform sampler2D uGrm;
`+P+R).replace("#include <color_fragment>",`#include <color_fragment>
        tlS = 0.0; if (vSnowN.y > 0.02) { vec2 q = vSnowW.xz; float d = length(vViewPosition), f = (texture2D(uGrm, q / 17.0).r - 0.5) * 0.9 + (texture2D(uGrm, q.yx / 8.0 + 0.3).r - 0.5) * 0.3 + (texture2D(uGrm, q / 1.3).r - 0.5) * 0.05;      // the snow came down from it in broad sheets: here it lies whole, there it has gone, flank and crown of the tiles first
          tlS = smoothstep(-0.310, -0.275 + 0.0012 * d, f + 0.05 * smoothstep(0.55, 0.90, vSnowN.y) - 0.10 * smoothstep(0.50, 0.10, vSnowN.y)); rf = rfRow(vSnowW, d); if (rf.y > 0.5) tlS = 1.0 - rf.x; } else rf = vec4(0.0);
        { vec3 p = vSnowW; float n = snN(p.xz * 0.55 + p.y * 0.4) * 0.45 + snN(p.xz * 2.7 + p.y * 1.9) * 0.33 + snN(p.xz * 13.0 + p.y * 9.0) * 0.22, up = smoothstep(0.15, 0.85, vSnowN.y); tlD = up * (0.11 + 0.33 * smoothstep(0.30, 0.66, n)) * (1.0 - 0.60 * rf.y); diffuseColor.rgb *= 1.0 + 0.10 * rf.y;
          diffuseColor.rgb = mix(mix(diffuseColor.rgb * 1.15, vec3(${F.map(l=>l.toFixed(3)).join(", ")}) * 0.62, tlD), vec3(${F.map(l=>l.toFixed(3)).join(", ")}) * mix(0.60 + 0.40 * smoothstep(0.1, 0.6, vColor.g), 1.0, rf.y) * (0.90 + 0.16 * n), tlS); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 0.34, rf.y * 0.8), 0.92, max(tlD, tlS));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1.0 - tlS;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (tlS > 0.0) { normal = normalize(mix(normal, normalize(nonPerturbedNormal * (1.0 - 0.75 * rf.y) + (viewMatrix * vec4(rf.z * 0.75, 0.7, rf.w * 0.75, 0.0)).xyz), tlS)); } slA = tlS;`),k(n)},r.customProgramCacheKey=()=>"giwa",r.needsUpdate=!0,r)}export{X as roofSnow,Q as settledSnow,T as snowMaterial,Z as tileMaterial,V as wallSnow};
