import*as x from"three";function w(o,a={}){const e=a.centre||[0,-30];return o.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRdW; varying vec3 vRdN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRdW = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vRdN = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vRdW; varying vec3 vRdN;
      float rdH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      float rdN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(rdH(i), rdH(i + vec2(1.0, 0.0)), f.x), mix(rdH(i + vec2(0.0, 1.0)), rdH(i + vec2(1.0, 1.0)), f.x), f.y); }
      float rdRidge(vec2 p) { float s = 0.0, a = 0.55; for (int i = 0; i < ${a.low?3:5}; i++) { s += a * (1.0 - abs(rdN(p) * 2.0 - 1.0)); p = p * 2.07 + 17.3; a *= 0.52; } return s; }
      vec2 rdQ(float az, float y) { float w = rdN(vec2(az * 0.035, y * 0.05)) * 0.8 + rdN(vec2(az * 0.12, y * 0.11) + 9.0) * 0.35; return vec2(az * 0.085 + w, y * 0.022 + w * 0.35); }      // ribs and gullies run down the slope, wandering and forking
      float rdSnow;`).replace("#include <color_fragment>",`
      {
        vec3 c0 = vColor.rgb; float R = length(vRdW.xz - vec2(${e[0].toFixed(1)}, ${e[1].toFixed(1)})), az = atan(vRdW.x - (${e[0].toFixed(1)}), -(vRdW.z - (${e[1].toFixed(1)}))) * 260.0;
        vec2 q = rdQ(az, vRdW.y);
        float g = rdRidge(q), g2 = rdRidge(q * 2.7 + 5.0), high = smoothstep(0.03, 0.30, c0.b);
        float steep = 1.0 - clamp(vRdN.y, 0.0, 1.0);
        rdSnow = smoothstep(0.50, 0.70, high * 0.34 + (1.0 - g) * 0.66 + (0.5 - g2) * 0.42 + (1.0 - steep) * 0.10);
        vec2 t = vec2(az, vRdW.y * 0.8) * (R > 220.0 ? 0.55 : 0.85); vec2 ti = floor(t); float tree = rdH(ti), top = smoothstep(0.10, 0.62, 1.0 - abs(fract(t.x) - 0.5) * 2.0 - fract(t.y) * 0.75);
        float wood = smoothstep(0.35, 0.70, rdN(q * 1.7 + 40.0) * 0.6 + (1.0 - high) * 0.62) * step(0.22, tree) * mix(0.55, 1.0, top);
        vec3 rock = mix(vec3(0.030, 0.034, 0.045), vec3(0.075, 0.080, 0.095), g2), snow = vec3(0.30, 0.345, 0.43);
        vec3 col = mix(rock, snow, rdSnow); col = mix(col, vec3(0.012, 0.017, 0.022), wood * 0.88);
        float haze = smoothstep(140.0, 430.0, R); diffuseColor.rgb = mix(col, vec3(0.105, 0.13, 0.19), haze * 0.5);
      }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float R = length(vRdW.xz - vec2(${e[0].toFixed(1)}, ${e[1].toFixed(1)})), az = atan(vRdW.x - (${e[0].toFixed(1)}), -(vRdW.z - (${e[1].toFixed(1)}))) * 260.0; vec2 q = rdQ(az, vRdW.y);
        float e = 0.09, h = rdRidge(q), dx = rdRidge(q + vec2(e, 0.0)) - h, dy = rdRidge(q + vec2(0.0, e)) - h; vec3 tang = normalize(vec3(-(vRdW.z - (${e[1].toFixed(1)})), 0.0, -(vRdW.x - (${e[0].toFixed(1)}))));
        normal = normalize(normal - (viewMatrix * vec4(tang * dx * 3.2 + vec3(0.0, dy * 0.7, 0.0), 0.0)).xyz); }`)},o.customProgramCacheKey=()=>"ridge"+(a.low?"l":"h")+e.join(),o.needsUpdate=!0,o}const p=(o,a)=>{const e=Math.sin(o*127.1+a*311.7)*43758.5453;return e-Math.floor(e)},u=(o,a)=>{const e=Math.floor(o),i=Math.floor(a),n=o-e,l=a-i,d=n*n*(3-2*n),c=l*l*(3-2*l);return(p(e,i)*(1-d)+p(e+1,i)*d)*(1-c)+(p(e,i+1)*(1-d)+p(e+1,i+1)*d)*c};function W(o,a=5.5,e=10.5,i=2.6){const n=o.geometry=o.geometry.clone(),l=n.attributes.position,d=l.count,c=new Float32Array(d*3),t=new x.Vector3,m=o.matrixWorld,g=m.clone().invert();o.updateWorldMatrix(!0,!1),g.copy(m).invert();for(let r=0;r<d;r++){t.fromBufferAttribute(l,r).applyMatrix4(m);const s=5*Math.min(1,Math.max(0,(t.z-56)/10)),f=Math.min(1,Math.max(0,(t.y-a+s)/(e-a)));if(f>0){const M=u(t.x/9.5+3,t.z/9.5),z=u(t.x/3.7,t.z/3.7+9),b=u(t.x/1.3,t.z/1.3);t.y+=f*f*(3-2*f)*i*(Math.max(0,M-.35)*.95+z*z*.55+b*.1)}t.applyMatrix4(g),c[r*3]=t.x,c[r*3+1]=t.y,c[r*3+2]=t.z}n.setAttribute("position",new x.BufferAttribute(c,3));const h=n.attributes.normal;n.deleteAttribute("normal"),n.computeVertexNormals();const y=n.attributes.normal,v=new x.Vector3,R=new x.Vector3;if(h)for(let r=0;r<d;r++){t.set(c[r*3],c[r*3+1],c[r*3+2]).applyMatrix4(m);const s=Math.min(1,Math.max(0,(t.y-a+5*Math.min(1,Math.max(0,(t.z-56)/10)))/2));v.fromBufferAttribute(y,r),R.fromBufferAttribute(h,r).normalize(),v.lerp(R,1-.6*s).normalize(),y.setXYZ(r,v.x,v.y,v.z)}n.computeBoundingSphere(),n.computeBoundingBox()}export{W as brokenRim,w as ridgeMaterial};
