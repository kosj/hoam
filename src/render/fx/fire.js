import*as x from"three";import{wind as O}from"../../wind.js";const U=new x.Vector3;import{FX as b,FIRE_RAMP as W,FLIP_FRAG as Y,FOG_VERT as q,SOFT_FRAG as V,instancedQuads as j,makeMaterial as $,v2 as B}from"./shared.js";const C=Math.PI*2,H=0,K=1,Q=2,J=[["iPos",4],["iUp",4],["iFx",4]],N=12,D=8,Z=`
in vec4 iPos;    // foot of the flame, frame phase
in vec4 iUp;     // axis * height, width (negative: mirrored)
in vec4 iFx;     // intensity, kind, lean x, lean z
out vec2 vUv;
flat out vec4 vP;
${q}
void main() {
  vec2 c = position.xy; float w = abs(iUp.w);
  vP = vec4(iFx.x, iFx.y, iPos.w, 0.0);
  if (iFx.y < 0.5) {
    vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
    mv.xy += c * w; vUv = c * 2.0;
    fxFog(-mv.z); gl_Position = projectionMatrix * mv;
  } else {
    float y = c.y + 0.5;
    vec3 up = iUp.xyz, toCam = cameraPosition - (iPos.xyz + up * 0.5);
    vec3 right = cross(up, toCam); float l = length(right);
    right = l > 1e-4 ? right / l : vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 wp = iPos.xyz + right * (c.x * w) + up * y; wp.xz += iFx.zw * (y * y);
    vUv = vec2(iUp.w < 0.0 ? 0.5 - c.x : c.x + 0.5, y);
    vec4 mv = viewMatrix * vec4(wp, 1.0); fxFog(-mv.z); gl_Position = projectionMatrix * mv;
  }
  if (iFx.x <= 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,tt=`
uniform sampler2D uNoise;
uniform sampler2D tA; uniform sampler2D tAmv; uniform sampler2D tB; uniform sampler2D tBmv;
uniform float uTime;
in vec2 vUv;
flat in vec4 vP;
${V}
${Y}
${W}
void main() {
  float inten = vP.x, kind = vP.y;
  if (kind < 0.5) {                                  // the glow of the air right around the flame
    float w = max(0.0, 1.0 - length(vUv));
    gl_FragColor = fogged(vec4(vec3(1.0, 0.36, 0.08) * (w * w * w * inten * soft(0.6)), 0.0));
    return;
  }
  // a little baked-in unrest: fine turbulence the simulation grid was too coarse for
  vec2 uv = vUv, q = uv * vec2(1.3, 1.0) + vP.z * 0.37;
  float n1 = texture(uNoise, q * 1.1 - vec2(0.0, uTime * 0.9)).g, n2 = texture(uNoise, q * 2.7 - vec2(uTime * 0.13, uTime * 1.6)).r;
  uv += (vec2(n1, n2) - 0.5) * vec2(0.035, 0.02) * smoothstep(0.03, 0.4, uv.y);
  float fr = uTime * 30.0 + vP.z * 64.0, f0 = floor(fr), k = fr - f0; f0 = mod(f0, 64.0); float f1 = mod(f0 + 1.0, 64.0);
  vec4 t;
  if (kind < 1.5) t = flip(tA, tAmv, uv, f0, f1, k, ${B(b.fireA.grid)}, ${b.fireA.mv});
  else t = flip(tB, tBmv, uv, f0, f1, k, ${B(b.fireB.grid)}, ${b.fireB.mv});
  float e = t.g * t.g, hue = t.r * t.r;
  e = clamp(e * mix(0.72, 1.3, n1 * 0.45 + n2 * 0.55), 0.0, 1.0);
  e = clamp((e - 0.05) * 1.12, 0.0, 1.0); e = mix(e, e * e * (3.0 - 2.0 * e), 0.6);      // the simulation is soft: tongues have edges, and a heart
  float s = soft(0.22) * smoothstep(0.0, 0.035, vUv.y);
  // The flame hides a part of what is behind it: over bright snow a purely additive flame would wash out to white.
  gl_FragColor = fogged(vec4(fireRamp(e, hue) * inten, clamp(e * 0.80 + t.b * 0.25, 0.0, 1.0) * min(inten, 1.0)) * s);
}
`,G=96,it=6,T=24,X=`
uniform vec4 uC;          // centre, damage radius
uniform float uGy[${T+1}];
float ringGround(float a, float r) {       // ground height along the ring, blending to the centre
  float f = fract(a) * ${T}.0; int i = int(f);
  return mix(uC.y, mix(uGy[i], uGy[i + 1], fract(f)), clamp(r / uC.w, 0.0, 1.25));
}
`,et=`
in vec4 iRing;            // radius, height, lean (metres at the top), alpha
in vec4 iPh;              // u offset, direction, frame phase, repeats
uniform float uTime; uniform sampler2D uNoise;
out vec2 vUv; flat out vec2 vP;
${X}
${q}
void main() {
  float a = position.x, v = position.y, th = a * ${C.toFixed(6)}, r = iRing.x;
  float n = textureLod(uNoise, vec2(a * 3.0 + iPh.x, uTime * 0.21 + iPh.z), 0.0).r, h = iRing.y * mix(0.35, 1.65, smoothstep(0.25, 0.8, n));
  r += iRing.z * v * v + (textureLod(uNoise, vec2(a * 5.0 - iPh.x, 0.37), 0.0).g - 0.5) * 0.10;
  vec3 wp = vec3(uC.x + cos(th) * r, ringGround(a, r) - 0.03 + v * h, uC.z + sin(th) * r);
  vUv = vec2(a * iPh.w * iPh.y + iPh.x, v); vP = vec2(iRing.w, iPh.z);
  vec4 mv = viewMatrix * vec4(wp, 1.0); fxFog(-mv.z); gl_Position = projectionMatrix * mv;
  if (iRing.w <= 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,st=`
uniform sampler2D uNoise; uniform sampler2D tW; uniform sampler2D tWmv; uniform float uTime;
in vec2 vUv; flat in vec2 vP;
${V}
${W}
const vec2 G = ${B(b.wall.grid)};
vec2 cw(vec2 uv, float f) { return (vec2(mod(f, G.x), floor(f / G.x)) + vec2(clamp(fract(uv.x), 0.002, 0.998), 1.0 - clamp(uv.y, 0.01, 0.99))) / G; }
void main() {
  float n = texture(uNoise, vUv * vec2(0.9, 0.7) - vec2(0.0, uTime * 1.2)).g;
  vec2 uv = vec2(vUv.x + (n - 0.5) * 0.02 * vUv.y, vUv.y * 0.80), dx = dFdx(vUv) / G, dy = dFdy(vUv) / G;
  float fr = uTime * 30.0 + vP.y * 64.0, f0 = floor(fr), k = fr - f0; f0 = mod(f0, 64.0); float f1 = mod(f0 + 1.0, 64.0);
  vec2 m0 = (textureLod(tWmv, cw(uv, f0), 0.0).rg * 2.0 - 1.003922) * ${b.wall.mv}, m1 = (textureLod(tWmv, cw(uv, f1), 0.0).rg * 2.0 - 1.003922) * ${b.wall.mv};
  vec4 t = mix(textureGrad(tW, cw(uv - m0 * k, f0), dx, dy), textureGrad(tW, cw(uv + m1 * (1.0 - k), f1), dx, dy), k);
  float e = clamp(t.g * t.g * mix(1.15, 1.9, n), 0.0, 1.0), s = soft(0.18) * vP.x;
  gl_FragColor = fogged(vec4(fireRamp(e, t.r * t.r), clamp(e * 0.75 + t.b * 0.2, 0.0, 1.0)) * s);
}
`,ot=`
out vec2 vP; out vec3 vL;
${X}
uniform vec3 uAmbient; uniform vec3 uMoon;
void main() {
  float th = position.x * ${C.toFixed(6)}, r = position.y * uC.w;
  vP = vec2(cos(th), sin(th)) * position.y; vL = (uAmbient + uMoon * 0.5) * 0.31831;
  gl_Position = projectionMatrix * viewMatrix * vec4(uC.x + cos(th) * r, ringGround(position.x, r) + 0.036, uC.z + sin(th) * r, 1.0);
}
`,nt=`
uniform sampler2D uNoise; uniform vec4 uS;   // grown radius (0..1), burn opacity, heat, time
in vec2 vP; in vec3 vL;
void main() {
  float r = length(vP) / max(uS.x, 0.05), a = atan(vP.y, vP.x) * 0.15915;
  float n = texture(uNoise, vP * 0.55).r, n2 = texture(uNoise, vP * 1.7 + 0.3).g, rays = texture(uNoise, vec2(a * 4.0, r * 0.12)).g;
  float e = r + (n - 0.5) * 0.045 + (n2 - 0.5) * 0.03;
  float burn = (1.0 - smoothstep(0.955, 1.02, e)) * mix(0.66, 0.97, smoothstep(0.2, 0.75, n * 0.55 + n2 * 0.45 + r * 0.25));
  burn = max(burn, (1.0 - smoothstep(1.0, 1.32, r)) * smoothstep(0.52, 0.85, rays) * 0.55) * uS.y;       // soot blown outward
  float bed = smoothstep(0.52, 0.80, texture(uNoise, vP * 0.8 + vec2(0.31, 0.77)).g);                    // embers only glow in patches
  float crack = (pow(texture(uNoise, vP * 1.9 + 0.11).a, 9.0) * 0.8 + 1.4 * smoothstep(0.66, 0.86, texture(uNoise, vP * 5.3).r)) * bed;
  float puls = 0.7 + 0.3 * sin(uS.w * 7.0 + n * 20.0);
  float rim = exp(-pow((e - 0.985) / 0.022, 2.0));
  vec3 glow = vec3(2.3, 0.50, 0.045) * (crack * (1.0 - smoothstep(0.9, 1.0, e)) * puls + rim * 0.75 * smoothstep(0.35, 0.75, n2 * 0.6 + n * 0.5)) * uS.z;
  float d = max(r - 1.0, 0.0) * 3.0;                                                                   // light spilling over the snow outside
  glow += vec3(0.50, 0.17, 0.035) * uS.z * (r > 1.0 ? exp(-d * d * 0.9) : 0.22 * smoothstep(0.35, 1.0, r) * n2 * 1.6) * (0.85 + 0.15 * sin(uS.w * 13.0));
  gl_FragColor = vec4(vec3(0.018, 0.016, 0.017) * vL * burn + glow, burn);
}
`;function L(M,e,i,n,t,o,p,f,l,m){const a=e*8;M[a]=i,M[a+1]=n,M[a+2]=t,M[a+3]=o,M[a+4]=p,M[a+5]=f,M[a+6]=l,M[a+7]=m}class ct{constructor(e,i,n){this.vfx=e,this.maxFires=i,this.maxWeapons=n;const t=e.U,o=e.tex,p=this.mat=$(Z,tt,{uNoise:t.uNoise,uTime:t.uTime,tA:{value:o.fireA},tAmv:{value:o.fireAmv},tB:{value:o.fireB},tBmv:{value:o.fireBmv},...e.softU});this.set=j(i*4+n*(D+1),J,p,e._ro+3),e._addMesh(this.set.mesh),e._softMats.push(p);const f=new x.InstancedBufferGeometry,l=new Float32Array((G+1)*6),m=new Uint16Array(G*6);for(let u=0;u<=G;u++)l[u*6]=l[u*6+3]=u/G,l[u*6+4]=1;for(let u=0;u<G;u++){const r=u*2;m.set([r,r+1,r+2,r+1,r+3,r+2],u*6)}f.setIndex(new x.BufferAttribute(m,1)),f.setAttribute("position",new x.BufferAttribute(l,3)),this.uC={value:new x.Vector4(0,0,0,3)},this.uGy={value:new Float32Array(T+1)},this.ringMat=$(et,st,{uNoise:t.uNoise,uTime:t.uTime,tW:{value:o.wall},tWmv:{value:o.wallmv},uC:this.uC,uGy:this.uGy,...e.softU}),this.ring=j(it,[["iRing",4],["iPh",4]],this.ringMat,e._ro+3,f),e._addMesh(this.ring.mesh),e._softMats.push(this.ringMat);const a=[0,.5,.8,.95,1.05,1.25,1.6,2],d=48,z=new Float32Array(a.length*(d+1)*3),_=[];a.forEach((u,r)=>{for(let c=0;c<=d;c++){const v=(r*(d+1)+c)*3;z[v]=c/d,z[v+1]=u}});for(let u=0;u<a.length-1;u++)for(let r=0;r<d;r++){const c=u*(d+1)+r,v=c+d+1;_.push(c,c+1,v,c+1,v+1,v)}const s=new x.BufferGeometry;s.setIndex(_),s.setAttribute("position",new x.BufferAttribute(z,3)),this.uS={value:new x.Vector4(0,0,0,0)},this.scorchMat=$(ot,nt,{uNoise:t.uNoise,uC:this.uC,uGy:this.uGy,uS:this.uS,uAmbient:t.uAmbient,uMoon:t.uMoon},{polygonOffset:!0}),this.scorch=new x.Mesh(s,this.scorchMat),this.scorch.frustumCulled=!1,this.scorch.matrixAutoUpdate=!1,this.scorch.renderOrder=e._ro-1,this.scorch.visible=!1,e._addMesh(this.scorch,!0),this.r={x:0,z:0,R:3,t:0,k:0,want:0,grown:0,heat:0,burn:0,cool:99}}feedRing(e,i,n){const t=this.r,o=this.vfx;if(t.cool>.25||Math.abs(e.x-t.x)+Math.abs(e.z-t.z)>.5){t.x=e.x,t.z=e.z,t.t=0,t.k=0,t.R=o.ringRadius,t.grown=0;const p=this.uGy.value,f=o._ground(e.x,e.z);this.uC.value.set(e.x,f,e.z,t.R);for(let l=0;l<=T;l++){const m=l/T*C,a=o._ground(e.x+Math.cos(m)*t.R,e.z+Math.sin(m)*t.R);p[l]=Math.abs(a-f)>1.2?f:a}}t.cool=0,t.want=n,t.grown=Math.max(t.grown,Math.min(1,i/t.R))}_updateRing(e){const i=this.r;i.cool+=e,i.t+=e,i.cool>.05&&(i.want=0),i.k+=(i.want-i.k)*Math.min(1,e*(i.want>i.k?16:7)),i.heat=Math.max(i.k,i.heat-e*.55),i.burn=i.want>0?Math.min(1,i.burn+e*6):i.cool>5?Math.max(0,i.burn-e*.3):i.burn;const n=i.burn>.002;if(this.scorch.visible=n,!n){this.ring.commit(0);return}if(this.uS.value.set(i.grown,i.burn,i.heat,this.vfx._time),i.k<.01){this.ring.commit(0);return}const t=this.ring.data,o=i.R*i.grown,p=Math.max(3,Math.round(C*i.R/b.wall.box[0]*.78)),f=this.vfx.quality==="low";let l=0;L(t,l++,o*.985,1.12*i.k,-.1,Math.min(1,i.k*1.2),0,1,0,p),f||L(t,l++,o*.94,1.05*i.k,.1,.85*i.k,.43,-1,.37,p);for(let m=0;m<(f?2:3);m++){const a=(i.t/.9+m/(f?2:3))%1,d=Math.sin(Math.PI*Math.min(1,a*1.05));L(t,l++,o*(.1+.8*a),(.35+.4*d)*i.k,.16,d*.7*i.k,m*.31,m&1?1:-1,.2+m*.27,p)}this.ring.commit(l)}clear(){const e=this.r;e.k=e.want=e.heat=e.burn=0,e.cool=99,this.scorch.visible=!1,this.ring.commit(0)}update(e){const i=this.vfx,n=i._fires,t=this.set.data,o=i._time,p=i._q.mult,f=i.quality!=="low";let l=0,m=0,a=0,d=1;for(let _=0;_<n.length;_++){const s=n[_],u=s.intensity,r=u*s.veil,c=s.scale,v=s.position,y=s.seed*7;if(s.flicker=.88+.1*Math.sin(o*9.7+y)+.07*Math.sin(o*23.3+y*1.7)+.06*Math.sin(o*4.1+y*.6)*Math.sin(o*1.3+y),s.light&&(s.light.intensity=s.lightIntensity*u*s.flicker,s.light.position.set(v.x+Math.sin(o*7.3+y)*.05*c,v.y+(.55+.06*Math.sin(o*11.1+y))*c,v.z+Math.cos(o*6.1+y)*.05*c)),_<this.maxFires&&r>.005){{const g=O.vec(v.x,v.y,v.z,U),h=.085/(1+.16*Math.hypot(g.x,g.z));l=g.x*h,m=g.z*h,d=1/(1+.045*Math.max(0,Math.hypot(g.x,g.z)-1.6))}const S=Math.min(r,1),R=(.7+.3*r)*c,A=b.fireA.box[1]*1.45*R*(.6+.4*S),P=b.fireA.box[0]*1.45*R,k=Math.sin(o*.9+y)*.05;for(let g=0;g<(f?2:1);g++){const h=a++*N,F=s.seed*3+g*2.4,E=g*.07*c,I=A*(g?.84:1);t[h]=v.x+Math.cos(F)*E,t[h+1]=v.y-.07*c,t[h+2]=v.z+Math.sin(F)*E,t[h+3]=(s.seed*.7+g*.43)%1,t[h+4]=0,t[h+5]=I*d,t[h+6]=0,t[h+7]=(s.seed*5|0)+g&1?-P:P,t[h+8]=r*(f?g?.8:1.05:1.3),t[h+9]=(s.seed*3|0)+g&1?Q:K,t[h+10]=(l+k)*I,t[h+11]=m*I}const w=a++*N;t[w]=v.x,t[w+1]=v.y+.55*c,t[w+2]=v.z,t[w+3]=0,t[w+7]=c*4.6,t[w+8]=r*.07*s.flicker,t[w+9]=H}if(e>0&&r>.02){if(s.embers)for(s._eAcc+=11*r*p*e;s._eAcc>=1;)s._eAcc-=1,i._fireEmber(s);if(s.smoke)for(s._sAcc+=1.7*p*Math.min(r,1)*e;s._sAcc>=1;)s._sAcc-=1,i._fireSmoke(s)}}const z=i._weaponFires;for(let _=0;_<Math.min(z.length,this.maxWeapons);_++){const s=z[_],u=s.intensity;if(!s.has||u<=.01)continue;O.vec(s.mid.x,s.mid.y,s.mid.z,U),l=U.x*.075,m=U.z*.075;const r=s.size,c=s.pb,v=s.pt,y=Math.min(u,1.4),S=Math.hypot(s.vx,s.vy,s.vz),R=Math.min(.075,.55/Math.max(S,.001));for(let P=0;P<D;P++){const k=.5+.5*Math.sin(P*12.9898+s.seed*78.233),w=(P+.2+.5*k)/D,g=.35+.65*w,h=a++*N,F=r*(.62+.46*k)*(.45+.55*y)*(.6+.4*Math.sin(3.1416*Math.min(1,w+.12)));t[h]=c.x+(v.x-c.x)*w,t[h+1]=c.y+(v.y-c.y)*w-.05*r,t[h+2]=c.z+(v.z-c.z)*w,t[h+3]=(k+P*.377+s.seed)%1,t[h+4]=-s.vx*R*g,t[h+5]=F-s.vy*R*g,t[h+6]=-s.vz*R*g,t[h+7]=(P&1?-1:1)*r*(.46+.2*k),t[h+8]=y*.85,t[h+9]=P%3?K:Q,t[h+10]=l*F*.6,t[h+11]=m*F*.6}const A=a++*N;t[A]=s.mid.x,t[A+1]=s.mid.y+.1*r,t[A+2]=s.mid.z,t[A+7]=r*2.4,t[A+8]=y*.1*s.flicker,t[A+9]=H}this.set.commit(a),this._updateRing(e)}}class lt{constructor(e,i,n,t,o){this.vfx=e,this.position=new x.Vector3().copy(i),this.scale=n,this.intensity=t.intensity??1,this.veil=1,this.seed=o()*10,this.embers=t.embers!==!1,this.smoke=t.smoke!==!1,this.color=new x.Color(1,.5,.16),t.color!==void 0&&this.color.set(t.color),this.lightIntensity=t.lightIntensity??26*Math.pow(n,1.5),this.lightRange=t.lightDistance??13*Math.sqrt(n),this.flicker=1,this._eAcc=o(),this._sAcc=o(),this.light=null,t.light!==!1&&(this.light=new x.PointLight(this.color,0,this.lightRange,2),this.light.castShadow=!!t.shadow,t.shadow&&(this.light.shadow.mapSize.set(512,512),this.light.shadow.bias=-.004,this.light.shadow.radius=4),e.scene.add(this.light))}setIntensity(e){return this.intensity=Math.max(0,Math.min(1.5,e)),this}dispose(){this.light&&(this.vfx.scene.remove(this.light),this.light.dispose(),this.light=null);const e=this.vfx._fires.indexOf(this);e>=0&&this.vfx._fires.splice(e,1)}}class ut{constructor(e,i,n){this.vfx=e,this.rate=i.rate??34,this.size=i.size??1,this.intensity=0,this.color=new x.Color(1,.45,.12),i.color!==void 0&&this.color.set(i.color),this.lightIntensity=i.lightIntensity??7,this.has=!1,this._eAcc=0,this._t=n()*10,this.seed=n()*10,this.flicker=1,this.vx=0,this.vy=0,this.vz=0,this.pb=new x.Vector3,this.pt=new x.Vector3,this.mid=new x.Vector3,this.trail=e.createTrail({fire:!0,length:.26,widthFade:.15,fadeTime:.06}),this.light=null,i.light!==!1&&(this.light=new x.PointLight(this.color,0,i.lightDistance??7,2),e.scene.add(this.light))}update(e,i,n,t=1){this.intensity=t,this._t+=e,this.has||(this.pb.copy(i),this.pt.copy(n),this.mid.copy(i).lerp(n,.55),this.has=!0);const o=this.pb,p=this.pt,f=e>1e-5?1/e:0;if(e>0){const m=i.x+(n.x-i.x)*.55,a=i.y+(n.y-i.y)*.55,d=i.z+(n.z-i.z)*.55,z=Math.min(1,e*14);this.vx+=((m-this.mid.x)*f-this.vx)*z,this.vy+=((a-this.mid.y)*f-this.vy)*z,this.vz+=((d-this.mid.z)*f-this.vz)*z}const l=Math.hypot(this.vx,this.vy,this.vz);if(this.trail.setOpacity(Math.min(1,t)*Math.min(1,Math.max(0,(l-1.2)/4))),this.trail.update(e,i,n,t>.05),e>0&&t>.01)for(this._eAcc+=this.rate*t*this.vfx._q.mult*(.7+Math.min(2.5,l*.22))*e;this._eAcc>=1&&(this._eAcc-=1,!!this.vfx._bladeEmber(o,p,i,n,f,e)););o.copy(i),p.copy(n),this.mid.copy(i).lerp(n,.55),this.flicker=.85+.15*Math.sin(this._t*31)*Math.sin(this._t*17.3+1),this.light&&(this.light.position.copy(this.mid),this.light.intensity=this.lightIntensity*t*this.flicker)}dispose(){this.light&&(this.vfx.scene.remove(this.light),this.light.dispose(),this.light=null),this.trail.dispose();const e=this.vfx._weaponFires.indexOf(this);e>=0&&this.vfx._weaponFires.splice(e,1)}}export{lt as Fire,ct as FireSystem,ut as WeaponFire};
