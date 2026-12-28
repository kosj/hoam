import{wind as P}from"../../wind.js";import*as A from"three";import{FOG_VERT as R,SOFT_FRAG as E,instancedQuads as G,makeMaterial as W}from"./shared.js";const b=18,k=16,I=12,m=new A.Vector3,Z=new A.Vector3,$=`
in vec4 iPos;    // centre on the ground, width
in vec4 iShp;    // height, alpha, seed, kind (0 mist, 1 spindrift)
in vec4 iDir;    // drift direction xz, scroll, -
out vec2 vUv; flat out vec4 vS; out vec3 vL;
LIGHT_GLSL
${R}
void main() {
  vec2 c = position.xy; vec3 wp; vec3 n = iPos.xyz;
  if (iShp.w < 0.5) {                                  // a standing bank of mist facing the camera
    vec3 to = cameraPosition - n; to.y = 0.0; to = normalize(to + vec3(1e-4));
    wp = n + vec3(to.z, 0.0, -to.x) * (c.x * iPos.w) + vec3(0.0, (c.y + 0.42) * iShp.x, 0.0);
  } else {                                             // a low sheet along the wind, tilted a little towards the eye
    vec3 f = vec3(iDir.x, 0.0, iDir.y), s = vec3(-iDir.y, 0.0, iDir.x), to = cameraPosition - n;
    float sg = dot(s, to) > 0.0 ? 1.0 : -1.0;
    wp = n + f * (c.x * iPos.w) + (s * -sg * 0.90 + vec3(0.0, 0.22, 0.0)) * ((c.y + 0.5) * iShp.x);
  }
  vUv = c + 0.5; vS = vec4(iShp.y, iShp.z, iShp.w, iDir.z);
  vL = vfxLight(vec3(wp.x, wp.y + 0.3, wp.z)) * 2.6; vL /= 1.0 + 2.2 * max(vL.r, max(vL.g, vL.b));      // by a fire it glows, it does not flare
  vec4 mv = viewMatrix * vec4(wp, 1.0); fxFog(-mv.z); gl_Position = projectionMatrix * mv;
  if (iShp.y <= 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,j=`
uniform sampler2D uNoise; uniform float uTime;
in vec2 vUv; flat in vec4 vS; in vec3 vL;
${E}
void main() {
  vec2 c = vUv * 2.0 - 1.0; float a;
  if (vS.z < 0.5) {
    vec2 q = vUv * vec2(0.62, 0.30) + vec2(vS.y - vS.w * 0.11, vS.y * 1.7);
    float n = texture(uNoise, q + vec2(0.0, uTime * 0.006)).b * 0.6 + texture(uNoise, q * 2.3 + vec2(uTime * 0.011, -uTime * 0.009)).r * 0.4;
    float e = (1.0 - c.x * c.x) * smoothstep(0.0, 0.32, vUv.y) * pow(1.0 - vUv.y, 1.35);
    a = smoothstep(0.44, 0.72, n + e * 0.05) * e * soft(0.7);
  } else {                                             // long streaks racing down the wind, torn at the edges
    vec2 q = vec2(vUv.x * 0.80 - vS.w * 0.62, vUv.y * 0.62) + vS.y;
    float w = texture(uNoise, vec2(vUv.x * 0.5 - vS.w * 0.30, vS.y)).b - 0.5;
    float n = texture(uNoise, q + vec2(0.0, w * 0.30)).a, m = texture(uNoise, q * vec2(2.1, 2.6) + w * 0.4).g, g = texture(uNoise, vec2(vUv.x * 0.35 - vS.w * 0.4 + 0.3, vUv.y * 0.4 + vS.y)).b;
    float e = (1.0 - c.x * c.x) * smoothstep(0.0, 0.10, vUv.y) * pow(1.0 - vUv.y, 1.6);
    a = pow(clamp(n * 0.55 + m * 0.70 - 0.42, 0.0, 1.0), 1.5) * smoothstep(0.36, 0.72, g) * e * 1.7 * soft(0.22);
  }
  a = clamp(a * vS.x, 0.0, 1.0) * smoothstep(0.6, 2.2, vViewZ);          // never a veil right on the lens
  gl_FragColor = fogged(vec4(vL * vec3(0.84, 0.90, 1.0) * a, a));
}
`,B=`
in vec4 iPos;    // position, width
in vec4 iShp;    // height, strength, seed, kind (0 heat column, 1 shock ring)
out vec2 vUv; flat out vec3 vS;
${R}
void main() {
  vec2 c = position.xy; vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
  if (iShp.w < 0.5) {
    vec3 to = cameraPosition - iPos.xyz; to.y = 0.0; to = normalize(to + vec3(1e-4));
    mv = viewMatrix * vec4(iPos.xyz + vec3(to.z, 0.0, -to.x) * (c.x * iPos.w) + vec3(0.0, (c.y + 0.5) * iShp.x, 0.0), 1.0);
  } else mv.xy += c * iPos.w;
  vUv = c + 0.5; vS = iShp.yzw; fxFog(-mv.z); gl_Position = projectionMatrix * mv;
}
`,C=`
uniform sampler2D uNoise; uniform float uTime;
in vec2 vUv; flat in vec3 vS;
${E}
void main() {
  vec2 c = vUv * 2.0 - 1.0, o;
  if (vS.z < 0.5) {
    vec2 q = vUv * vec2(0.5, 0.7) + vS.y;
    o = vec2(texture(uNoise, q - vec2(0.0, uTime * 0.42)).r + texture(uNoise, q * 2.1 - vec2(0.1, uTime * 0.9)).g - 1.0, texture(uNoise, q + vec2(0.37, -uTime * 0.5)).g - 0.5);
    o *= (1.0 - c.x * c.x) * smoothstep(0.0, 0.25, vUv.y) * (1.0 - vUv.y) * vS.x;
  } else {
    float d = length(c), x = (d - 0.72) / 0.2;
    o = c / max(d, 1e-3) * exp(-x * x) * (1.0 - smoothstep(0.88, 1.0, d)) * vS.x;
  }
  o /= max(vViewZ * 0.25, 0.7);
  gl_FragColor = vec4(o * soft(0.3), 0.0, 0.0);
}
`;function N(S,n,h,o,t,c,r,s,i,e){const l=n*8;S[l]=h,S[l+1]=o,S[l+2]=t,S[l+3]=c,S[l+4]=r,S[l+5]=s,S[l+6]=i,S[l+7]=e}class Q{constructor(n,h){this.vfx=n;const o=n.U,t=W($.replace("LIGHT_GLSL",h),j,{uNoise:o.uNoise,uTime:o.uTime,...n.lightU,...n.softU});this.set=G(b+k,[["iPos",4],["iShp",4],["iDir",4]],t,n._ro+1),n._addMesh(this.set.mesh),n._registerSoft(t),this.sim=new Float32Array((b+k)*8);for(let r=0;r<b+k;r++)this.sim[r*8+3]=0;this.gust=0,this.scroll=0,this.mist=1,this.drift=1,this.first=!0;const c=W(B,C,{uNoise:o.uNoise,uTime:o.uTime,...n.softU},{add:!0});this.haze=G(16,[["iPos",4],["iShp",4]],c,0),n.distScene.add(this.haze.mesh),n._registerSoft(c,!0),this.shocks=new Float32Array(32),this.shockNext=0,this.eaveT=6,this.fall={x:0,y:0,z:0,dx:0,dz:0,t:-1}}shock(n,h,o,t,c,r){const s=(this.shockNext++&3)*8,i=this.shocks;i[s]=n,i[s+1]=h,i[s+2]=o,i[s+3]=0,i[s+4]=r,i[s+5]=t,i[s+6]=c}_hazeUpdate(n){const h=this.vfx,o=this.haze.data;let t=0;const c=h.camera.matrixWorld.elements;for(let s=0;h._soft&&s<h._fires.length&&t<8;s++){const i=h._fires[s];if(i.intensity<.05)continue;const e=i.position.x-c[12],l=i.position.z-c[14];e*e+l*l>400||e*-c[8]+l*-c[10]<-1||N(o,t++,i.position.x,i.position.y+.35*i.scale,i.position.z,1.25*i.scale,2.5*i.scale,.0085*i.intensity,i.seed,0)}for(let s=0;h._soft&&s<h._weaponFires.length&&t<11;s++){const i=h._weaponFires[s];i.has&&i.intensity>.05&&N(o,t++,i.mid.x,i.mid.y-.1,i.mid.z,1.5*i.size,1.3*i.size,.006*i.intensity,i.seed,0)}const r=this.shocks;for(let s=0;s<4;s++){const i=s*8;if(!(r[i+4]>0))continue;r[i+3]+=n;const e=r[i+3]/r[i+4];if(e>=1){r[i+4]=0;continue}N(o,t++,r[i],r[i+1],r[i+2],r[i+5]*(.25+.75*Math.sqrt(e)),0,r[i+6]*(1-e)*(1-e),0,1)}this.haze.commit(t)}update(n,h){const o=this.vfx;if(this._hazeUpdate(h),!o._soft){this.set.commit(0);return}const t=this.sim,c=this.set.data,r=o.camera.matrixWorld.elements,s=r[12],i=r[14],e=o.rnd,l=o._wind,a=Math.hypot(l.x,l.z)||1,f=l.x/a,x=l.z/a,d=o.quality!=="medium",u=d?b:10,p=d?k:8,w=.1+.12*Math.min(1,P.at(s,i))+.8*P.front(s,i);this.gust+=(w-this.gust)*Math.min(1,n*2.2),this.scroll=(this.scroll+n*(.5+1.1*this.gust))%1e3;let z=Math.hypot(r[8],r[10])||1;const _=-r[8]/z,T=-r[10]/z;for(let M=0;M<u+p;M++){const g=M<u,v=(g?M:b+M-u)*8,y=M*I;if(t[v+2]+=n,t[v+2]>=t[v+3]){const U=(e()-.5)*2.4,F=g?5+e()*20:3+e()*13,L=Math.cos(U),D=Math.sin(U);t[v]=s+(_*L-T*D)*F,t[v+1]=i+(T*L+_*D)*F,t[v+3]=g?9+e()*9:2.2+e()*2.6,t[v+2]=this.first?e()*t[v+3]:0,t[v+6]=e(),t[v+4]=g?7+e()*6:4.5+e()*4,t[v+5]=g?1+e()*.9:1.2+e()*1.3,t[v+7]=o._ground(t[v],t[v+1])}const q=g?.22:2.2+2.6*this.gust;if(t[v]+=f*q*n,t[v+1]+=x*q*n,!g){const U=o._ground(t[v]+f*1.5,t[v+1]+x*1.5);Math.abs(U-t[v+7])>.25?t[v+2]=Math.max(t[v+2],t[v+3]-.3):t[v+7]+=(U-t[v+7])*Math.min(1,n*6)}const H=t[v+2]/t[v+3],V=Math.sin(Math.PI*Math.min(1,H));c[y]=t[v],c[y+1]=t[v+7]+(g?.05:.03),c[y+2]=t[v+1],c[y+3]=t[v+4],c[y+4]=t[v+5],c[y+5]=V*(g?.75*this.mist:.6*this.gust*this.drift),c[y+6]=t[v+6],c[y+7]=g?0:1,c[y+8]=f,c[y+9]=x,c[y+10]=this.scroll,c[y+11]=0}this.first=!1,this.set.commit(u+p)}follow(n,h){if(!(h>0))return;const o=n.player;o&&this._actor(o,h,!0);const t=n.enemies;if(t)for(let c=0;c<t.length;c++)this._actor(t[c],h,!1);this._eaves(n,h)}_actor(n,h,o){const t=this.vfx,c=t.camera.matrixWorld.elements,r=n.pos.x,s=n.pos.z,i=r-c[12],e=s-c[14],l=i*i+e*e,a=n._fx||(n._fx={x:r,z:s,step:0,foot:1,effort:0,breath:1+t.rnd()*2,dead:!n.alive,fall:-1,phase:0}),f=r-a.x,x=s-a.z,d=Math.hypot(f,x);if(a.x=r,a.z=s,l>676||d>2){a.dead=!n.alive;return}const u=d/h;if(n.alive){a.dead=!1,a.fall=-1;const p=n.state==="attack"||n.state==="dodge"||n.state==="hit"||n.state==="deflect"?1:u>3.5?.8:0;if(a.effort+=(p-a.effort)*Math.min(1,h*(p>a.effort?.9:.12)),a.breath-=h,a.breath<=0&&l<196){a.phase=(a.phase+1)%(a.effort>.45?3:4),a.breath=a.phase?.09:(2.6-1.7*a.effort)*(.85+.3*t.rnd());const w=n.vyaw??n.yaw??0,z=Math.sin(w),_=Math.cos(w),T=n.isPlayer&&n.bones&&n.bones.Head;T?(T.getWorldPosition(m),m.y-=.03):(n.headPos(m),m.y-=.03),m.x+=z*.17,m.z+=_*.17,t.breath(m,Z.set(z,-.12,_),.5+.5*a.effort,f/h,x/h)}d>1e-4&&n.grounded!==!1&&(a.step+=d,a.step>(u>3?1.15:.72)&&(a.step=0,a.foot=-a.foot,l<225&&!(o&&n.sprinting)&&t.footstep(r+x/d*.11*a.foot,s-f/d*.11*a.foot,f/d,x/d,Math.min(1,.22+u*.11))))}else if(a.dead||(a.dead=!0,a.fall=0),a.fall>=0){a.fall+=h;const p=n.bones&&(n.bones.hips||n.bones.Hips),w=n.pos.y;let z=a.fall>1.15;p&&(p.getWorldPosition(m),m.y-w<.42&&(z=!0)),z&&(a.fall=-1,p||m.set(r,w,s),m.y=w,t.snowBurst(m,1.15))}}_eaves(n,h){const o=this.vfx,t=this.fall;if(o.quality==="low"||!o.eaves)return;if(P.k>0){const r=o.camera.matrixWorld.elements,s=P.front(r[12],r[14]);this.eaveT-=h*4*s;const i=this.sheets||(this.sheets=[{t:0,n:0},{t:0,n:0},{t:0,n:0}]);for(const e of i){if(e.t-=h,e.t>0){if(!e.on)continue;for(e.n+=h*26*e.k*Math.min(1,e.t/.5,(e.T-e.t)/.25);e.n>=1;){e.n--;const a=(o.rnd()-.5)*e.w;o.roofSmoke(e.x+e.dx*a,e.y,e.z+e.dz*a,e.k)}continue}e.on=!1,e.t=.1+.25*o.rnd();let l=1e9;for(let a=0;a<24;a++){const f=o.ridges[o.rnd()*o.ridges.length|0],x=.05+.9*o.rnd(),d=f[0]+(f[3]-f[0])*x,u=f[2]+(f[5]-f[2])*x,p=Math.hypot(d-r[12],u-r[14]),w=p*(.6+.8*o.rnd()),z=P.front(d,u);if(w>l||z<.25||p<5||p>40||(m.set(d,f[1],u).project(o.camera),m.z>1||Math.abs(m.x)>.95||m.y>1||m.y<-.6))continue;const _=Math.hypot(f[3]-f[0],f[5]-f[2])||1;l=w,e.x=d,e.y=f[1],e.z=u,e.dx=(f[3]-f[0])/_,e.dz=(f[5]-f[2])/_,e.w=Math.min(_,3+3*o.rnd()),e.k=Math.min(1.2,z),e.T=e.t=1.2+1.1*o.rnd(),e.n=0,e.on=!0}}}if(t.t>=0){if(t.t+=h,(t.t<.55?1:0)&&o.rnd()<.75&&o.eaveSnow(t.x+t.dx*(o.rnd()-.5)*t.w,t.y,t.z+t.dz*(o.rnd()-.5)*t.w),t.t>.62&&!t.hit){t.hit=!0;for(let s=0;s<2;s++){const i=(s-.5)*.5*t.w;m.set(t.x+t.dx*i,0,t.z+t.dz*i),m.y=o._ground(m.x,m.z),t.y-m.y<8&&o.snowBurst(m,.7)}}t.t>1.2&&(t.t=-1);return}if(this.eaveT-=h,this.eaveT>0)return;this.eaveT=7+o.rnd()*9;const c=o.camera.matrixWorld.elements;for(let r=0;r<6;r++){const s=o.eaves[o.rnd()*o.eaves.length|0],i=o.rnd(),e=s[0]+(s[3]-s[0])*i,l=s[2]+(s[5]-s[2])*i,a=e-c[12],f=l-c[14],x=Math.hypot(a,f);if(x<5||x>24||(a*-c[8]+f*-c[10])/x<.5)continue;const d=Math.hypot(s[3]-s[0],s[5]-s[2])||1;t.x=e,t.y=s[1],t.z=l,t.dx=(s[3]-s[0])/d,t.dz=(s[5]-s[2])/d,t.w=.9+o.rnd()*1.3,t.t=0,t.hit=!1;return}}}export{Q as AmbientFx};
