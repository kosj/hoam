import*as a from"three";import{FOG_VERT as C,SOFT_FRAG as _,makeMaterial as D}from"./shared.js";import{wind as L}from"../../wind.js";const v=128,P=14,V=.52,q=1.4,M={moon:[.38,.9,.9,.09],wide:[.4,.95,.95,.24],heavy:[.46,1.1,1,.62],gold:[.42,1,1,.42],willow:[.48,1,1.1,.75],rime:[.38,1,.75,1],breath:[.5,1.15,1.05,.45],death:[.46,1,.95,.85],iron:[.21,0,1,.5],blaze:[.23,0,1,.5]},p=2.1,T=`
in vec2 aP;                                              // which of the two poses, how far across
in vec4 iA; in vec4 iB; in vec4 iC; in vec4 iD; in vec4 iE;      // root and point of the first pose (w: when, how far the point had come), of the second; strength of both, life, chance
in vec3 iF;
out vec4 vR; out vec4 vS;
${C}
void main() {
  float r = mix(${V.toFixed(2)}, ${q.toFixed(2)}, aP.y); vec3 w = mix(mix(iA.xyz, iC.xyz, aP.x), mix(iB.xyz, iD.xyz, aP.x), r);
  vR = vec4(r, mix(iA.w, iC.w, aP.x), mix(iB.w, iD.w, aP.x), mix(iE.x, iE.y, aP.x)); vS = vec4(iE.z, iE.w, iF.xy);
  vec4 mv = viewMatrix * vec4(w, 1.0); fxFog(-mv.z); gl_Position = projectionMatrix * mv;
}
`,Q=`
uniform sampler2D uNoise; uniform float uNow; uniform float uLens;
in vec4 vR; in vec4 vS;
${_}
void main() {
  float sec = uNow - vR.y, age = sec / vS.x; if (age >= 1.0) discard;
  float n = texture(uNoise, vec2(vR.z * 0.21 + vS.y, 0.3)).r - 0.5, m = texture(uNoise, vec2(vR.z * 0.50 - vS.y, vR.x * 1.7 + uNow * 0.25)).g - 0.5;
  // The light of the stroke comes first; as it goes out the air is seen to have been cut. A thin seam, a needle at both ends, that closes from them inward.
  float k0 = vR.w * (1.0 - smoothstep(0.35, 1.0, age)), go = smoothstep(0.015, 0.085, sec) * k0 * k0 * (3.0 - 2.0 * k0);
  float d = vR.x - 0.96 - n * 0.045, slim = vS.w * mix(0.30, 1.0, k0), w1 = 0.085 * slim, w2 = mix(0.11, 0.21, sqrt(age)) * slim, a = abs(d);
  float rim = smoothstep(0.44, 0.30, a);
  // On the picture: the way of the point, and across it outward.
  vec2 A = vec2(dFdx(vR.z), dFdy(vR.z)), B = vec2(dFdx(vR.x), dFdy(vR.x)); A = A / max(length(A), 1e-6); B = B / max(length(B), 1e-6);
  float slip = clamp(d * 42.0, -1.0, 1.0) * exp(-a / w1), draw = -(d / w2) * exp(-(d * d) / (w2 * w2)) * 2.0;                 // the two sides out of place along the cut; drawn in towards it
  float ring = sin((a - sec * 0.62) * 34.0) * exp(-a * 7.0) * smoothstep(0.03, 0.12, sec) * smoothstep(0.03, 0.10, a);
  vec2 o = A * (slip * 0.080 + m * 0.034 * exp(-(d * d) / (w2 * w2))) + B * (draw * 0.034 + ring * 0.018);                              // metres
  o *= vS.z * go * rim * soft(0.12) * uLens / max(vViewZ, 1.2); float k = length(o);
  gl_FragColor = vec4(o * vec2(uDepthP.z / uDepthP.w, 1.0), vViewZ * k, k);
}
`,O=`
in vec2 aP; in vec4 iA; in vec4 iB; in vec4 iC; in vec4 iD; in vec4 iE; in vec3 iF;
out vec4 vR; out vec4 vS; out vec3 vL;
uniform float uNow; uniform vec3 uBlow; uniform vec3 uAmbient; uniform vec3 uMoon; uniform vec4 uPLPos[NPL]; uniform vec3 uPLCol[NPL];
${C}
void main() {
  float sec = max(uNow - mix(iA.w, iC.w, aP.x), 0.0), age = min(sec / (iE.z * ${p.toFixed(2)}), 1.0), far = mix(iB.w, iD.w, aP.x), r = 0.95 + (aP.y * 2.0 - 1.0) * iF.y * mix(0.070, 0.21, sqrt(age)) + (0.050 * sin(far * 2.3 + iE.w * 5.0) + 0.028 * sin(far * 5.9 - iE.w * 3.0 + sec * 4.0)) * age;      // (the air it hangs in is not still)
 
  vec3 w = mix(mix(iA.xyz, iC.xyz, aP.x), mix(iB.xyz, iD.xyz, aP.x), r) + (uBlow - vec3(0.0, 0.55, 0.0)) * (sec * sec * 0.9);
  vL = uAmbient * 1.1 + uMoon * 0.62; for (int i = 0; i < NPL; i++) { vec3 d = uPLPos[i].xyz - w; float d2 = dot(d, d), q = d2 * uPLPos[i].w, k = clamp(1.0 - q * q, 0.0, 1.0); vL += uPLCol[i] * (k * k / (d2 + 1.5)) * 0.32; }
  vR = vec4(aP.y * 2.0 - 1.0, age, far, mix(iE.x, iE.y, aP.x) * iF.z); vS = vec4(sec, iE.w, r, 0.0);
  vec4 mv = viewMatrix * vec4(w, 1.0); fxFog(-mv.z); gl_Position = projectionMatrix * mv;
}
`,$=`
uniform sampler2D uNoise;
in vec4 vR; in vec4 vS; in vec3 vL;
${_}
void main() {
  float x = vR.x, age = vR.y, at = vR.z, sd = vS.y; if (age >= 1.0 || vR.w <= 0.003) discard;
  // Long hairs along the way of the blade at first; then only the grains they were made of.
  float g1 = texture(uNoise, vec2(at * 0.050 + sd, x * 0.42 + sd)).g, g2 = texture(uNoise, vec2(at * 0.17 - sd, x * 0.95 + vS.x * 0.10)).g, fine = texture(uNoise, vec2(at * 2.1 + sd, vS.z * 4.6)).a, pow1 = texture(uNoise, vec2(at * 0.90 - sd, vS.z * 2.7 + sd)).r, big = texture(uNoise, vec2(at * 0.10 - sd, sd)).r;
  float hair = clamp((g1 * 0.45 + g2 * 0.55 - 0.5) * 2.0 + 0.5, 0.0, 1.0), th = mix(-0.12, 0.80, sqrt(age)) + (big - 0.5) * 0.55 * smoothstep(0.0, 0.4, age), dry = smoothstep(th - 0.20, th + 0.35, hair);
  float lip = smoothstep(1.0, 0.45, abs(x + (g2 - 0.5) * 0.55)), hollow = mix(1.0, 0.50 + 0.65 * smoothstep(0.10, 0.70, abs(x)), smoothstep(0.10, 0.55, age));      // it empties from the middle: two pale edges are left
  float dust = mix(1.0, smoothstep(0.30, 0.74, fine * 0.62 + pow1 * 0.42) * 1.75, mix(0.86, 0.97, sqrt(age)));
  float come = smoothstep(0.02, 0.10, vS.x), go = 1.0 - age * age * (3.0 - 2.0 * age);
  float a = clamp(lip * hollow * dry * dust * come * go * (0.45 + 0.55 * hair) * vR.w * 0.56, 0.0, 0.5); float vl = dot(vL, vec3(0.32, 0.46, 0.22));
  gl_FragColor = fogged(vec4(mix(vec3(vl), vL, 0.6) * vec3(0.97, 1.0, 1.05) * (1.75 / (1.0 + 0.5 * vl)) * a, a)) * soft(0.12);
}
`,b=new a.Vector3,z=new a.Quaternion,j=new a.Vector3,k=new a.Vector3,F=new a.Quaternion,m=new a.Vector3,w=new a.Vector3,B=new a.Vector3;class K{constructor(e,l,u=!0){this.vfx=e,this.w=l,this.now=0,this.next=0,this.until=this.hang=0,this.odo=0,this.has=!1,this.run=!1,this.k=0,this.pq=new a.Quaternion,this.pp=new a.Vector3,this.kind=M.moon,this.seed=0;const n=this.geometry=new a.InstancedBufferGeometry,r=[],i=[];for(let o=0;o<=P;o++)r.push(0,o/P,1,o/P);for(let o=0;o<P;o++){const c=o*2;i.push(c,c+1,c+2,c+1,c+3,c+2)}n.setIndex(i),n.setAttribute("aP",new a.BufferAttribute(new Float32Array(r),2)),n.setAttribute("position",new a.BufferAttribute(new Float32Array(r.length/2*3),3)),this.A={};for(const[o,c]of[["iA",4],["iB",4],["iC",4],["iD",4],["iE",4],["iF",3]]){const x=new a.InstancedBufferAttribute(new Float32Array(v*c),c);x.setUsage(a.DynamicDrawUsage),n.setAttribute(o,x),this.A[o]=x}this.A.iA.array.fill(-1e3),this.A.iC.array.fill(-1e3),this.A.iE.array.fill(.01),n.instanceCount=v,this.uNow={value:0},this.uLens={value:1},this.material=D(T,Q,{uNoise:e.U.uNoise,uNow:this.uNow,uLens:this.uLens,...e.softU},{add:!0}),e._registerSoft(this.material,!0);const h=this.mesh=new a.Mesh(n,this.material);h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.visible=!1,u&&e.distScene.add(h),this.lens=u;const s=e.U;this.uBlow={value:new a.Vector3},this.dustMat=D(O,$,{uNoise:s.uNoise,uNow:this.uNow,uBlow:this.uBlow,uAmbient:s.uAmbient,uMoon:s.uMoon,uPLPos:s.uPLPos,uPLCol:s.uPLCol,...e.softU},{defines:{NPL:s.uPLPos.value.length}}),e._registerSoft(this.dustMat);const t=this.dust=new a.Mesh(n,this.dustMat);t.frustumCulled=!1,t.matrixAutoUpdate=!1,t.visible=!1,t.renderOrder=e._ro+3,e._addMesh(t),this.last={t:new a.Vector3,b:new a.Vector3,at:0,odo:0,k:0}}update(e,l,u,n=e){const r=this.w;if(r.mesh.matrixWorld.decompose(b,z,j),this.now+=e+Math.max(0,n-e)*.75,this.now>900&&this.clear(),this.uNow.value=this.now,this.uLens.value=this.vfx.camera.projectionMatrix.elements[5]*.5,this.has&&e>1e-4){const i=r.tip.position.y,h=r.tip.position.z,s=r.base.position.y,t=this.last;B.set(0,i,h).applyQuaternion(this.pq).add(this.pp),m.set(0,i,h).applyQuaternion(z).add(b);const o=B.distanceTo(m),c=o/e,x=l&&!this.held&&o<4&&c>9;if(l||(this.held=!1),x){this.run||(this.run=!0,this.kind=M[u]||M.moon,this.seed=this.vfx.rnd()*9,this.k=0,w.set(0,s,0).applyQuaternion(this.pq).add(this.pp),t.t.copy(B),t.b.copy(w),t.at=this.now-e,t.odo=this.odo,t.k=0);const U=Math.min(1,Math.max(0,(c-9)/17)),N=Math.min(12,Math.max(1,Math.ceil(o/.16))),d=this.A,f=this.kind;for(let y=1;y<=N;y++){const A=y/N;k.lerpVectors(this.pp,b,A),F.copy(this.pq).slerp(z,A),m.set(0,i,h).applyQuaternion(F).add(k),w.set(0,s,0).applyQuaternion(F).add(k),this.k+=(U-this.k)*(1-Math.exp(-o/N*3.2));const E=this.now-e*(1-A),S=this.odo+o*A,R=this.next,g=R*4;this.next=(R+1)%v,d.iA.array.set([t.b.x,t.b.y,t.b.z,t.at],g),d.iB.array.set([t.t.x,t.t.y,t.t.z,t.odo],g),d.iC.array.set([w.x,w.y,w.z,E],g),d.iD.array.set([m.x,m.y,m.z,S],g),d.iE.array.set([t.k,this.k,f[0],this.seed],g),d.iF.array.set([f[1],f[2],f[3]],R*3),t.b.copy(w),t.t.copy(m),t.at=E,t.odo=S,t.k=this.k}for(const y in d)d[y].needsUpdate=!0;this.until=this.now+f[0],this.hang=this.now+f[0]*p,this.uBlow.value.set(L.x,0,L.z).multiplyScalar(.2+.9*L.here)}else this.run&&(this.run=!1,this._taper());this.odo+=o}this.pq.copy(z),this.pp.copy(b),this.has=!0,this.mesh.visible=this.lens&&this.now<this.until,this.dust.visible=this.now<this.hang}_taper(){const e=this.A,l=e.iB.array,u=e.iD.array,n=e.iE.array,r=this.odo,i=.85;for(let h=1;h<=v;h++){const s=(this.next-h+v)%v*4;if(r-u[s+3]>i||this.now-e.iC.array[s+3]>.4)break;const t=Math.min(1,(r-l[s+3])/i),o=Math.min(1,(r-u[s+3])/i);n[s]*=t*(2-t),n[s+1]*=o*(2-o)}e.iE.needsUpdate=!0}halt(e=.13){const l=this.A,u=l.iA.array,n=l.iC.array,r=l.iE.array;for(let i=0;i<v*4;i+=4){const h=(this.now-n[i+3])/(r[i+2]*p);if(!(h>=0&&h<1))continue;const s=e/(1-h),t=n[i+3]-u[i+3];s>r[i+2]*p||(n[i+3]=this.now-h*s,u[i+3]=n[i+3]-t*s/(r[i+2]*p),r[i+2]=s/p)}l.iA.needsUpdate=l.iC.needsUpdate=l.iE.needsUpdate=!0,this.hang=Math.min(this.hang,this.now+e),this.held=!0}clear(){this.now=this.odo=this.until=this.hang=0,this.A.iA.array.fill(-1e3),this.A.iC.array.fill(-1e3),this.A.iA.needsUpdate=this.A.iC.needsUpdate=!0,this.has=this.run=!1,this.mesh.visible=this.dust.visible=!1}dispose(){this.vfx.distScene.remove(this.mesh),this.vfx._removeMesh(this.dust),this.dustMat.dispose(),this.geometry.dispose(),this.material.dispose()}}export{K as Rift};
