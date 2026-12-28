import*as S from"three";import{wind as Xt}from"../wind.js";import{EAVES as ee,RIDGES as se,FLIP_FRAG as ie,FOG_VERT as C0,FX as pt,SOFT_FRAG as q0,loadFxTextures as oe,makeMaterial as Jt,markUpload as ae,quadGeometry as k0,v2 as I0}from"./fx/shared.js";import{Fire as ne,FireSystem as re,WeaponFire as le}from"./fx/fire.js";import{Trail as he}from"./fx/trail.js";import{AmbientFx as ce}from"./fx/ambient.js";import{Strikes as fe}from"./fx/strike.js";const $=Math.PI*2,c0={low:{mult:.45,snow:1200,embers:60,glowCap:640,softCap:256},medium:{mult:.7,snow:2100,embers:110,glowCap:1024,softCap:384},high:{mult:1,snow:3200,embers:170,glowCap:1536,softCap:640},ultra:{mult:1.4,snow:5200,embers:256,glowCap:2048,softCap:896}},ue=2048,de=896,pe=5200,Bt=256,t0=64,f0=6,u0=4,e0=4,ve=24,Pt=4,jt=8,P0=2,Yt=Pt+jt+P0,d0=0,p0=1,v0=2,F0=3,I=4,E=5,B=6,vt=7,B0=8,V0=9,G0=10,E0=11,D=12,ot=13,lt=14,xt=15,Ft=16,R0=17,K=18,O=19,U0=20,O0=21,et=22,ht=23,F=24,T=25,N=26,Rt=27,R=28,V=29,G=30,at=31,q=32,s0=33,J=34,bt=35,W=36,Y=37,i0=38,o0=39,zt=40,m0=41,Ut=42,W0=43,St=44,Lt=1,ct=2,H0=4,D0=8,K0=16,Dt=32,me=64,T0=128,nt=256,N0=512,a0=1024,n0=2048,Oe=0,At=1,xe=2,We=3,we=4,_e=5,He=0,Ke=1,Tt=2,ge=3,$e=4,Ct=15,x0=16,$0=17,X0=18,r0=19,j0=32,Vt=33,mt=34,ye=40,Xe=48,je=50;let Zt=305441741;function M(){Zt=Zt+1831565813|0;let C=Math.imul(Zt^Zt>>>15,1|Zt);return C=C+Math.imul(C^C>>>7,61|C)^C,((C^C>>>14)>>>0)/4294967296}function p(C,e){return C+(e-C)*M()}let Z=0,st=0,Q=0,Gt=1,Et=0,Ot=0,w0=0,_0=0,g0=1,wt=1,_t=1,gt=1,ft=0,ut=0,dt=0,yt=1;const Me=new S.Vector2,Y0=new S.Color,y0=[1,1,1],be=(C,e,r,a)=>(l0(C,e,r,a),y0[0]=wt,y0[1]=_t,y0[2]=gt,y0),M0=new S.Vector3,Z0=new S.Vector3,Ye=new S.Vector3,b0=new S.Color,ze=[1,2,3,5,6],Se=[0,4,7];function z0(){const C=M()*2-1,e=M()*$,r=Math.sqrt(1-C*C);Z=r*Math.cos(e),st=C,Q=r*Math.sin(e)}function Wt(C,e,r){if(Math.abs(e)<.995){const a=1/Math.sqrt(r*r+C*C);Gt=-r*a,Et=0,Ot=C*a}else Gt=1,Et=0,Ot=0;w0=e*Ot-r*Et,_0=r*Gt-C*Ot,g0=C*Et-e*Gt}function qt(C,e,r,a){const t=1-M()*(1-a),h=Math.sqrt(Math.max(0,1-t*t)),s=M()*$,n=Math.cos(s)*h,o=Math.sin(s)*h;Z=C*t+Gt*n+w0*o,st=e*t+Et*n+_0*o,Q=r*t+Ot*n+g0*o}function l0(C,e,r,a){C==null?(wt=e,_t=r,gt=a):C.isColor?(wt=C.r,_t=C.g,gt=C.b):(b0.set(C),wt=b0.r,_t=b0.g,gt=b0.b)}function h0(C){return C=C<0?0:C>1?1:C,C*C*(3-2*C)}function j(C,e,r){return h0((r-C)/(e-C))}class Le{constructor(e,r){this.p=e;const a=e*e;this.g=new Float32Array(a*2);let t=r*2654435761>>>0;for(let h=0;h<a;h++){t=Math.imul(t^t>>>15,739982445)+2654435769>>>0,t=Math.imul(t^t>>>12,695872825)>>>0,t^=t>>>15;const s=(t>>>0)/4294967296*$;this.g[h*2]=Math.cos(s),this.g[h*2+1]=Math.sin(s)}}at(e,r){const a=this.p,t=this.g,h=Math.floor(e),s=Math.floor(r),n=e-h,o=r-s,u=(h%a+a)%a,c=(s%a+a)%a,f=(u+1)%a,i=(c+1)%a,l=(c*a+u)*2,v=(c*a+f)*2,x=(i*a+u)*2,m=(i*a+f)*2,d=t[l]*n+t[l+1]*o,_=t[v]*(n-1)+t[v+1]*o,w=t[x]*n+t[x+1]*(o-1),y=t[m]*(n-1)+t[m+1]*(o-1),g=n*n*n*(n*(n*6-15)+10),b=o*o*o*(o*(o*6-15)+10);return(d+(_-d)*g+(w+(y-w)*g-(d+(_-d)*g))*b)*1.5}}class Nt{constructor(e,r,a){this.f=e,this.o=[];for(let t=0;t<r;t++)this.o.push(new Le(e<<t,a+t*17+1))}at(e,r){let a=.5,t=0,h=0,s=this.f;for(let n=0;n<this.o.length;n++)t+=a*this.o[n].at(e*s,r*s),h+=a,a*=.5,s*=2;return t/h}}function Ae(){const e=new Uint8Array(262144),r=new Nt(4,4,3),a=new Nt(8,3,41),t=new Nt(2,3,77),h=new Nt(6,3,113);for(let n=0;n<256;n++)for(let o=0;o<256;o++){const u=(o+.5)/256,c=(n+.5)/256,f=(n*256+o)*4;e[f]=Math.max(0,Math.min(255,(.5+r.at(u,c)*.95)*255)),e[f+1]=Math.max(0,Math.min(255,(.5+a.at(u,c)*.95)*255)),e[f+2]=Math.max(0,Math.min(255,(.5+t.at(u,c)*.95)*255)),e[f+3]=Math.max(0,Math.min(255,(1-Math.abs(h.at(u,c))*2.2)*255))}const s=new S.DataTexture(e,256,256,S.RGBAFormat,S.UnsignedByteType);return s.wrapS=s.wrapT=S.RepeatWrapping,s.magFilter=S.LinearFilter,s.minFilter=S.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.colorSpace=S.NoColorSpace,s.needsUpdate=!0,s}function Ce(){const a=new Uint8Array(1048576),t=new Nt(3,4,201),h=new Nt(5,4,307),s=new Nt(4,3,409),n=new Nt(16,2,503);let o=0,u=0;const c=[];for(let l=0;l<4;l++){const v={bx:[0],by:[0],br:[p(.13,.17)],lx:[],ly:[],lw:[],dx:[],dy:[],dr:[],ox:M()*7,oy:M()*7},x=3+(M()*3|0);for(let d=0;d<x;d++){const _=M()*$,w=p(.07,.17);v.bx.push(Math.cos(_)*w),v.by.push(Math.sin(_)*w),v.br.push(p(.06,.12))}const m=3+(M()*3|0);for(let d=0;d<m;d++){const _=M()*$,w=p(.27,.42);v.lx.push(Math.cos(_)*w),v.ly.push(Math.sin(_)*w),v.lw.push(p(.008,.016))}for(let d=0;d<12;d++){const _=M()*$,w=p(.24,.44);v.dx.push(Math.cos(_)*w),v.dy.push(Math.sin(_)*w),v.dr.push(p(.008,.026))}c.push(v)}const f=(l,v,x)=>{const m=v-.5,d=x-.5,_=Math.sqrt(m*m+d*d)*2;switch(l){case 0:{const w=Math.max(0,1-_*_);o=Math.exp(-_*_*4.5)*w*w,u=Math.exp(-_*_*30);break}case 1:{const w=Math.max(0,1-_*_);o=Math.min(1,.4*Math.exp(-_*_*5)*w*w+Math.exp(-_*_*60)),u=Math.exp(-_*_*130);break}case 2:{const w=.5*(.22+.78*Math.pow(v,.7)),y=Math.abs(d)/w,g=Math.pow(v,.9)*(1-j(.88,1,v));o=Math.exp(-y*y*3.2)*(1-j(.7,1,y))*g,u=Math.exp(-y*y*14)*Math.pow(v,3)*(1-j(.8,.98,v));break}case 3:{const w=Math.sqrt(((v-.7)/.26)**2+(d/.36)**2),y=1-j(.78,1,w),g=.34*Math.pow(Math.min(1,v/.7),1.5),b=v<.7?(1-j(g*.6,g+1e-4,Math.abs(d)))*j(.02,.22,v):0;o=Math.max(y,b),u=Math.exp(-(((v-.74)/.07)**2+((x-.62)/.06)**2));break}case 4:case 5:case 6:{const w=l*1.37,y=t.at(v*.9+w,x*.9+w*.6),g=h.at(v*.8-w,x*.8+w);let b=(1-_)*1.35+y*1-.22;b=h0(b),o=Math.pow(b,1.6)*(1-j(.75,1,_)),u=Math.max(0,Math.min(1,.58+d*.7+g*.55));break}case 7:case 14:{const w=l*.73,y=h.at(v*.55+w,x*.55-w),g=t.at(v*.8+w,x*.8+w);let b=(1-_)*1.7+y*1+g*.4-.4;b=h0(b);const z=Math.max(0,1-_*_);o=Math.pow(b,1.4)*z,u=h0((1-_)*1.9+y*.9-.95);break}case 8:case 9:case 10:case 11:{const w=c[l-8];let y=0;for(let z=0;z<w.bx.length;z++){const P=((m-w.bx[z])**2+(d-w.by[z])**2)/(w.br[z]*w.br[z]);y+=Math.exp(-P*1.1)}y+=s.at(v*1.6+w.ox,x*1.6+w.oy)*.22+n.at(v*.5+w.oy,x*.5)*.06;let g=j(.42,.52,y),b=Math.min(1,Math.max(0,(y-.45)*1.1))*g;for(let z=0;z<w.lx.length;z++){const P=w.lx[z],k=w.ly[z],tt=P*P+k*k;let H=(m*P+d*k)/tt;H=H<0?0:H>1?1:H;const L=Math.sqrt((m-P*H)**2+(d-k*H)**2),A=w.lw[z]*(.45+.9*(1-H)+(H>.9?1.6:0)),U=1-j(A-.008,A,L);U>g&&(g=U,b=Math.max(b,.4*U))}for(let z=0;z<w.dx.length;z++){const P=Math.sqrt((m-w.dx[z])**2+(d-w.dy[z])**2),k=1-j(w.dr[z]-.009,w.dr[z],P);k>g&&(g=k,b=Math.max(b,.45*k))}o=g,u=b;break}case 12:{const w=Math.pow(Math.max(0,4*v*(1-v)),.42)*(.6+.4*j(0,.55,v)),y=.44*w*(.8+.2*t.at(v*1.7,.31)),g=Math.abs(d)/Math.max(y,1e-4),b=.55+.45*j(-.25,.2,n.at(v*.16+.2,x*1.7)),z=1-j(.35,.9,v)*j(.1,-.3,n.at(v*.3,x*2.3+.5));o=(1-j(.5,1,g))*b*z*j(0,.03,v)*(1-j(.97,1,v)),u=Math.exp(-g*g*10)*w;break}case 13:{const w=_*.5,y=Math.atan2(d,m),g=.5+h.at(Math.cos(y)*.9+3.3,Math.sin(y)*.9+1.1)*1.1,b=.09+.365*Math.pow(Math.max(0,Math.min(1,g)),2);let z=1-j(b*.72,b,w);const P=j(.28,.42,n.at(v*.9,x*.9))*(1-j(.3,.46,w))*j(.1,.2,w);z=Math.max(z,P*.9),o=z,u=Math.max(0,1-w/b);break}case 15:{const g=m*.8-d*.6,b=m*.6+d*.8,z=Math.abs(g)*1.5+Math.abs(b)*.95+t.at(v*.6,x*.6)*.07;o=1-j(.27,.34,z),u=Math.max(0,Math.min(1,.6+d*1.6));break}default:o=0,u=0}};for(let l=0;l<16;l++){const v=l%4*128,x=(l/4|0)*128;for(let m=0;m<128;m++)for(let d=0;d<128;d++){const _=(d+.5)/128,w=(m+.5)/128;f(l,_,w);const y=Math.min(d,m,127-d,127-m),g=y<3?y/3:1,b=((x+m)*512+v+d)*4;a[b]=Math.sqrt(Math.max(0,Math.min(1,o*g)))*255,a[b+1]=Math.sqrt(Math.max(0,Math.min(1,u*g)))*255,a[b+2]=0,a[b+3]=255}}const i=new S.DataTexture(a,512,512,S.RGBAFormat,S.UnsignedByteType);return i.wrapS=i.wrapT=S.ClampToEdgeWrapping,i.magFilter=S.LinearFilter,i.minFilter=S.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.colorSpace=S.NoColorSpace,i.needsUpdate=!0,i}const S0=`
uniform vec3 uAmbient;
uniform vec3 uMoon;
uniform vec4 uPLPos[${Yt}];
uniform vec3 uPLCol[${Yt}];
vec3 vfxLight(vec3 wp) {
  vec3 L = uAmbient + uMoon * 0.5;
  for (int i = 0; i < ${Yt}; i++) {
    vec3 d = uPLPos[i].xyz - wp;
    float d2 = dot(d, d);
    float q = d2 * uPLPos[i].w;
    float win = clamp(1.0 - q * q, 0.0, 1.0);
    L += uPLCol[i] * (win * win / (d2 + 0.3));
  }
  return L * 0.31831;
}
`,qe=`
uniform vec3 uMoonDir;
void vfxLight4(vec3 wp, vec3 R, vec3 U, out vec3 lr, out vec3 ll, out vec3 lt, out vec3 lb) {
  vec3 a = uAmbient * 0.5; float mr = dot(uMoonDir, R), mu = dot(uMoonDir, U);
  lr = a * 0.5 + uMoon * max(mr, 0.0); ll = a * 0.5 + uMoon * max(-mr, 0.0); lt = a + uMoon * (max(mu, 0.0) + 0.15); lb = a * 0.6 + uMoon * max(-mu, 0.0);
  for (int i = 0; i < ${Yt}; i++) {
    vec3 d = uPLPos[i].xyz - wp; float d2 = dot(d, d), q = d2 * uPLPos[i].w, win = clamp(1.0 - q * q, 0.0, 1.0);
    vec3 E = uPLCol[i] * (win * win / (d2 + 0.3)); d /= sqrt(d2 + 0.05); float r = dot(d, R), u = dot(d, U);
    lr += E * max(r, 0.0); ll += E * max(-r, 0.0); lt += E * (max(u, 0.0) + 0.1); lb += E * (max(-u, 0.0) + 0.1);
  }
  // powder beside a brazier is bright, not a white cut-out: the more light there is on it, the less each further bit adds
  const vec3 Y = vec3(0.30, 0.50, 0.20); float k = 0.31831 * 1.30 / (1.0 + 2.0 * 0.31831 * max(max(dot(lr, Y), dot(ll, Y)), max(dot(lt, Y), dot(lb, Y))));
  lr *= k; ll *= k; lt *= k; lb *= k;
}
`,Q0=`
in vec4 iPosSize;
in vec4 iVelLen;
in vec4 iColor;
in vec4 iShape;   // shape id, rotation, mode, param
uniform float uViewH;
out vec2 vUv;
out vec4 vColor;
flat out vec4 vShape;
${C0}
#ifdef LIT
uniform float uLitGain;
flat out vec3 vLr; flat out vec3 vLl; flat out vec3 vLt; flat out vec3 vLb;
${S0}
${qe}
#endif
void main() {
  float size = iPosSize.w;
  float mode = iShape.z;
  vec2 c = position.xy;
  vec4 mv = viewMatrix * vec4(iPosSize.xyz, 1.0);
  float dist = max(-mv.z, 0.01);
  float pix = 2.0 * dist / (projectionMatrix[1][1] * uViewH);   // world size of one pixel at this depth
  float fade = smoothstep(0.12, 0.5, -mv.z);
  vec3 vp;
  vUv = c + 0.5;
  if (mode < 0.5) {                        // camera-facing billboard, iVelLen.w = aspect
    float w = max(size, pix * 1.4);
    fade *= (size * size) / (w * w);
    float cs = cos(iShape.y), sn = sin(iShape.y);
    vec2 q = vec2(c.x * iVelLen.w, c.y) * w;
    vp = mv.xyz + vec3(q.x * cs - q.y * sn, q.x * sn + q.y * cs, 0.0);
  } else if (mode > 3.5) {                 // flipbook sprites
    vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), U = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float mir = iShape.w > 1.5 ? -1.0 : 1.0;
    if (mode < 4.5) {                      // standing on the ground, turned to the camera; iVelLen.w = aspect
      vec3 wp = iPosSize.xyz + R * (c.x * size * iVelLen.w) + vec3(0.0, (c.y + 0.5) * size, 0.0);
      vp = (viewMatrix * vec4(wp, 1.0)).xyz; R *= mir;
    } else {                               // thrown from a point along iVelLen.xyz; the sheet always falls downwards
      vec3 dv = mat3(viewMatrix) * normalize(iVelLen.xyz + vec3(1e-5)); float l = length(dv.xy);
      vec2 ax = l > 0.02 ? dv.xy / l : vec2(1.0, 0.0), sd = vec2(-ax.y, ax.x) * (ax.x < 0.0 ? -1.0 : 1.0);
      vp = mv.xyz + vec3(ax * ((c.x + 0.44) * size * clamp(l, 0.45, 1.0)) + sd * ((c.y - 0.02) * size), 0.0) + vec3(0.0, 0.0, dv.z * (c.x + 0.44) * size * 0.5);
      vec3 R0 = R; R = R0 * ax.x + U * ax.y; U = R0 * sd.x + U * sd.y;
    }
    if (iShape.w > 1.5) vUv.x = 1.0 - vUv.x;
#ifdef LIT
    vfxLight4(iPosSize.xyz + vec3(0.0, size * 0.25, 0.0), R, U, vLr, vLl, vLt, vLb);
#endif
  } else if (mode < 1.5 || mode > 2.5) {   // stretched along a world direction (1: trailing behind the head, 3: centred)
    vec3 dw = iVelLen.xyz;
    float dl = length(dw);
    vec3 dv = dl > 1e-6 ? mat3(viewMatrix) * (dw / dl) : vec3(0.0, 1.0, 0.0);
    float len = iVelLen.w;
    vec3 headV = mv.xyz + (mode > 2.5 ? dv * len * 0.5 : vec3(0.0));
    vec3 tailV = headV - dv * len;
    vec2 a = headV.xy / max(-headV.z, 0.01) - tailV.xy / max(-tailV.z, 0.01);
    float al = length(a);
    vec2 axis = al > 1e-6 ? a / al : vec2(0.0, 1.0);
    vec2 side = vec2(-axis.y, axis.x);
    float w = max(size, pix * 1.4);
    fade *= size / w * smoothstep(0.5, 1.8, min(-headV.z, -tailV.z));      // (a spark that flies past the lens became a shaft of fire as tall as a man)
    float t = c.y + 0.5;
    vp = mix(tailV, headV, t) + vec3(side * c.x * w + axis * (t - 0.5) * w, 0.0);
    vUv = vec2(t, c.x + 0.5);
  } else {                                 // flat on the ground (normal +Y)
    float cs = cos(iShape.y), sn = sin(iShape.y);
    vec2 q = c * size;
    vec3 wp = iPosSize.xyz + vec3(q.x * cs - q.y * sn, 0.0, q.x * sn + q.y * cs);
    vp = (viewMatrix * vec4(wp, 1.0)).xyz;
  }
  vColor = vec4(iColor.rgb, iColor.a * fade);
#ifdef LIT
  if (iShape.x < 31.5) { vec3 lg = vfxLight(iPosSize.xyz) * uLitGain; if (abs(iShape.x - 3.0) < 0.5) lg = mix(vec3(dot(lg, vec3(0.333))), lg, 0.5) / (0.75 + 0.55 * dot(lg, vec3(0.333)));      // (blood right beside the light of a blow is wet and dark, it does not glow)
    vColor.rgb *= lg + vec3(iShape.w); vLr = vLl = vLt = vLb = vec3(0.0); } else vColor.rgb *= uLitGain * (iShape.x > 39.5 ? 1.0 : 0.80);
#endif
  vShape = vec4(iShape.x, iShape.w, iPosSize.x + iPosSize.z, size);
  fxFog(-vp.z);
  gl_Position = projectionMatrix * vec4(vp, 1.0);
  if (vColor.a <= 0.0005 || size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,J0=`
uniform sampler2D uAtlas;
uniform sampler2D uNoise;
in vec2 vUv;
in vec4 vColor;
flat in vec4 vShape;
${q0}
#ifdef LIT
uniform sampler2D uPuff; uniform sampler2D uPuffMv; uniform sampler2D uBlood; uniform sampler2D uBloodMv;
flat in vec3 vLr; flat in vec3 vLl; flat in vec3 vLt; flat in vec3 vLb;
${ie}
vec4 flipSprite(float shape, float t) {
  t = clamp(t > 1.5 ? t - 2.0 : t, 0.0, 1.0);
  if (shape < 39.5) {                      // powder and smoke: 0 kick, 1 land, 2 wisp
    vec2 part = shape < 32.5 ? vec2(${pt.puff.parts[0][0]}.0, ${pt.puff.parts[0][1]}.0) : shape < 33.5 ? vec2(${pt.puff.parts[1][0]}.0, ${pt.puff.parts[1][1]}.0) : vec2(${pt.puff.parts[2][0]}.0, ${pt.puff.parts[2][1]}.0);
    float fr = t * (part.y - 1.001), f0 = floor(fr);
    vec4 q = flip(uPuff, uPuffMv, vUv, part.x + f0, part.x + min(f0 + 1.0, part.y - 1.0), fr - f0, ${I0(pt.puff.grid)}, ${pt.puff.mv});
    float n = texture(uNoise, vUv * 1.7 + vShape.z).g * 0.6 + texture(uNoise, vUv * 5.3 - vShape.z).r * 0.4, a = q.g * q.g, er = 0.10 + 0.42 * t;
    a = clamp((a * mix(0.45, 1.5, n) - er * (1.0 - a)) / (1.0 - er * 0.5), 0.0, 1.0);            // thins out along its own texture instead of just fading
    vec3 L = vLt * (0.40 + 0.95 * q.r) + vLb * (0.90 - 0.75 * q.r) + (vLr * clamp(q.b * 1.6 - 0.35, 0.0, 1.2) + vLl * clamp(1.25 - q.b * 1.6, 0.0, 1.2)) * 0.8;
    // no flat foot: the sprite sinks into the snow along an uneven line
    if (shape < 33.5) a *= smoothstep(0.0, 0.14, vUv.y - 0.12 * texture(uNoise, vec2(vUv.x * 0.9 + vShape.z, 0.3)).r);
    a = clamp(a * vColor.a, 0.0, 1.0) * soft(shape < 33.5 ? 0.06 : 0.25 * vShape.w);
    return vec4(vColor.rgb * L * a, a);
  }
  vec2 part = shape < 40.5 ? vec2(0.0, 24.0) : vec2(24.0, 24.0);
  float fr = t * (part.y - 1.001), f0 = floor(fr);
  vec4 q = flip(uBlood, uBloodMv, vUv, part.x + f0, part.x + min(f0 + 1.0, part.y - 1.0), fr - f0, ${I0(pt.blood.grid)}, ${pt.blood.mv});
  // It leaves as a sheet and is droplets a moment later: the film tears along its own noise, thin parts first.
  float tear = texture(uNoise, vUv * 2.3 + vShape.z).r * 0.6 + texture(uNoise, vUv * 6.1 - vShape.z * 1.7).g * 0.4;
  float h = q.g * q.g * mix(1.0, 0.45 + 1.1 * tear, 0.55 + 0.45 * t), w = max(fwidth(h) * 1.2, 0.055), th = 0.09 + 0.36 * t * t;
  float thick = smoothstep(th, th + 0.34, h), a = smoothstep(th - w, th + w, h) * mix(0.42, 0.97, thick) * (1.0 - 0.5 * t * t) * vColor.a * soft(0.08);      // a film is a veil, only strands are solid
  vec2 n = clamp((q.rb * 2.0 - 1.004) * 1.5, -1.0, 1.0); float nz = sqrt(max(0.0, 1.0 - dot(n, n) * 0.8));
  vec3 L = vLr * max(n.x + 0.25, 0.0) + vLl * max(0.25 - n.x, 0.0) + vLt * max(n.y + 0.3, 0.0) + vLb * max(0.3 - n.y, 0.0) + (vLt + vLb + vLr + vLl) * 0.25 * nz;
  L = mix(vec3(dot(L, vec3(0.30, 0.45, 0.25))), L, 0.45); L *= 1.15 / (0.42 + dot(L, vec3(0.45)));   // neither black in the moon nor glowing by a fire, but the side away from the light stays dark
  vec3 alb = mix(vec3(0.175, 0.0045, 0.0045), vec3(0.070, 0.0018, 0.0022), thick);      // light passes through a film: it is the thin parts that are red
  // wet: every lamp leaves a small hard spark on the strands that face it
  vec3 gl = vLt * pow(max(n.y * 0.72 + nz * 0.55, 0.0), 26.0) + (vLr * pow(max(n.x * 0.80 + nz * 0.48, 0.0), 30.0) + vLl * pow(max(nz * 0.48 - n.x * 0.80, 0.0), 30.0)) * 0.8;
  return vec4((alb * vColor.rgb * L + min(gl * 0.42, vec3(0.8)) * (0.15 + 0.85 * thick)) * a, a);
}
#else
uniform sampler2D uInk;
// Finishing stroke in ink: it is written from one end to the other in a few hundredths of a second, black with a line of
// light only where the tip of the brush is, then the thin, dry parts go first.
vec4 inkSprite(float shape, float t) {
  bool mir = t > 1.5; t = clamp(mir ? t - 2.0 : t, 0.0, 1.0);
  float i = mod(shape, 2.0); vec2 uv = shape < 49.5 ? vec2(vUv.x, (i + 1.0 - vUv.y) * 0.25) : vec2((i + vUv.x) * 0.5, 0.5 + (1.0 - vUv.y) * 0.5);
  vec3 q = texture(uInk, uv).rgb; float front = shape < 49.5 ? t * 3.6 : 0.25 + t * 4.0;
  float on = 1.0 - smoothstep(front - 0.05, front, q.b), th = 0.10 + 0.90 * smoothstep(0.22, 1.0, t);
  float cov = smoothstep(th * 0.95, th * 0.95 + 0.25, q.g * (0.35 + 0.65 * q.r) + 0.2 * q.g) * on * vColor.a;
  float tip = exp(-pow((q.b - front) * 15.0, 2.0)) * q.g * step(t, 0.42) * (shape < 49.5 ? 1.0 : 0.0);
  return vec4(vec3(0.004, 0.004, 0.006) * cov + vColor.rgb * tip * vColor.a, cov * 0.96);
}
#endif
float lor(float x) { return 1.0 / (1.0 + x * x); }
void main() {
  float shape = vShape.x;
  float a, g = 0.0, occ = 0.0;
#ifdef LIT
  if (shape > 31.5) { gl_FragColor = fogged(flipSprite(shape, vShape.y)); return; }
#else
  if (shape > 31.5) { gl_FragColor = fogged(inkSprite(shape, vShape.y)); return; }
#endif
  if (shape < 15.5) {
    float col = mod(shape, 4.0), row = floor(shape * 0.25);
    vec2 uv = (vec2(col, row) + clamp(vUv, 0.004, 0.996)) * 0.25;
    vec4 t = texture(uAtlas, uv);
    a = t.r * t.r; g = t.g * t.g;
    occ = vShape.y;
  } else {
    vec2 p = vUv * 2.0 - 1.0;
    vec2 q = abs(p);
    float d = length(p);
    float win = max(0.0, 1.0 - d);
    if (shape < 16.5) {                    // 4-point star flare
      float sx = lor(q.y * 110.0 * (1.0 + 2.0 * q.x)) * pow(max(0.0, 1.0 - q.x), 2.0);
      float sy = lor(q.x * 90.0 * (1.0 + 3.0 * q.y)) * pow(max(0.0, 1.0 - q.y * 2.4), 2.2) * 0.55;
      a = (sx + sy) * 0.95 * smoothstep(0.0, 0.25, win) + exp(-d * d * 190.0) * 1.3;
      g = exp(-d * d * 160.0) + (sx + sy) * 0.25;
    } else if (shape < 17.5) {             // shock ring, vShape.y = relative thickness
      float th = clamp(vShape.y, 0.004, 0.4);
      float r0 = 0.92 - th * 1.6;
      float x = (d - r0) / th;
      float n = textureLod(uNoise, vec2(atan(p.y, p.x) * 0.31831 + vShape.z, vShape.z * 0.37), 0.0).r;
      a = exp(-x * x) * mix(1.0, mix(0.5, 1.4, n), smoothstep(0.12, 0.03, th)) + 0.2 * pow(clamp(d / r0, 0.0, 1.0), 6.0) * step(d, r0);
      a *= 1.0 - smoothstep(0.93, 1.0, d);
    } else if (shape < 18.5) {             // danger glint: a long thin streak, upright for a thrust, level for a sweep (vShape.y 1 / 2), with a short bar across it
      float lie = step(1.5, vShape.y);
      float sx = lor(q.y * 95.0 * (1.0 + 5.0 * q.x)) * pow(max(0.0, 1.0 - q.x * mix(3.4, 1.0, lie)), 1.5);
      float sy = lor(q.x * 95.0 * (1.0 + 5.0 * q.y)) * pow(max(0.0, 1.0 - q.y * mix(1.0, 3.4, lie)), 1.5);
      vec2 r = abs(vec2(p.x + p.y, p.x - p.y)) * 0.7071;
      float dx = lor(r.y * 150.0) * pow(max(0.0, 1.0 - r.x * 2.6), 2.0);
      float dy = lor(r.x * 150.0) * pow(max(0.0, 1.0 - r.y * 2.6), 2.0);
      a = (sx + sy + (dx + dy) * 0.45) * smoothstep(0.0, 0.2, win) + exp(-d * d * 110.0) * 2.2 + 0.01 / (d * d + 0.03) * win * win;
      g = exp(-d * d * 220.0) * 1.5 + (sx + sy) * 0.5;
    } else {                               // smooth glow (no texture -> no banding at HDR intensities)
      float w2 = max(0.0, 1.0 - d * d);
      a = exp(-d * d * 4.5) * w2 * w2;
      g = exp(-d * d * 36.0) * 0.6;
    }
  }
#ifdef LIT
  float al = clamp(a * vColor.a, 0.0, 1.0);
  al *= soft(0.05 + 0.25 * vShape.w);
  vec3 lc = vColor.rgb * mix(0.5, 1.0, g); if (shape > 2.5 && shape < 3.5) lc += vec3(vColor.r) * (1.6 * g * g * g);      // a drop is wet: its core mirrors the light it is lit by
  gl_FragColor = fogged(vec4(lc * al, al));
#else
  // emissive: additive by default; atlas shapes may set param (0..1) to also occlude what is behind them (ink)
  float m = max(vColor.r, max(vColor.g, vColor.b));
  gl_FragColor = fogged(vec4((vColor.rgb * a + vec3(m) * g * 0.45) * vColor.a, clamp(a * vColor.a, 0.0, 1.0) * occ) * soft(0.05 + 0.2 * vShape.w));
#endif
}
`,ke=`
in vec4 iPosRot;    // xyz, rotation
in vec4 iSizeTile;  // size x, size z, tile, alpha
in vec4 iNormal;    // normal xyz, how much snow there is to soak (0..1)
in vec4 iAge;       // seconds since it landed, seed, -, -
out vec2 vUv;
out vec3 vL;
out vec3 vWp;
flat out vec4 vD;
${S0}
void main() {
  vec3 n = normalize(iNormal.xyz);
  vec3 t = normalize(cross(vec3(0.0, 0.0, 1.0), n));
  vec3 b = cross(n, t);
  float cs = cos(iPosRot.w), sn = sin(iPosRot.w);
  vec2 q = position.xy * iSizeTile.xy;
  q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs);
  vec3 wp = iPosRot.xyz + t * q.x + b * q.y + n * 0.036;                  // the paving slabs stand up to 3.5 cm above the walking surface
  vUv = position.xy + 0.5; vWp = wp;
  vD = vec4(iSizeTile.z, iSizeTile.w, iAge.x, iNormal.w);
  vL = vfxLight(iPosRot.xyz + n * 0.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (iSizeTile.w <= 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,Pe=`
uniform sampler2D uStains;    // 4 x 2 stains: R soak, G wet, B depth
in vec2 vUv;
in vec3 vL;
in vec3 vWp;
flat in vec4 vD;
float dcH(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.3); return fract((p.x + p.y) * p.x); }
float dcN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(dcH(i), dcH(i + vec2(1.0, 0.0)), f.x), mix(dcH(i + vec2(0.0, 1.0)), dcH(i + 1.0), f.x), f.y); }
void main() {
  vec3 q = texture(uStains, (vec2(mod(vD.x, 4.0), floor(vD.x * 0.25)) + clamp(vUv, 0.004, 0.996)) / vec2(4.0, 2.0)).rgb;
  float age = vD.z, dry = smoothstep(2.0, 11.0, age), sink = 1.0 - exp(-age * 0.55);
  // lands as a shape that is all there at once, pools a little, then the snow drinks it: the core sinks in and turns
  // brown-black, a paler ragged halo creeps outwards.
  // The ground has a grain: where the film is thin the high spots of the stone stay clear, and its edge follows them. It is never one flat colour cut out with scissors.
  float g1 = dcN(vWp.xz * 62.0), g2 = dcN(vWp.xz * 210.0 + 7.0), g0 = dcN(vWp.xz * 17.0 + 3.0), px = length(fwidth(vWp.xz)), fine = 1.0 - smoothstep(0.006, 0.020, px), rough = mix(0.5, 0.45 * g1 + 0.35 * g2 + 0.20 * g0, fine);
  float spread = smoothstep(0.0, 0.10, age), body = q.g - (rough - 0.40) * 0.42 * (1.0 - 0.75 * q.b), core = smoothstep(0.5 - 0.42 * spread, 0.62 - 0.30 * spread, body);
  float halo = smoothstep(0.62 - 0.50 * sink, 0.95 - 0.42 * sink, q.r) * vD.w;
  vec3 wet = mix(vec3(0.135, 0.0045, 0.005), vec3(0.055, 0.0015, 0.002), q.b), old = mix(vec3(0.066, 0.010, 0.008), vec3(0.034, 0.006, 0.005), q.b);
  float film = clamp(0.35 + 0.85 * q.b + 0.5 * (0.5 - rough), 0.0, 1.0);      // deep it is nearly black, drawn out thin the ground shows through it
  vec3 c = mix(wet, old, dry) * mix(1.25, 0.55, film); float ca = core * mix(0.95, 0.80, dry) * mix(0.62, 1.0, film), ha = halo * mix(0.42, 0.30, dry) * (1.0 - core);
  vec3 hc = mix(vec3(0.20, 0.012, 0.012), vec3(0.11, 0.020, 0.016), dry);
  float a = (ca + ha) * vD.y;
  // At rest it is dark red, never black: a floor of light under it; and a flash of sparks near by does not make it leap up.
  vec3 L = vL / (1.0 + 0.55 * max(vL.r, max(vL.g, vL.b))); L = max(L * 1.25, vec3(0.30, 0.20, 0.22));
  // Wet, it mirrors the sky.
  vec3 V = normalize(cameraPosition - vWp), N = normalize(vec3((g1 - 0.5) * 0.30 * fine, 1.0, (g0 - 0.5) * 0.30)); float gl = pow(max(dot(N, normalize(V + vec3(-0.30, 0.86, 0.40))), 0.0), 70.0) * 0.55 + 0.10 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
  gl_FragColor = vec4(((c * ca + hc * ha) * 1.9 + vec3(0.62, 0.74, 0.95) * gl * ca * film * (1.0 - 0.9 * dry) * 0.5) * L * vD.y, a);
}
`,Fe=`
in vec4 iPosR;
in vec4 iQuat;
in vec4 iColor;
in vec4 iAnim;   // t (0..1), seed
out vec2 vUv;
out vec4 vColor;
flat out vec2 vAnim;
${C0}
void main() {
  float t = iAnim.x;
  vec3 p = position * iPosR.w * (1.0 + 0.12 * t);
  vec4 q = iQuat;
  p = p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p);
  vUv = uv;
  vColor = iColor;
  vAnim = iAnim.xy;
  vec4 mv = viewMatrix * vec4(p + iPosR.xyz, 1.0); fxFog(-mv.z);
  gl_Position = projectionMatrix * mv;
}
`,Re=`
uniform sampler2D uNoise;
in vec2 vUv;
in vec4 vColor;
flat in vec2 vAnim;
${q0}
void main() {
  float u = vUv.x, v = vUv.y, t = vAnim.x;
  float head = (1.0 - (1.0 - t) * (1.0 - t)) * 1.5;        // wipe front, ease-out
  float front = 1.0 - smoothstep(head - 0.07, head, u);
  float trail = clamp(1.0 - (head - u) / 0.85, 0.0, 1.0);
  float taper = pow(max(sin(3.14159 * clamp(u, 0.0, 1.0)), 0.0), 0.75);
  float vv = clamp((v - (1.0 - taper)) / max(taper, 1e-3), 0.0, 1.0);   // 0 inner edge of the crescent .. 1 outer edge
  float n = texture(uNoise, vec2(u * 0.9 + vAnim.y, v * 1.7 + vAnim.y * 0.3)).r;
  float body = pow(vv, 2.6) * mix(0.4, 1.25, n);
  float rim = exp(-pow((1.0 - v) * 20.0, 2.0)) * smoothstep(0.0, 0.2, taper);
  float edge = smoothstep(0.0, 0.03, 1.0 - v);
  float a = (body * 0.7 + rim) * front * trail * trail * edge * (1.0 - t * t) * vColor.a;
  float m = max(vColor.r, max(vColor.g, vColor.b));
  gl_FragColor = fogged(vec4(vColor.rgb * a + vec3(m) * rim * front * trail * trail * trail * edge * (1.0 - t) * 0.6 * vColor.a, 0.0) * soft(0.1));
}
`,Ue=`
in vec4 iSeed;   // xyz position in the unit box, w random
in vec4 iRnd;    // three randoms, kind (0 snow, 1 ember)
uniform vec3 uCam;
uniform vec3 uFwd;       // horizontal view direction
uniform vec4 uBox;       // half extent, fall offset, rise offset, time (all wrapped on the CPU)
uniform vec3 uWindOff;
uniform vec4 uWindVel;   // xyz wind velocity, w fall speed
uniform vec4 uAmb;       // snow density, ember density, snow gain, ember gain
uniform float uViewH;
uniform vec3 uCamVel;    // the lens moves too: near flakes smear with it
uniform vec4 uPush[3];   // blasts of air: centre, radius of the shell
uniform float uPushK[3];
uniform float uPushOn;
out vec2 vUv;
out vec4 vCol;
out float vKind; out vec3 vLump;      // turn, how uneven, how much of its length is the flake itself
${C0}
${S0}
float s2(float l, float r) { return l < r ? 1.6 : 0.5; }      // steep in front of the shell, a long tail behind it
void main() {
  float kind = iRnd.w;
  // three nested wrap boxes (full, half, quarter size) so the flake density rises toward the camera
  float lay = iRnd.x < 0.3 ? 0.25 : (iRnd.x < 0.65 ? 0.5 : 1.0);
  float hb = uBox.x * lay;
  float L = 2.0 * hb;
  vec3 ext = vec3(L, L * 0.5, L);
  vec3 center = uCam + uFwd * (hb * 0.62) + vec3(0.0, hb * 0.1, 0.0);
  float sp = (4.0 + floor(iRnd.y * 5.0)) * 0.25;      // quantised speed classes keep the CPU-side wrap exact
  float ws = (4.0 + floor(iRnd.z * 3.0)) * 0.25;
  float ph = iSeed.w * 6.2831853;
  float f1 = 4.0 + floor(fract(iRnd.y * 7.13) * 7.0);
  float f2 = 19.0 + floor(fract(iRnd.z * 5.71) * 16.0);
  float w0 = 6.2831853 / 64.0;
  float a1 = w0 * f1 * uBox.w + ph;
  float a2 = w0 * f2 * uBox.w + ph * 2.3;
  vec3 p = iSeed.xyz * ext;
  vec3 vel;
  float dens;
  if (kind < 0.5) {
    p.y -= uBox.y * sp;
    p.xz += uWindOff.xz * ws;
    p.x += sin(a1) * 0.36 + sin(a2) * 0.06;
    p.z += cos(a1 + 1.3) * 0.36 + cos(a2 + 0.7) * 0.06;
    p.y += sin(a2 + 2.1) * 0.04;
    vel = vec3(uWindVel.x * ws + cos(a1) * 0.36 * f1 * w0, -uWindVel.w * sp, uWindVel.z * ws - sin(a1 + 1.3) * 0.36 * f1 * w0);
    dens = uAmb.x;
  } else {
    p.y += uBox.z * sp;
    p.xz += uWindOff.xz * ws;
    p.x += sin(a1) * 0.8 + sin(a2) * 0.18;
    p.z += cos(a1 + 1.3) * 0.8 + cos(a2 + 0.7) * 0.18;
    p.y += sin(a2 + 2.1) * 0.22;
    vel = vec3(uWindVel.x * ws + cos(a2) * 0.18 * f2 * w0, 0.45 * sp, uWindVel.z * ws);
    dens = uAmb.y;
  }
  vec3 rel = mod(p - center, ext) - 0.5 * ext;
  vec3 wp = center + rel;
  vec3 e = abs(rel) / (0.5 * ext);
  float edge = 1.0 - smoothstep(0.75, 1.0, max(e.x, max(e.y, e.z)));
  if (uPushOn > 0.5) for (int i = 0; i < 3; i++) if (uPushK[i] > 0.0) {
    vec3 q = wp - uPush[i].xyz; float l = length(q) + 1e-3, s = (l - uPush[i].w) / (s2(l, uPush[i].w)); s = exp(-s * s) * uPushK[i]; q = q / l + vec3(0.0, 0.25, 0.0);
    wp += q * s * (0.6 + 0.6 * iRnd.z); vel += q * s * 6.0;
  }
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  float dist = -mv.z;
  float fade = edge * smoothstep(0.25, 1.0, dist);
  float pix = 2.0 * max(dist, 0.01) / (projectionMatrix[1][1] * uViewH);
  float size0 = kind < 0.5 ? mix(0.007, 0.024, iRnd.z * iRnd.z) : mix(0.01, 0.024, iRnd.z);
  float close = 1.0 - smoothstep(1.4, 4.2, dist), bokeh = 1.0 + 1.6 * close;   // near flakes swell and soften, and most of them stay away from the glass: a flake before the lens is a faint blur, not a grain of rice
  if (kind < 0.5) fade *= smoothstep(-0.02, 0.16, fract(iRnd.y * 31.7) - 0.62 * close) * (1.0 - 0.45 * close);
  float size = size0 * bokeh;
  float w = max(size, pix * 1.5);
  float aa = pow(size0 / w, 1.3);
  // Motion blur of a 1/50 s shutter: the closer the flake, the longer its streak on screen; distant ones stay points.
  vec2 sv = (mat3(viewMatrix) * (vel - uCamVel)).xy * mix(0.026, 0.010, smoothstep(1.0, 9.0, dist));
  float sl = min(length(sv), 0.22);
  vec2 ax = sl > 1e-5 ? sv / sl : vec2(0.0, 1.0);
  vec2 sd = vec2(-ax.y, ax.x);
  vec2 c = position.xy;
  mv.xy += sd * c.x * w + ax * c.y * (w + sl);
  aa *= w / (w + sl);
  vUv = c * 2.0; vLump = vec3(ph, 0.10 + 0.22 * fract(iRnd.x * 17.3), w / (w + sl));
  vKind = kind + (kind < 0.5 ? 0.40 * (bokeh - 1.0) : 0.0);
  if (kind < 0.5) {
    float tw = pow(max(0.0, sin(w0 * f2 * 3.0 * uBox.w + ph * 5.0)), 18.0) * step(0.5, fract(iRnd.x * 13.7));
    vec3 light = vfxLight(wp) * uAmb.z;
    vCol = vec4(vec3(0.93, 0.96, 1.0) * light * (1.0 + 3.0 * tw) + uMoon * (0.1 * tw * uAmb.z), min(1.0, 0.95 * fade * aa * (1.0 + tw)));
  } else {
    float fl = 0.55 + 0.45 * sin(w0 * f2 * 5.0 * uBox.w + ph * 3.0);
    float pulse = smoothstep(-0.3, 0.5, sin(a1 * 2.0 + ph));
    vCol = vec4(mix(vec3(7.0, 1.6, 0.2), vec3(9.0, 3.6, 0.8), fract(iRnd.x * 9.1)) * (fl * pulse * uAmb.w), fade * aa);
  }
  fxFog(-mv.z);
  gl_Position = projectionMatrix * mv;
  if (iSeed.w > dens || fade <= 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,De=`
in vec2 vUv;
in vec4 vCol;
in float vKind; in vec3 vLump;
${q0}
void main() {
  float d = length(vUv), s = soft(0.04);
  if (vKind < 0.75) {      // clusters of crystals: no two outlines alike; a long streak fades at both ends
    float an = atan(vUv.y, vUv.x) + vLump.x; d *= 1.0 + vLump.y * vLump.z * (sin(an * 3.0) * 0.6 + sin(an * 5.0 + vLump.x * 3.0) * 0.5 + 0.55);
    float a = (1.0 - smoothstep(mix(0.30, 0.0, vKind * 1.5), 1.0, d)) * vCol.a * mix(1.0 - vUv.y * vUv.y, 1.0, vLump.z);
    gl_FragColor = fogged(vec4(vCol.rgb * a, a) * s);
  } else {
    float a = (exp(-d * d * 5.0) * (1.0 - smoothstep(0.7, 1.0, d)) + exp(-d * d * 40.0)) * vCol.a;
    gl_FragColor = fogged(vec4(vCol.rgb * a, 0.0) * s);
  }
}
`;class te{constructor(e,r,a,t){this.max=e,this.cap=e,this.n=0,this.d=new Float32Array(e*St),this.buf=new S.InstancedInterleavedBuffer(this.d,St,1),this.buf.setUsage(S.DynamicDrawUsage),this.range={start:0,count:0};const h=k0(!0);h.setAttribute("iPosSize",new S.InterleavedBufferAttribute(this.buf,4,0)),h.setAttribute("iVelLen",new S.InterleavedBufferAttribute(this.buf,4,4)),h.setAttribute("iColor",new S.InterleavedBufferAttribute(this.buf,4,8)),h.setAttribute("iShape",new S.InterleavedBufferAttribute(this.buf,4,12)),h.instanceCount=0,this.geometry=h,this.mesh=new S.Mesh(h,r),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=a,this.mesh.visible=!1,this.mesh.onBeforeRender=t}spawn(e,r,a,t,h,s){if(this.n>=this.cap)return-1;const n=this.d,o=this.n++*St;return n.fill(0,o,o+St),n[o+d0]=e,n[o+p0]=r,n[o+v0]=a,n[o+R0]=t,n[o+U0]=h,n[o+O0]=s,n[o+F0]=h,n[o+vt]=1,n[o+et]=1,n[o+W0]=1,n[o+q]=1,n[o+F]=n[o+T]=n[o+N]=n[o+Rt]=1,n[o+R]=n[o+V]=n[o+G]=1,n[o+m0]=M(),o}commit(){const e=this.n;this.geometry.instanceCount=e,this.mesh.visible=e>0,e>0&&ae(this.buf,this.range,e*St)}}class Te{constructor(e,r,a={}){this.scene=e,this.camera=r,this._groundFn=typeof a.groundHeight=="function"?a.groundHeight:null,this._flashRate=a.hitStopFlashRate??.3,this._ro=a.renderOrder??10,this._layer=a.layer??0,a.seed!==void 0&&(Zt=a.seed|0),this.quality=c0[a.quality]?a.quality:"high",this._q=c0[this.quality],this._time=0,this._wind=new S.Vector3(.5,0,.2),this._snow=0,this._embers=0,this._bounds=18,this._fall=0,this._rise=0,this._snowT=0,this._fallSpeed=1.05,this._windOff=new S.Vector3,this._trails=[],this._fires=[],this._weaponFires=[];const t=Ce(),h=Ae();this._atlas=t,this._noise=h,this.rnd=M;const s=oe(a.lite??this.quality==="low");this.tex=s.T,this.ready=s.ready,this.root=new S.Group,this.root.matrixAutoUpdate=!1,e.add(this.root),this.fxScene=new S.Scene,this.distScene=new S.Scene,this.fxScene.matrixAutoUpdate=this.distScene.matrixAutoUpdate=!1,this._soft=!1,this._softMats=[],this.objects=[],this.ringRadius=3,this.eaves=ee,this.ridges=se,this._follow=[];for(let i=0;i<e0;i++)this._follow.push({src:null,pull:0,x:0,y:0,z:0,px:0,py:0,pz:0,light:-1,frame:0,t:0});this.softU={tDepth:{value:null},uDepthP:{value:new S.Vector4(.1,100,1,1)},uFxFog:{value:new S.Vector4(0,0,0,0)}},this.U={uAtlas:{value:t},uNoise:{value:h},uViewH:{value:1080},uTime:{value:0},uAmbient:{value:new S.Vector3(.1,.14,.24)},uMoon:{value:new S.Vector3(.35,.45,.7)},uPLPos:{value:new Float32Array(Yt*4)},uPLCol:{value:new Float32Array(Yt*3)},uMoonDir:{value:new S.Vector3(.3,.5,-.8).normalize()},uWind:{value:this._wind},uLitGain:{value:a.particleLightGain??2.5}};const n=this.U,o=(i,l,v,x,m)=>{const d=i.getRenderTarget();n.uViewH.value=d?d.height:i.getDrawingBufferSize(Me).y,m.uniformsNeedUpdate=!0};this._onBefore=o;const u=this.lightU={uAmbient:n.uAmbient,uMoon:n.uMoon,uPLPos:n.uPLPos,uPLCol:n.uPLCol},c=this.softU,f=this.tex;this._softMat=Jt(Q0,J0,{uAtlas:n.uAtlas,uNoise:n.uNoise,uViewH:n.uViewH,uLitGain:n.uLitGain,uMoonDir:n.uMoonDir,uPuff:{value:f.puff},uPuffMv:{value:f.puffmv},uBlood:{value:f.blood},uBloodMv:{value:f.bloodmv},...u,...c},{defines:{LIT:1}}),this._glowMat=Jt(Q0,J0,{uAtlas:n.uAtlas,uNoise:n.uNoise,uViewH:n.uViewH,uInk:{value:f.ink},...c}),this.soft=new te(de,this._softMat,this._ro+2,o),this.glow=new te(ue,this._glowMat,this._ro+6,o),this._softMats.push(this._softMat,this._glowMat);{const i=k0(!0);this._dec=new Float32Array(t0*16),this._decBuf=new S.InstancedInterleavedBuffer(this._dec,16,1),this._decBuf.setUsage(S.DynamicDrawUsage),i.setAttribute("iPosRot",new S.InterleavedBufferAttribute(this._decBuf,4,0)),i.setAttribute("iSizeTile",new S.InterleavedBufferAttribute(this._decBuf,4,4)),i.setAttribute("iNormal",new S.InterleavedBufferAttribute(this._decBuf,4,8)),i.setAttribute("iAge",new S.InterleavedBufferAttribute(this._decBuf,4,12)),i.instanceCount=t0,this._decSim=new Float32Array(t0*6),this._decNext=0,this._decActive=0,this._decMat=Jt(ke,Pe,{uStains:{value:f.stains},...u},{polygonOffset:!0}),this._decMesh=new S.Mesh(i,this._decMat),this._decMesh.frustumCulled=!1,this._decMesh.matrixAutoUpdate=!1,this._decMesh.renderOrder=this._ro,this._decMesh.visible=!1}{const i=k0(!0),l=Bt+pe,v=new Float32Array(l*4),x=new Float32Array(l*4);for(let m=0;m<l;m++)v[m*4]=M(),v[m*4+1]=M(),v[m*4+2]=M(),v[m*4+3]=M(),x[m*4]=M(),x[m*4+1]=M(),x[m*4+2]=M(),x[m*4+3]=m<Bt?1:0;for(let m=0;m<Bt;m++)v[m*4+3]=(m+.5)/Bt;i.setAttribute("iSeed",new S.InstancedBufferAttribute(v,4)),i.setAttribute("iRnd",new S.InstancedBufferAttribute(x,4)),i.instanceCount=Bt+this._q.snow,this._snowGeo=i,this._snowU={uCam:{value:new S.Vector3},uFwd:{value:new S.Vector3(0,0,-1)},uBox:{value:new S.Vector4(18,0,0,0)},uWindOff:{value:this._windOff},uWindVel:{value:new S.Vector4(0,0,0,1)},uAmb:{value:new S.Vector4(0,0,1,1)},uViewH:n.uViewH,uCamVel:{value:new S.Vector3},uPush:{value:new Float32Array(12)},uPushK:{value:new Float32Array(3)},uPushOn:{value:0},...u,...c},this._pushN=0,this._pushK=new Float32Array(3),this._pushT=new Float32Array(3),this._camP=new S.Vector3,this._camHas=!1,this._snowMat=Jt(Ue,De,this._snowU),this._snowMesh=new S.Mesh(i,this._snowMat),this._snowMesh.frustumCulled=!1,this._snowMesh.matrixAutoUpdate=!1,this._snowMesh.renderOrder=this._ro+1,this._snowMesh.visible=!1,this._snowMesh.onBeforeRender=o,this._snowGain=1.6,this._softMats.push(this._snowMat)}{const x=new S.InstancedBufferGeometry,m=new Float32Array(246),d=new Float32Array(164),_=new Uint16Array(240);for(let w=0;w<=40;w++){const y=w/40,g=(y-.5)*2.75,b=Math.sin(g),z=Math.cos(g);m[w*6]=b*.52,m[w*6+1]=0,m[w*6+2]=-z*.52,m[w*6+3]=b,m[w*6+4]=0,m[w*6+5]=-z,d[w*4]=y,d[w*4+1]=0,d[w*4+2]=y,d[w*4+3]=1}for(let w=0;w<40;w++){const y=w*2,g=w*6;_[g]=y,_[g+1]=y+1,_[g+2]=y+2,_[g+3]=y+1,_[g+4]=y+3,_[g+5]=y+2}x.setIndex(new S.BufferAttribute(_,1)),x.setAttribute("position",new S.BufferAttribute(m,3)),x.setAttribute("uv",new S.BufferAttribute(d,2)),this._arc=new Float32Array(f0*16),this._arcBuf=new S.InstancedInterleavedBuffer(this._arc,16,1),this._arcBuf.setUsage(S.DynamicDrawUsage),x.setAttribute("iPosR",new S.InterleavedBufferAttribute(this._arcBuf,4,0)),x.setAttribute("iQuat",new S.InterleavedBufferAttribute(this._arcBuf,4,4)),x.setAttribute("iColor",new S.InterleavedBufferAttribute(this._arcBuf,4,8)),x.setAttribute("iAnim",new S.InterleavedBufferAttribute(this._arcBuf,4,12)),x.instanceCount=0,this._arcGeo=x,this._arcN=0,this._arcDur=new Float32Array(f0),this._arcMat=Jt(Fe,Re,{uNoise:n.uNoise,...c}),this._softMats.push(this._arcMat),this._arcMesh=new S.Mesh(x,this._arcMat),this._arcMesh.frustumCulled=!1,this._arcMesh.matrixAutoUpdate=!1,this._arcMesh.renderOrder=this._ro+5,this._arcMesh.visible=!1}this._il=[],this._ilSim=new Float32Array(Pt*4);for(let i=0;i<Pt;i++){const l=new S.PointLight(16777215,0,9,2);l.castShadow=!1,l.position.set(0,-50,0),this._ilSim[i*4+1]=0,e.add(l),this._il.push(l)}this._frame=0,this._sprays=[];for(let i=0;i<u0;i++)this._sprays.push({active:!1,pos:null,dir:null,px:0,py:0,pz:0,dx:0,dy:1,dz:0,t:0,dur:0,acc:0,mist:0});this._addMesh(this._decMesh,!0);for(const i of[this._snowMesh,this.soft.mesh,this._arcMesh,this.glow.mesh])this._addMesh(i);this.fire=new re(this,ve,P0),this.air=new ce(this,S0),this.strike=new fe(this,M),this._plIdx=new Int16Array(jt),this._plD=new Float32Array(jt),this.setQuality(this.quality)}_addMesh(e,r){this.objects.push(e),this._layer!==0&&e.layers.set(this._layer),(r?this.scene:this.root).add(e)}_removeMesh(e){e.parent&&e.parent.remove(e);const r=this.objects.indexOf(e);r>=0&&this.objects.splice(r,1)}_registerSoft(e,r){if(r){e.defines.SOFT=1,e.depthTest=!1,e.needsUpdate=!0;return}this._softMats.push(e),this._applySoft(e)}_applySoft(e){this._soft?e.defines.SOFT=1:delete e.defines.SOFT,e.depthTest=!this._soft,e.needsUpdate=!0}setSeparatePass(e){if(e!==this._soft){this._soft=e,(e?this.fxScene:this.scene).add(this.root);for(const r of this._softMats)this._applySoft(r);e||this.softU.uFxFog.value.set(0,0,0,0)}}renderPass(e,r,a,t,h,s){const n=this.softU,o=e.getClearColor(Y0),u=e.getClearAlpha(),c=e.autoClear;return n.tDepth.value=h,n.uFxFog.value.set(s.fogColor.r,s.fogColor.g,s.fogColor.b,s.fogDensity*Math.min(2,Math.exp(-(r.matrixWorld.elements[13]-s.fogBase)*s.fogHeightFalloff))),e.setClearColor(0,0),e.autoClear=!0,n.uDepthP.value.set(r.near,r.far,1/a.width,1/a.height),e.setRenderTarget(a),e.render(this.fxScene,r),e.setClearColor(o,u),e.autoClear=c,n.tDepth.value=null,t?this.renderDist(e,r,t,h):!1}renderDist(e,r,a,t){const h=this.distScene.children;let s=!1;for(let f=0;f<h.length&&!s;f++)s=h[f].visible;if(!s)return!1;const n=this.softU,o=e.getClearColor(Y0),u=e.getClearAlpha(),c=e.autoClear;return n.tDepth.value=t,n.uDepthP.value.set(r.near,r.far,1/a.width,1/a.height),e.setClearColor(0,0),e.autoClear=!0,e.setRenderTarget(a),e.render(this.distScene,r),e.setClearColor(o,u),e.autoClear=c,n.tDepth.value=null,!0}_ground(e,r){return this._groundFn!==null?this._groundFn(e,r):0}_pull(e,r,a,t){const h=this.camera.matrixWorld.elements,s=h[12]-e,n=h[13]-r,o=h[14]-a,u=Math.sqrt(s*s+n*n+o*o)||1,c=Math.min(t,u*.5),f=c/u;ft=e+s*f,ut=r+n*f,dt=a+o*f,yt=(u-c)/u}pulled(e){return e.set(ft,ut,dt)}push(e,r,a,t){const h=this._pushN=(this._pushN+1)%3,s=this._snowU.uPush.value,n=this._snowU.uPushK.value;s[h*4]=e,s[h*4+1]=r,s[h*4+2]=a,s[h*4+3]=.2,n[h]=Math.min(1.5,.75*t),this._pushK[h]=n[h],this._pushT[h]=0}_updatePush(e){const r=this._snowU.uPush.value,a=this._snowU.uPushK.value;let t=0;for(let h=0;h<3;h++){if(a[h]<=0)continue;const s=this._pushT[h]+=e,n=Math.min(1,s/.9);r[h*4+3]=.2+5.6*(1-(1-n)*(1-n)),a[h]=n>=1?0:this._pushK[h]*(1-n)*(1-n),a[h]>0&&(t=1)}this._snowU.uPushOn.value=t}powder(e,r,a,t,h,s,n){return this._puff(Vt,e,r,a,t,h,s,.8,M()<.5?1:0,.84,.88,.96,n)}setQuality(e){c0[e]&&(this.quality=e,this._q=c0[e],this.glow.cap=Math.min(this.glow.max,this._q.glowCap),this.soft.cap=Math.min(this.soft.max,this._q.softCap),this.glow.n>this.glow.cap&&(this.glow.n=this.glow.cap),this.soft.n>this.soft.cap&&(this.soft.n=this.soft.cap),this._snowGeo.instanceCount=Bt+this._q.snow)}setAmbient(e={}){e.snow!==void 0&&(this._snow=Math.max(0,Math.min(1,e.snow))),e.embers!==void 0&&(this._embers=Math.max(0,Math.min(1,e.embers))),e.wind&&this._wind.copy(e.wind),e.bounds!==void 0&&e.bounds>0&&e.bounds!==this._bounds&&(this._bounds=e.bounds,this._fall=0,this._rise=0,this._windOff.set(0,0,0)),e.snowBrightness!==void 0&&(this._snowGain=e.snowBrightness),e.fallSpeed!==void 0&&(this._fallSpeed=e.fallSpeed)}setLightColors(e={}){e.ambient&&this.U.uAmbient.value.set(e.ambient.r,e.ambient.g,e.ambient.b),e.moon&&this.U.uMoon.value.set(e.moon.r,e.moon.g,e.moon.b),e.moonDir&&(this.U.uMoonDir.value=e.moonDir),e.particleGain!==void 0&&(this.U.uLitGain.value=e.particleGain)}update(e,r){e>=0||(e=0),r>=e||(r=e);const a=e+(r-e)*this._flashRate;this._time+=e,this._frame++,this.U.uTime.value=this._time%4096,this._updateSprays(e),this.fire.update(e),this.air.update(e,a),this._updateLights(a),this._updateFollow(e),this._updatePool(this.soft,e,a),this._updatePool(this.glow,e,a),this.soft.commit(),this.glow.commit(),this._updateDecals(e),this._updateArcs(a),this.strike.update(a),this._updatePush(e),this._updateSnow(e)}_place(e){const r=e.src,a=r.matrixWorld;if(a!==void 0)e.x=a.elements[12],e.y=a.elements[13],e.z=a.elements[14];else{const t=typeof r=="function"?r(M0)||M0:r;e.x=t.x,e.y=t.y,e.z=t.z}this._pull(e.x,e.y,e.z,e.pull),e.px=ft,e.py=ut,e.pz=dt}_updateFollow(e){for(let r=0;r<e0;r++){const a=this._follow[r];if(a.src!==null){if((a.t-=e)<-.1){a.src=null;continue}this._place(a),a.light>=0&&this._ilSim[a.light*4+3]===a.frame&&this._il[a.light].position.set(a.x,a.y,a.z)}}}_updatePool(e,r,a){const t=e.d,h=e.n,s=this._groundFn,n=this._wind.x,o=this._wind.y,u=this._wind.z;let c=0;for(let f=0;f<h;f++){let i=f*St;const l=t[i+W]|0,v=(l&Lt)!==0?a:r,x=t[i+Ft]+v;let m=t[i+R0];if(x>=m)continue;if(c!==f&&(t.copyWithin(c*St,i,i+St),i=c*St),c++,t[i+Ft]=x,x<0){t[i+E0]=0;continue}let d=t[i+I],_=t[i+E],w=t[i+B];if(v>0&&(l&nt)===0){_+=t[i+K]*v;const X=t[i+zt];if(X!==0){const it=t[i+m0]*40;d+=Math.sin(x*2.3+it)*X*v,w+=Math.cos(x*1.9+it*1.7)*X*v}const Ht=t[i+O];if(Ht!==0){const it=1/(1+Ht*v),Mt=t[i+Y];if(Mt!==0){const $t=n*Mt,It=o*Mt,Qt=u*Mt;d=$t+(d-$t)*it,_=It+(_-It)*it,w=Qt+(w-Qt)*it}else d*=it,_*=it,w*=it}const L0=t[i+d0]+d*v,A0=t[i+v0]+w*v;let Kt=t[i+p0]+_*v;if((l&(ct|K0))!==0){let it=t[i+J];if(s!==null&&Kt<it+.6&&(it=s(L0,A0),t[i+J]=it),(l&K0)!==0){const Mt=it+t[i+F0]*.34;Kt<Mt&&(Kt=Mt,_<0&&(_=0))}else if(Kt<=it+.012&&_<0){if((l&H0)!==0){this._dropletSplat(L0,it,A0,d,w,t[i+U0]),c--;continue}if((l&Dt)!==0){c--;continue}const Mt=t[i+s0],$t=-_;Kt=it+.012,_=$t*Mt*(.7+.5*M());const It=$t*.22;if(d=d*.68+p(-It,It),w=w*.68+p(-It,It),$t<1.6){t[i+W]=l|Dt;const Qt=x+.08+.3*t[i+m0];Qt<m&&(m=Qt,t[i+R0]=m)}}}t[i+d0]=L0,t[i+p0]=Kt,t[i+v0]=A0,t[i+I]=d,t[i+E]=_,t[i+B]=w}if((l&n0)!==0){const X=this._follow[t[i+J]];t[i+d0]=X.px,t[i+p0]=X.py,t[i+v0]=X.pz}const y=t[i+ht];y!==0&&(t[i+ot]+=y*v);const g=x/m,b=t[i+U0],z=t[i+O0],P=t[i+et];let k;(l&T0)!==0?(k=g<P?g/P:1-(g-P)/(1-P),k=k*k*(3-2*k)):k=P===1?g:Math.pow(g,P);const tt=b+(z-b)*k;t[i+F0]=tt;const H=t[i+W0],L=H===1?g:Math.pow(g,H);if((l&a0)!==0){const X=Math.exp(-x*t[i+R]),Ht=t[i+F]*X;t[i+B0]=Ht,t[i+V0]=Ht*(.17+.42*X),t[i+G0]=Ht*.34*X*X*X*X}else t[i+B0]=t[i+F]+(t[i+R]-t[i+F])*L,t[i+V0]=t[i+T]+(t[i+V]-t[i+T])*L,t[i+G0]=t[i+N]+(t[i+G]-t[i+N])*L;let A=t[i+Rt];const U=t[i+at];U>0&&g<U&&(A*=g/U);const rt=t[i+q];if(rt>0){const X=1-g;A*=rt===1?X:rt===2?X*X:rt===.5?Math.sqrt(X):Math.pow(X,rt)}const kt=t[i+Ut];if(kt>0&&(A*=1-kt*(.5+.5*Math.sin(x*70+t[i+m0]*90))),t[i+E0]=A,(l&me)!==0)t[i+vt]=t[i+i0]+(t[i+o0]-t[i+i0])*k;else if(t[i+lt]===At){const X=t[i+bt];t[i+vt]=Math.sqrt(d*d+_*_+w*w)*(x<X?x:X)}(l&N0)!==0&&(t[i+xt]=Math.min(g,.999)+t[i+o0]),(l&D0)!==0&&(t[i+xt]=2*t[i+i0]/(tt>1e-4?tt:1e-4))}e.n=c}_updateLights(e){const r=this.U.uPLPos.value,a=this.U.uPLCol.value,t=this._ilSim;for(let f=0;f<Pt;f++){const i=this._il[f],l=f*4;let v=0;if(t[l+1]>0){t[l]+=e;const x=t[l]/t[l+1];if(x>=1)t[l+1]=0;else{const m=1-x;v=t[l+2]*m*m}}i.intensity=v,r[f*4]=i.position.x,r[f*4+1]=i.position.y,r[f*4+2]=i.position.z,r[f*4+3]=1/81,a[f*3]=i.color.r*v,a[f*3+1]=i.color.g*v,a[f*3+2]=i.color.b*v}const h=this._fires,s=this._plIdx,n=this._plD,o=this.camera.matrixWorld.elements;let u=0;for(let f=0;f<h.length;f++){const i=h[f].position,l=(i.x-o[12])*(i.x-o[12])+(i.z-o[14])*(i.z-o[14]);let v=u;if(u<jt)u++;else{if(l>=n[u-1])continue;v=u-1}for(;v>0&&n[v-1]>l;)n[v]=n[v-1],s[v]=s[v-1],v--;n[v]=l,s[v]=f}for(let f=0;f<jt;f++){const i=Pt+f;if(f<u){const l=h[s[f]],v=l.lightIntensity*l.intensity*l.flicker,x=l.lightRange;r[i*4]=l.position.x,r[i*4+1]=l.position.y+.55*l.scale,r[i*4+2]=l.position.z,r[i*4+3]=1/(x*x),a[i*3]=l.color.r*v,a[i*3+1]=l.color.g*v,a[i*3+2]=l.color.b*v}else r[i*4+3]=1,a[i*3]=a[i*3+1]=a[i*3+2]=0}const c=this._weaponFires;for(let f=0;f<P0;f++){const i=Pt+jt+f;if(f<c.length){const l=c[f],v=l.lightIntensity*l.intensity*l.flicker;r[i*4]=l.mid.x,r[i*4+1]=l.mid.y,r[i*4+2]=l.mid.z,r[i*4+3]=1/49,a[i*3]=l.color.r*v,a[i*3+1]=l.color.g*v,a[i*3+2]=l.color.b*v}else r[i*4+3]=1,a[i*3]=a[i*3+1]=a[i*3+2]=0}}_fireEmber(e){const r=this.glow,a=e.scale,t=e.position,h=M()*$,s=Math.sqrt(M())*.26*a,n=r.spawn(t.x+Math.cos(h)*s,t.y+p(.1,.8)*a,t.z+Math.sin(h)*s,p(1,3),p(.009,.021),.004);if(n<0)return;const o=r.d;o[n+I]=p(-.3,.3),o[n+E]=p(1.1,2.7)*Math.sqrt(a),o[n+B]=p(-.3,.3),o[n+lt]=At,o[n+D]=Tt,o[n+bt]=.03,o[n+K]=.6,o[n+O]=.9,o[n+Y]=.8,o[n+zt]=4.5,o[n+W]=a0,o[n+F]=10,o[n+R]=p(.45,1),o[n+Ut]=.55,o[n+q]=.5,o[n+at]=.04,o[n+et]=2}_bladeEmber(e,r,a,t,h,s){const n=this.glow,o=.15+.85*M(),u=M(),c=(a.x-e.x)*(1-o)+(t.x-r.x)*o,f=(a.y-e.y)*(1-o)+(t.y-r.y)*o,i=(a.z-e.z)*(1-o)+(t.z-r.z)*o,l=a.x+(t.x-a.x)*o-c*u,v=a.y+(t.y-a.y)*o-f*u,x=a.z+(t.z-a.z)*o-i*u,m=n.spawn(l,v,x,p(.35,1),p(.009,.02),.004);if(m<0)return!1;const d=n.d,_=h*.4;return d[m+I]=c*_+p(-.7,.7),d[m+E]=f*_+p(.3,1.7),d[m+B]=i*_+p(-.7,.7),d[m+Ft]=u*s,d[m+lt]=At,d[m+D]=Tt,d[m+bt]=.035,d[m+K]=-2.2,d[m+O]=1.8,d[m+Y]=.5,d[m+zt]=5,d[m+F]=10,d[m+R]=p(1.2,2.4),d[m+Ut]=.45,d[m+q]=.5,d[m+W]=a0|ct|Dt,d[m+J]=this._ground(l,x),!0}_puff(e,r,a,t,h,s,n,o,u,c,f,i,l){const v=this.soft,x=pt.puff.parts[e-j0],m=v.spawn(r,a,t,h,x[3]*s,x[3]*n);if(m<0)return-1;const d=v.d;return d[m+lt]=we,d[m+D]=e,d[m+vt]=x[2]/x[3]*o,d[m+o0]=u*2,d[m+W]=N0,d[m+F]=d[m+R]=c,d[m+T]=d[m+V]=f,d[m+N]=d[m+G]=i,d[m+Rt]=l,d[m+et]=.6,d[m+q]=.5,m}_fireSmoke(e){const r=e.scale,a=e.position,t=p(1.5,2.1)*r,h=this._puff(mt,a.x+p(-.12,.12)*r,a.y+p(.75,1)*r,a.z+p(-.12,.12)*r,p(2.4,3.4),t,t*2.6,.9,M()<.5?1:0,.1,.095,.095,p(.22,.34));if(h<0)return;const s=this.soft.d;s[h+I]=p(-.1,.1),s[h+E]=p(.7,1.1),s[h+B]=p(-.1,.1),s[h+O]=.5,s[h+Y]=.8,s[h+K]=.2,s[h+at]=.22,s[h+q]=1.2}_updateDecals(e){if(this._decActive===0){this._decMesh.visible=!1;return}const r=this._decSim,a=this._dec;let t=0;for(let h=0;h<t0;h++){const s=h*6,n=h*16;if(r[s+5]===0)continue;const o=r[s]+=e,u=r[s+1];if(o>=u){r[s+5]=0,a[n+7]=0;continue}if(t++,o<0){a[n+7]=0;continue}const c=.72+.28*h0(o/.1);a[n+4]=r[s+3]*c,a[n+5]=r[s+4]*c;const f=o>u-3?(u-o)/3:1,i=o<.06?o/.06:1;a[n+7]=r[s+2]*f*i,a[n+12]=o}this._decActive=t,this._decMesh.visible=!0,this._decBuf.needsUpdate=!0}_spawnDecal(e,r,a,t,h,s,n,o){const u=this._decNext;this._decNext=(u+1)%t0;const c=this._dec,f=this._decSim,i=u*16,l=u*6,v=this._groundFn;let x=0,m=0,d=1,_=0;if(v!==null){x=v(e,r);const y=.15,g=v(e-y,r)-v(e+y,r),b=v(e,r-y)-v(e,r+y),z=1/Math.sqrt(g*g+4*y*y+b*b);m=g*z,d=2*y*z,_=b*z}c[i]=e,c[i+1]=x,c[i+2]=r;const w=h!==null;w||(h=M()*$),c[i+3]=h,c[i+4]=a,c[i+5]=t,c[i+6]=w?ze[M()*5|0]:Se[M()*3|0],c[i+7]=0,c[i+8]=m,c[i+9]=d,c[i+10]=_,c[i+11]=.8,c[i+12]=0,c[i+13]=M(),c[i+14]=0,c[i+15]=0,f[l+5]===0&&this._decActive++,f[l]=-s,f[l+1]=o,f[l+2]=n,f[l+3]=a,f[l+4]=t,f[l+5]=1,this._decMesh.visible=!0}_dropletSplat(e,r,a,t,h,s){if(M()>.36)return;const n=s*p(5,10),o=Math.sqrt(t*t+h*h);this._spawnDecal(e,a,n*(1+Math.min(.8,o*.16)),n,o>.6?this._dirRot(t,h):null,0,p(.75,.95),p(16,24))}_dirRot(e,r){return Math.atan2(r,-e)}_updateArcs(e){const r=this._arcN;if(r===0){this._arcMesh.visible=!1;return}const a=this._arc,t=this._arcDur;let h=0;for(let s=0;s<r;s++){const n=s*16,o=a[n+12]+e/t[s];o>=1||(h!==s&&(a.copyWithin(h*16,n,n+16),t[h]=t[s]),a[h*16+12]=o,h++)}this._arcN=h,this._arcGeo.instanceCount=h,this._arcMesh.visible=h>0,h>0&&(this._arcBuf.needsUpdate=!0)}_updateSnow(e){const r=this._snow>.001||this._embers>.001;this._snowMesh.visible=r;const a=this._bounds,t=8*a,h=this._snowU;this._fall=(this._fall+this._fallSpeed*e)%t,this._rise=(this._rise+.45*e)%t,this._snowT=(this._snowT+e)%64;const s=this._windOff;if(s.x=(s.x+this._wind.x*e)%t,s.z=(s.z+this._wind.z*e)%t,!r)return;const n=this.camera.matrixWorld.elements,o=Math.sqrt(n[8]*n[8]+n[10]*n[10]),u=h.uCamVel.value,c=this._camP;if(e>1e-4&&this._camHas){let f=(n[12]-c.x)/e,i=(n[13]-c.y)/e,l=(n[14]-c.z)/e;const v=Math.sqrt(f*f+i*i+l*l),x=v>40?0:v>7?7/v:1;u.x+=(f*x-u.x)*.35,u.y+=(i*x-u.y)*.35,u.z+=(l*x-u.z)*.35}e>1e-4&&(c.set(n[12],n[13],n[14]),this._camHas=!0),h.uCam.value.set(n[12],n[13],n[14]),o>1e-4&&h.uFwd.value.set(-n[8]/o,0,-n[10]/o),h.uBox.value.set(a,this._fall,this._rise,this._snowT),h.uWindVel.value.set(this._wind.x,this._wind.y,this._wind.z,this._fallSpeed),h.uAmb.value.set(this._snow,this._embers*(this._q.embers/Bt),this._snowGain,1)}_updateSprays(e){if(!(e<=0))for(let r=0;r<u0;r++){const a=this._sprays[r];if(!a.active)continue;if(a.pos!==null){const n=typeof a.pos=="function"?a.pos(M0)||M0:a.pos;a.px=n.x,a.py=n.y,a.pz=n.z}if(a.dir!==null){const n=typeof a.dir=="function"?a.dir(Z0)||Z0:a.dir,o=Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z)||1;a.dx=n.x/o,a.dy=n.y/o,a.dz=n.z/o}if(a.t+=e,a.t>=a.dur){a.active=!1,a.pos=null,a.dir=null;continue}const t=a.t/a.dur,h=.5+.5*Math.sin(a.t*$*4.5-1.2),s=(.5+.5*h*h)*Math.pow(1-t,.6);for(a.acc+=150*s*this._q.mult*e,Wt(a.dx,a.dy,a.dz);a.acc>=1;)a.acc-=1,qt(a.dx,a.dy,a.dz,.975),this._bloodDrop(a.px,a.py,a.pz,Z,st,Q,p(3,6)*(.45+.55*s),p(.009,.022),M()*e,.036);a.mist+=e,a.mist>.12&&(a.mist=0,this._bloodSheet(a.px,a.py,a.pz,a.dx+p(-.15,.15),a.dy+p(-.1,.2),a.dz+p(-.15,.15),p(.42,.62)*(.45+.6*s),p(.24,.32)))}}_spark(e,r,a,t,h,s,n,o,u,c,f,i,l,v){const x=this.glow,m=p(.003,.02),d=x.spawn(e+t*m,r+h*m,a+s*m,n,o,o*.35);if(d<0)return!1;const _=x.d;return _[d+Ft]=m,_[d+I]=t,_[d+E]=h,_[d+B]=s,_[d+lt]=At,_[d+D]=Tt,_[d+bt]=f,_[d+K]=v?-4:-12.5,_[d+O]=i,_[d+s0]=p(.28,.52),_[d+J]=l,_[d+W]=a0|(v?Lt:ct),_[d+F]=u,_[d+R]=c,_[d+q]=.45,_[d+Ut]=.3,_[d+et]=2,!0}_sparkFan(e,r,a,t,h,s,n,o,u,c,f,i,l,v,x){Wt(t,h,s);const m=p(-.9,.9),d=Math.cos(m),_=Math.sin(m),w=Gt*d+w0*_,y=Et*d+_0*_,g=Ot*d+g0*_;for(let b=0;b<n;b++){const z=M()<.72?1:-1,P=M(),k=o+(u-o)*P*P,tt=p(-.42,.42),H=p(-.05,.75);let L=w*z+t*H,A=y*z+h*H+tt+v,U=g*z+s*H;const rt=1/(Math.sqrt(L*L+A*A+U*U)||1);if(L=(L*rt+p(-.12,.12))*k,A=A*rt*k,U=(U*rt+p(-.12,.12))*k,!this._spark(e,r,a,L,A,U,c*p(.55,1.35),f*1.4*p(.6,1.3),i,l*p(.45,.95),p(.013,.03),p(1.2,3),x,!1))return}}_filings(e,r,a,t,h,s,n,o){const u=this.glow,c=u.d;for(let f=0;f<n;f++){qt(t,h,s,-.5);const i=p(.5,3.4)*o,l=u.spawn(e+p(-.05,.05),r+p(-.05,.05),a+p(-.05,.05),p(.35,.95),p(.008,.016),.004);if(l<0)return;c[l+I]=Z*i,c[l+E]=st*i+.5,c[l+B]=Q*i,c[l+lt]=At,c[l+D]=Tt,c[l+bt]=.012,c[l+K]=p(-2.6,-.9),c[l+O]=p(3.5,6),c[l+zt]=1.6,c[l+Y]=.4,c[l+W]=a0,c[l+F]=9,c[l+R]=p(.6,1.5),c[l+q]=.5,c[l+Ut]=.5,c[l+et]=2}}sparks(e,r,a="deflect",t=1){if(this.cold&&(a==="deflect"||a==="guard")){this.frost(e,r,a==="guard"?t*.55:t);return}const h=this.glow,s=h.d,n=this._q.mult,o=e.x,u=e.y,c=e.z;let f=0,i=1,l=0;if(r){const _=Math.sqrt(r.x*r.x+r.y*r.y+r.z*r.z);_>1e-5&&(f=r.x/_,i=r.y/_,l=r.z/_)}const v=this._ground(o,c),x=t,m=Math.sqrt(x);let d;if(a==="deflect"){this._pull(o,u,c,.25);const _=ft,w=ut,y=dt,g=yt*m,b=p(-.5,.5);d=h.spawn(_,w,y,.07,.14*g,.36*g),d>=0&&(s[d+W]=Lt|nt,s[d+D]=r0,s[d+et]=.4,s[d+q]=1.6,s[d+F]=7*x,s[d+T]=4.6*x,s[d+N]=2.4*x,s[d+R]=3,s[d+V]=1.2,s[d+G]=.3),d=h.spawn(_,w,y,.11,.55*g,1.05*g),d>=0&&(s[d+W]=Lt|nt,s[d+D]=x0,s[d+ot]=b,s[d+vt]=2.1,s[d+et]=.35,s[d+q]=1.5,s[d+F]=4.6*x,s[d+T]=3.6*x,s[d+N]=2.5*x,s[d+R]=2.2,s[d+V]=1,s[d+G]=.35),Wt(f,i,l);for(let z=Math.round(14*x*n),P=0;P<z;P++){qt(f,i,l,-.25);const k=p(14,30)*m;if(!this._spark(o,u,c,Z*k,st*k,Q*k,p(.08,.17),p(.008,.015),12,4,p(.022,.038),10,v,!0))break}this._sparkFan(o,u,c,f,i,l,Math.round(62*x*n),2.4*m,14.5*m,.7,.0145,13,3,.22,v);for(let z=Math.round(7*x*n),P=0;P<z;P++){qt(f,i,l,0);const k=p(1.4,4.2);if(!this._spark(o,u,c,Z*k,st*k+1.6,Q*k,p(.8,1.5),p(.016,.025),9,1.7,.03,.9,v,!1))break}this._filings(o,u,c,f,i,l,Math.round(34*x*n),m),this._smokeWisp(o,u,c,1,.34*Math.min(1,x),.55*m,1.7*m,.3),x>.7&&this.air.shock(o,u,c,1.5*m,.016*x,.16),this._autoLight(o+f*.15,u+i*.15,c+l*.15,1,.62,.3,8*x,.14)}else if(a==="guard")this._pull(o,u,c,.2),d=h.spawn(ft,ut,dt,.055,.1*m*yt,.26*m*yt),d>=0&&(s[d+W]=Lt|nt,s[d+D]=r0,s[d+et]=.4,s[d+q]=1.6,s[d+F]=4*x,s[d+T]=1.9*x,s[d+N]=.55*x,s[d+R]=2,s[d+V]=.6,s[d+G]=.1),this._sparkFan(o,u,c,f,i,l,Math.round(14*x*n),1.4*m,6.2*m,.42,.0105,6,4.6,-.05,v),this._smokeWisp(o,u,c,1,.28*Math.min(1,x),.45,1.3,.26),this._autoLight(o,u,c,1,.55,.22,2.6*x,.09);else if(a==="hit")this._pull(o,u,c,.2),d=h.spawn(ft,ut,dt,.045,.06,.18*m*yt),d>=0&&(s[d+W]=Lt|nt,s[d+D]=r0,s[d+q]=1.5,s[d+F]=4*x,s[d+T]=2.8*x,s[d+N]=1.5*x,s[d+R]=2,s[d+V]=.9,s[d+G]=.3),this._sparkFan(o,u,c,f,i,l,Math.max(3,Math.round(9*x*n)),2*m,7.5*m,.34,.01,8,4.4,.1,v);else{Wt(f,i,l);for(let g=Math.round(26*x*n),b=0;b<g;b++){qt(f,i,l,0);const z=p(1.5,6.5)*m,P=(Z*f+st*i+Q*l)*.5;if(!this._spark(o,u+.02,c,(Z-f*P)*z,(st-i*P)*z+.5,(Q-l*P)*z,p(.25,.7),p(.009,.015),8,3.6,p(.024,.042),p(1.5,3),v,!1))break}const _=this.soft,w=_.d,y=Math.round(8*x*n);for(let g=0;g<y;g++){qt(f,i,l,.3);const b=p(1.5,4.5);if(d=_.spawn(o,u+.03,c,p(.4,.8),p(.015,.035),.012),d<0)break;w[d+I]=Z*b,w[d+E]=st*b+.8,w[d+B]=Q*b,w[d+D]=Ct,w[d+ot]=M()*$,w[d+ht]=p(-14,14),w[d+K]=-12,w[d+O]=.8,w[d+s0]=.25,w[d+W]=ct,w[d+J]=v,w[d+F]=w[d+R]=.3,w[d+T]=w[d+V]=.3,w[d+N]=w[d+G]=.32,w[d+q]=.3}this.dust(e,.6*x),this._autoLight(o,u+.2,c,1,.55,.2,2.5*x,.1)}}fleck(e,r,a,t,h,s,n,o){if(n){const v=this.soft,x=v.d,m=p(.01,.026),d=v.spawn(e,r,a,p(.28,.6),m,m*.6);if(d<0)return;x[d+I]=t*1.2,x[d+E]=h*1.2,x[d+B]=s*1.2,x[d+D]=Ct,x[d+ot]=M()*$,x[d+ht]=p(-9,9),x[d+K]=-7,x[d+O]=1.6,x[d+q]=.4,x[d+F]=x[d+R]=.012,x[d+T]=x[d+V]=.014,x[d+N]=x[d+G]=.022;return}const u=this.glow,c=u.d,f=p(.01,.024),i=u.spawn(e,r,a,p(.22,.65),f,f*.3);if(i<0)return;const l=p(.9,2.4);c[i+I]=t,c[i+E]=h,c[i+B]=s,c[i+lt]=At,c[i+D]=Tt,c[i+bt]=p(.03,.07),c[i+O]=p(2.2,4.5),c[i+K]=p(-2.6,.5),c[i+zt]=2.2,c[i+F]=o.x*l,c[i+T]=o.y*l,c[i+N]=o.z*l,c[i+R]=o.x*.35,c[i+V]=o.y*.35,c[i+G]=o.z*.35,c[i+q]=.8,c[i+Ut]=.5}fibres(e,r){const a=this.soft,t=a.d,h=this._ground(e.x,e.z)+.02;for(let s=0;s<16;s++){z0();const n=p(.8,3.6),o=s<11?p(.006,.017):p(.022,.036),u=s>=11,c=r.x*n+Z*1.1,f=p(.2,2.2),i=r.z*n+Q*1.1,l=a.spawn(e.x+Z*.05,e.y+(u?p(.6,1.8):st*.05),e.z+Q*.05,u?p(1.2,2.2):p(.45,.9),o,o*.8);if(l<0)return;t[l+I]=u?c*.3:c,t[l+E]=u?p(-.2,.4):f,t[l+B]=u?i*.3:i,t[l+D]=Ct,t[l+ot]=M()*$,t[l+ht]=p(-12,12),t[l+K]=u?-1.4:-9.8,t[l+O]=u?1.5:1.7,t[l+Y]=u?.9:.2,t[l+W]=ct|Dt,t[l+J]=h;const v=u?[.1,.16,.05]:M()<.7?[.62,.6,.36]:[.2,.3,.1];t[l+F]=t[l+R]=v[0],t[l+T]=t[l+V]=v[1],t[l+N]=t[l+G]=v[2],t[l+xt]=.02,t[l+q]=.4}}frost(e,r,a=1,t=!1){const h=this.glow,s=h.d,n=this._q.mult,o=e.x,u=e.y,c=e.z;let f=0,i=1,l=0,v;if(r){const d=Math.sqrt(r.x*r.x+r.y*r.y+r.z*r.z);d>1e-5&&(f=r.x/d,i=r.y/d,l=r.z/d)}const x=this._ground(o,c),m=Math.sqrt(a);if(!t){this._pull(o,u,c,.25);const d=yt*m;v=h.spawn(ft,ut,dt,.07,.12*d,.32*d),v>=0&&(s[v+W]=Lt|nt,s[v+D]=r0,s[v+et]=.4,s[v+q]=1.6,s[v+F]=3*a,s[v+T]=4.6*a,s[v+N]=7*a,s[v+R]=.8,s[v+V]=1.6,s[v+G]=3),v=h.spawn(ft,ut,dt,.12,.5*d,1*d),v>=0&&(s[v+W]=Lt|nt,s[v+D]=x0,s[v+ot]=p(-.5,.5),s[v+vt]=2.1,s[v+et]=.35,s[v+q]=1.5,s[v+F]=2.4*a,s[v+T]=3.5*a,s[v+N]=5*a,s[v+R]=.5,s[v+V]=1,s[v+G]=2),this._sparkFan(o,u,c,f,i,l,Math.round(36*a*n),2.6*m,13.5*m,.55,.0135,12,3.2,.22,x),this._filings(o,u,c,f,i,l,Math.round(14*a*n),m),this._autoLight(o+f*.15,u+i*.15,c+l*.15,.6,.78,1,7*a,.14),a>.7&&this.air.shock(o,u,c,1.4*m,.013*a,.16)}Wt(f,i,l);for(let d=Math.round((t?16:30)*a*n),_=0;_<d;_++){qt(f,i,l,t?.4:-.3);const w=t?p(.4,1.7):p(.6,4.6)*m,y=p(.022,.06)*(M()<.12?1.8:1);if(v=h.spawn(o+Z*.05,u+st*.05,c+Q*.05,t?p(.9,1.9):p(.45,1.15),y,y*.35),v<0)break;s[v+I]=Z*w,s[v+E]=st*w+(t?.4:.55),s[v+B]=Q*w,s[v+D]=x0,s[v+vt]=p(1,1.5),s[v+ot]=M()*$,s[v+ht]=p(-5,5),s[v+O]=t?1.2:3.4,s[v+K]=t?-.35:-1.7,s[v+Y]=.35,s[v+zt]=.4;const g=p(.5,1.5);s[v+F]=1.5*g,s[v+T]=2.2*g,s[v+N]=3.3*g,s[v+R]=.45*g,s[v+V]=.8*g,s[v+G]=1.5*g,s[v+q]=.8,s[v+Ut]=.75,s[v+J]=x}t||this._smokeWisp(o,u,c,1,.2*Math.min(1,a),.5*m,1.5*m,.8)}ice(e,r,a,t,h,s,n,o,u=this.camera.position){const c=this.glow,f=c.d,i=this.soft,l=i.d,v=this._ground(e,a)+.01;let x=e-u.x,m=a-u.z;{const d=Math.hypot(x,m)||1;x/=d,m/=d}e+=x*.1,a+=m*.1,n=Math.round(n*this._q.mult);for(let d=0;d<n;d++){z0();const _=M(),w=o*(.25+.75*_*_);let y=(t+Z*.75+x*.35)*w,g=(s+Q*.75+m*.35)*w;const b=(h+st*.6+.12)*w,z=y*x+g*m;z<0&&(y-=1.6*z*x,g-=1.6*z*m);const P=d%5,k=e+Z*.06,tt=r+st*.06,H=a+Q*.06;if(P<2){const L=c.spawn(k,tt,H,p(.45,1.25),p(.0045,.0095),.002);if(L<0)return;const A=M()<.22?3.6:p(.8,1.9);f[L+I]=y*1.25,f[L+E]=b*1.25,f[L+B]=g*1.25,f[L+lt]=At,f[L+D]=Tt,f[L+bt]=p(.018,.042),f[L+K]=-10.5,f[L+O]=p(.8,2.6),f[L+s0]=p(.2,.4),f[L+J]=v,f[L+W]=ct,f[L+F]=1.25*A,f[L+T]=1.6*A,f[L+N]=2.15*A,f[L+R]=.5*A,f[L+V]=.75*A,f[L+G]=1.15*A,f[L+Ut]=.9,f[L+q]=.5}else if(P<4){const L=p(.008,.021)*(M()<.14?2.1:1),A=i.spawn(k,tt,H,p(.7,1.7),L,L);if(A<0)continue;const U=p(.72,1);l[A+I]=y,l[A+E]=b,l[A+B]=g,l[A+D]=Ct,l[A+vt]=p(2.2,5),l[A+ot]=M()*$,l[A+ht]=p(-24,24),l[A+K]=-9.8,l[A+O]=p(.7,1.6),l[A+s0]=p(.15,.35),l[A+J]=v,l[A+W]=ct,l[A+F]=l[A+R]=.8*U,l[A+T]=l[A+V]=.91*U,l[A+N]=l[A+G]=1.04*U,l[A+Rt]=.95,l[A+xt]=M()<.3?.22:.05,l[A+q]=.3}else{const L=i.spawn(k,tt,H,p(.6,1.5),p(.004,.009),.004);if(L<0)continue;l[L+I]=y*.6,l[L+E]=b*.6,l[L+B]=g*.6,l[L+D]=Ct,l[L+ot]=M()*$,l[L+K]=-2.6,l[L+O]=3.4,l[L+zt]=1.4,l[L+Y]=.4,l[L+J]=v,l[L+W]=ct|Dt,l[L+F]=l[L+R]=.86,l[L+T]=l[L+V]=.93,l[L+N]=l[L+G]=1,l[L+Rt]=.9,l[L+xt]=.05,l[L+q]=.6}}}rimeCloud(e,r,a,t,h,s,n,o=this.camera.position){const u=this.soft.d,c=Math.max(.4,this._q.mult);let f=e-o.x,i=a-o.z;{const l=Math.hypot(f,i)||1;f/=l,i/=l}for(let l=0,v=Math.round(s*9*c);l<v;l++){z0();const x=n*(.2+1.1*M()),m=p(.0035,.008),d=t+Z*.8+f*.4,_=h+Q*.8+i*.4,w=this.soft.spawn(e+Z*.05,r+st*.08,a+Q*.05,p(.35,.95),m,m*.7);if(w<0)return;const y=p(.9,1.5);u[w+I]=d*x,u[w+E]=(st*.55+.15)*x,u[w+B]=_*x,u[w+D]=Ct,u[w+vt]=p(1,1.8),u[w+ot]=M()*$,u[w+ht]=p(-12,12),u[w+K]=-4.2,u[w+O]=p(4,7),u[w+zt]=1.2,u[w+Y]=.4,u[w+F]=u[w+R]=.9*y,u[w+T]=u[w+V]=y,u[w+N]=u[w+G]=1.12*y,u[w+Rt]=.85,u[w+xt]=.05,u[w+q]=.7}for(let l=0,v=Math.round(s*.5*c);l<v;l++){const x=n*p(.35,1),m=p(-.7,.7),d=Math.cos(m),_=Math.sin(m),w=t*d-h*_+f*.5,y=t*_+h*d+i*.5,g=p(.22,.34),b=this._puff(mt,e+f*.3+w*.1,r+p(-.1,.12),a+i*.3+y*.1,p(.35,.7),g,g*p(2.6,3.6),p(1.2,2),l&1,1.1,1.22,1.4,p(.12,.22));if(b<0)return;u[b+I]=w*x,u[b+E]=p(-.3,.5),u[b+B]=y*x,u[b+O]=3.6,u[b+K]=-1.6,u[b+Y]=.5,u[b+at]=.1,u[b+q]=1.4}}rimeMist(e,r,a=1){const t=this.soft.d,h=this._ground(e,r),s=M()*$,n=Math.round(9*a*Math.max(.6,this._q.mult));for(let o=0;o<n;o++){const u=s+o*$/n+p(-.25,.25),c=Math.cos(u),f=Math.sin(u),i=p(.9,2.3)*Math.sqrt(a),l=this._puff(o%3?Vt:mt,e+c*.2,h-.03,r+f*.2,p(.9,1.7),p(.3,.45),p(.85,1.35)*Math.sqrt(a),o%3?1.1:2,o&1,1.35,1.46,1.62,p(.3,.46));if(l<0)return;t[l+I]=c*i,t[l+B]=f*i,t[l+O]=2.2,t[l+Y]=.3,t[l+at]=.05,t[l+q]=1}}_smokeWisp(e,r,a,t,h,s,n,o){const u=this.soft.d;for(let c=0;c<t;c++){const f=this._puff(mt,e+p(-.05,.05),r-s*.25,a+p(-.05,.05),p(.6,1),s,n*p(.85,1.2),.85,M()<.5?1:0,o,o*.97,o*.95,h);if(f<0)return;u[f+I]=p(-.15,.15),u[f+E]=p(.12,.4),u[f+B]=p(-.15,.15),u[f+O]=1.6,u[f+Y]=.6,u[f+at]=.1,u[f+q]=1.1}}tracer(e,r){const a=this.glow,t=a.d,h=r.x-e.x,s=r.y-e.y,n=r.z-e.z,o=Math.hypot(h,s,n);if(o<.05)return;const u=a.spawn((e.x+r.x)/2,(e.y+r.y)/2,(e.z+r.z)/2,.11,.03,.012);u<0||(t[u+D]=Tt,t[u+I]=h/o*.01,t[u+E]=s/o*.01,t[u+B]=n/o*.01,t[u+vt]=o*1.05,t[u+o0]=o*1.05,t[u+F]=5.5,t[u+T]=3.4,t[u+N]=1.7,t[u+R]=1.2,t[u+V]=.6,t[u+G]=.3,t[u+Rt]=1)}gunSmoke(e,r,a=1){const t=this.soft.d;Xt.push(e.x-r.x*.4,e.z-r.z*.4,5.5*a,4.5);for(let h=this._q.mult<.6?7:10,s=0;s<h;s++){const n=s/(h-1),o=.1+1.35*n,u=1.3+p(-.1,.1),c=.9+.8*n+p(-.1,.1),f=this._puff(mt,e.x+r.x*o+p(-.12,.12),e.y+r.y*o-.27*c,e.z+r.z*o+p(-.12,.12),p(2.4,4),c,p(3.4,4.8),1.1,M()<.5?1:0,u,u*.99,u*.97,.85*a);if(f<0)return;const i=3.6-1.6*n;t[f+I]=r.x*i+p(-.4,.4),t[f+E]=r.y*1.2+p(-.35,.2),t[f+B]=r.z*i+p(-.4,.4),t[f+O]=2.3,t[f+Y]=.6,t[f+at]=.03,t[f+q]=1.4}}_bloodDrop(e,r,a,t,h,s,n,o,u,c){const f=this.soft,i=f.d,l=f.spawn(e+t*n*u,r+h*n*u,a+s*n*u,p(.7,1.3),o,o*.7);l<0||(i[l+Ft]=u,i[l+I]=t*n,i[l+E]=h*n,i[l+B]=s*n,i[l+lt]=At,i[l+D]=ge,i[l+bt]=c*p(.8,1.25),i[l+xt]=.02,i[l+K]=-11.5,i[l+O]=.7,i[l+W]=ct|H0,i[l+J]=this._ground(e,a),i[l+F]=.4,i[l+T]=.01,i[l+N]=.009,i[l+R]=.2,i[l+V]=.005,i[l+G]=.005,i[l+q]=.4)}_bloodSheet(e,r,a,t,h,s,n,o){const u=this.soft,c=u.d,f=u.spawn(e,r,a,o,n*.92,n);f<0||(c[f+lt]=_e,c[f+D]=ye+(M()<.5?0:1),c[f+I]=t,c[f+E]=h,c[f+B]=s,c[f+o0]=0,c[f+W]=N0|nt,c[f+Ft]=o*.38,c[f+F]=c[f+T]=c[f+N]=c[f+R]=c[f+V]=c[f+G]=1,c[f+q]=.25)}gash(e,r,a,t,h,s=1){const n=.17*s;this._pull(e.x,e.y+.02,e.z,.1);const o=ft,u=ut,c=dt,f=(i,l,v)=>this._bloodSheet(o+r.x*i-a*n,u-t*n,c+r.z*i-h*n,a,t,h,l*s,v);f(.04,.62,.46),f(.06,.36,.4)}_bloodMist(e,r,a,t,h,s,n){const o=p(.8,2),u=.26*(.6+n),c=this._puff(mt,e,r-u*.25,a,p(.28,.45),u,u*2.4,1,M()<.5?1:0,.17,.006,.006,.12*Math.min(1.1,.5+n));if(c<0)return;const f=this.soft.d;f[c+I]=t*o,f[c+E]=h*o,f[c+B]=s*o,f[c+O]=5,f[c+K]=-1,f[c+at]=.1,f[c+q]=1.3}blood(e,r,a=1){const t=e.x,h=e.y,s=e.z,n=this._q.mult;let o=0,u=.4,c=1;r&&(o=r.x,u=r.y,c=r.z);const f=Math.sqrt(o*o+u*u+c*c)||1;o/=f,u/=f,c/=f,Wt(o,u,c);const i=Math.sqrt(a),l=o,v=u,x=c;this._bloodSheet(t+o*.1,h+u*.1,s+c*.1,o,u+.1,c,p(1,1.2)*Math.min(1.15,i),p(.32,.38)),a>1.3&&this._bloodSheet(t,h,s,o+p(-.35,.35),u+p(0,.5),c+p(-.35,.35),p(.44,.56)*Math.min(1.1,i),p(.24,.32));let m=Math.round(20*i*n);{const y=p(.35,.75)*(M()<.5?-1:1),g=p(-.9,.9),b=Math.cos(g),z=Math.sin(g),P=p(3.4,4.8)*i,k=Gt*b+w0*z,tt=Et*b+_0*z,H=Ot*b+g0*z;for(let L=0;L<m;L++){const A=M(),U=y*(A-.25)+p(-.05,.05),rt=P*(1.15-.55*A)*p(.82,1.12),kt=M();this._bloodDrop(t,h,s,l+k*U,v+tt*U+.12,x+H*U,rt,(.009+.024*kt*kt)*(1.1-.5*A),.03+.05*A,.04)}}m=Math.round(32*a*n);for(let y=0;y<m;y++){qt(o,u,c,.66);const g=M();this._bloodDrop(t,h,s,Z,st+.12,Q,(1.6+5.6*g*g)*i,M()<.2?p(.022,.036):p(.01,.02),p(0,.06),.028)}this._bloodMist(t,h,s,o,u,c,i);const d=this._ground(t,s),_=Math.sqrt(Math.max(.05,2*Math.max(.1,h-d)/11.5)),w=Math.sqrt(o*o+c*c);m=Math.max(1,Math.round(1.6*i));for(let y=0;y<m;y++){const g=p(.4,1.3)*(.4+w)*i,b=p(.62,1.05)*i,z=p(-.3,.3),P=Math.cos(z),k=Math.sin(z),tt=o*P-c*k,H=c*P+o*k;this._spawnDecal(t+tt*g,s+H*g,b*p(1.1,1.4),b,w>.2?this._dirRot(tt,H):null,_*p(.85,1.1),p(.82,.96),p(20,28))}}bloodSpray(e,r,a=.8){let t=null,h=this._sprays[0];for(let s=0;s<u0;s++){const n=this._sprays[s];if(!n.active){t=n;break}n.t/n.dur>h.t/h.dur&&(h=n)}t===null&&(t=h),t.active=!0,t.pos=e,t.dir=r||null,t.t=0,t.dur=Math.max(.05,a),t.acc=2,t.mist=1,r||(t.dx=0,t.dy=1,t.dz=0)}dust(e,r=1,a){const t=this.soft.d,h=e.x,s=e.z,n=this._ground(h,s),o=Math.max(e.y,n)-.03;l0(a,.78,.82,.9);const u=wt,c=_t,f=gt,i=Math.sqrt(r),l=.95*i;this._puff(Vt,h,o,s,p(.9,1.15),l,l*1.35,.8,M()<.5?1:0,u,c,f,.7);for(let v=r>.5?Math.max(1,Math.round(2.2*r*this._q.mult)):0,x=0;x<v;x++){const m=M()*$,d=p(.4,1.3)*i,_=this._puff(mt,h+Math.cos(m)*.25*i,o,s+Math.sin(m)*.25*i,p(.9,1.5),.8*i,p(1.7,2.4)*i,1,x&1,u,c,f,.42);if(_<0)return;t[_+I]=Math.cos(m)*d,t[_+E]=.12,t[_+B]=Math.sin(m)*d,t[_+O]=2.4,t[_+Y]=.5,t[_+at]=.08,t[_+q]=1.1}}_snowGrains(e,r,a,t,h,s,n,o,u){const c=this.soft,f=c.d;for(let i=0;i<n;i++){z0();const l=p(.9,3.4)*o,v=p(0,.02),x=t*l+Z*.9,m=Math.abs(h)*l+p(.7,2.9)*o,d=s*l+Q*.9,_=c.spawn(e+p(-.12,.12)+x*v,r+m*v,a+p(-.12,.12)+d*v,p(.4,.8),p(.009,.026),.007);if(_<0)return;f[_+Ft]=v,f[_+I]=x,f[_+E]=m,f[_+B]=d,f[_+D]=Ct,f[_+ot]=M()*$,f[_+ht]=p(-10,10),f[_+K]=-9.8,f[_+O]=1.8,f[_+Y]=.3,f[_+W]=ct|Dt,f[_+J]=u,f[_+F]=f[_+R]=.92,f[_+T]=f[_+V]=.95,f[_+N]=f[_+G]=1,f[_+xt]=.02,f[_+q]=.4}}snowKick(e,r,a=1){const t=e.x,h=e.z,s=this._ground(t,h),n=Math.max(e.y,s),o=Math.sqrt(a),u=this.camera.matrixWorld.elements;let c=0,f=1,i=0;if(r){c=r.x,f=r.y,i=r.z;const x=Math.sqrt(c*c+f*f+i*i);x>1e-5&&(c/=x,f/=x,i/=x)}const l=c*u[0]+i*u[2],v=Math.sqrt(c*c+i*i);if(v>.35&&Math.abs(l)>.45*v){const x=p(.95,1.15)*o,m=l<0?1:0,d=x*1.34;this._puff(j0,t+u[0]*d*.22*(m?-1:1),n-.03,h+u[2]*d*.22*(m?-1:1),p(.8,1),x,x*1.25,1,m,.84,.88,.96,.6)}else this._puff(Vt,t+c*.15,n-.03,h+i*.15,p(.8,1.05),.8*o,1.05*o,.8,M()<.5?1:0,.84,.88,.96,.52);this._snowGrains(t,n+.03,h,c,f,i,Math.round(34*a*this._q.mult),o,s)}footstep(e,r,a,t,h){const s=this._ground(e,r),n=.28+.3*h;this._puff(Vt,e-a*.06,s-.02,r-t*.06,p(.55,.8),n*.85,n*1.25,.72,M()<.5?1:0,.84,.88,.96,.22+.26*h),this._snowGrains(e,s+.02,r,-a*.25,.4,-t*.25,Math.round((3+5*h)*this._q.mult),.45+.3*h,s)}snowBurst(e,r=1){const a=e.x,t=e.z,h=this._ground(a,t),s=Math.sqrt(r);this._puff(Vt,a,h-.04,t,p(1.1,1.3),1*s,1.35*s,.9,0,.84,.88,.96,.58),this._puff(Vt,a+.2,h-.04,t+.15,p(1.3,1.6),.9*s,1.75*s,.75,1,.84,.88,.96,.42),this._snowGrains(a,h+.05,t,0,.6,0,Math.round(26*r*this._q.mult),s,h)}hatSnow(e,r,a,t=1){const h=this.soft.d,s=this._ground(e.x,e.z),n=this._puff(mt,e.x+r*.03,e.y-.3,e.z+a*.03,p(.55,.8),.3+.12*t,.75,1.2,M()<.5?1:0,.8,.84,.92,.3*t);n>=0&&(h[n+I]=r*.25,h[n+E]=.25,h[n+B]=a*.25,h[n+K]=-1.4,h[n+O]=2.2,h[n+Y]=.6,h[n+at]=.05,h[n+q]=.9);for(let o=0,u=Math.round((this.quality==="low"?4:11)*t);o<u;o++){const c=M()*$,f=p(.05,.17),i=this.soft.spawn(e.x+Math.sin(c)*f,e.y+p(-.02,.05),e.z+Math.cos(c)*f,p(.6,1.2),p(.006,.024),.005);if(i<0)return;h[i+I]=r*p(.2,.9)+Math.sin(c)*p(.2,1),h[i+E]=p(.4,1.9),h[i+B]=a*p(.2,.9)+Math.cos(c)*p(.2,1),h[i+D]=Ct,h[i+ot]=M()*$,h[i+ht]=p(-7,7),h[i+K]=-8,h[i+O]=1,h[i+W]=ct|Dt,h[i+J]=s,h[i+F]=h[i+R]=.8,h[i+T]=h[i+V]=.84,h[i+N]=h[i+G]=.92,h[i+q]=.25}}eaveSnow(e,r,a){const t=this.soft.d,h=this._ground(e,a),s=this._puff(mt,e,r-.5,a,p(.9,1.3),1,2.4,.9,M()<.5?1:0,.84,.88,.96,.4);s>=0&&(t[s+E]=-.6,t[s+K]=-5.5,t[s+O]=1.1,t[s+Y]=.35,t[s+at]=.12,t[s+q]=.9);for(let n=0;n<2;n++){const o=this.soft.spawn(e+p(-.2,.2),r,a+p(-.1,.1),p(1,1.6),p(.02,.055),.015);if(o<0)return;t[o+I]=p(-.2,.2),t[o+B]=p(-.2,.2),t[o+D]=Ct,t[o+ot]=M()*$,t[o+ht]=p(-4,4),t[o+K]=-9,t[o+O]=.5,t[o+W]=ct|Dt,t[o+J]=h,t[o+F]=t[o+R]=.9,t[o+T]=t[o+V]=.93,t[o+N]=t[o+G]=1,t[o+q]=.2}}roofSmoke(e,r,a,t){const h=this.soft.d,s=M()<.5,n=.8+.45*t,o=(s?1:.55)*n,u=this._puff(mt,e,r-o*.35+p(0,.15),a,p(.9,1.7),o,(s?3.3:2.1)*n,p(1.2,1.9),M()<.5?1:0,1.55,1.7,1.95,Math.min(1,.45+.55*t));if(u<0)return;const c=p(3.2,5.4)*n;if(h[u+I]=Xt.x*c,h[u+B]=Xt.z*c,h[u+E]=p(0,.8),h[u+K]=-1.3,h[u+O]=.35,h[u+Y]=.9,h[u+at]=.05,h[u+q]=.8,M()<.5){const f=this.soft.spawn(e+p(-.3,.3),r+p(0,.2),a+p(-.3,.3),p(.7,1.4),p(.014,.03),.012);if(f<0)return;const i=p(3.2,6.2)*n;h[f+F]=h[f+R]=.92,h[f+T]=h[f+V]=.96,h[f+N]=h[f+G]=1,h[f+Rt]=.9,h[f+lt]=At,h[f+D]=Tt,h[f+bt]=.02,h[f+I]=Xt.x*i,h[f+B]=Xt.z*i,h[f+E]=p(-.2,1.1),h[f+K]=-2.4,h[f+O]=.4,h[f+Y]=1,h[f+zt]=3,h[f+q]=.7}}breath(e,r,a=.5,t=0,h=0){const s=Math.min(1,Math.hypot(t,h)/5),n=(.17+.09*a)*(1-.25*s),o=this._puff(mt,e.x,e.y-n*.62,e.z,p(.6,.95)*(1-.6*s),n,n*(2.1+1.6*a)*(1-.3*s),1,M()<.5?1:0,.8,.86,.95,(.2+.16*a)*(1-.45*s));if(o<0)return;const u=this.soft.d,c=.55+.7*a;u[o+I]=r.x*c+t*.9,u[o+E]=Math.min(0,r.y*c)-.1,u[o+B]=r.z*c+h*.9,u[o+O]=2.6-1.7*s,u[o+Y]=.5*(1-.8*s),u[o+K]=0,u[o+at]=.16,u[o+q]=1.5,u[o+et]=.55}follow(e,r){e.post&&e.post.chars&&(e.post.chars.arm(e.characters),e.post.lean.game=e),this.air.follow(e,r)}shockwave(e,r=3,a,t=.5){const h=this.glow,s=h.d,n=e.x,o=e.z,u=Math.max(e.y,this._ground(n,o))+.04;l0(a,1.7,1.9,2.5),r>=1.2&&this.strike.wave(n,u,o,r,t,[wt,_t,gt]);let c=h.spawn(n,u,o,t*.75,r*.15,r*1.45);c>=0&&(s[c+lt]=xe,s[c+D]=$0,s[c+W]=nt|D0,s[c+i0]=.12+r*.05,s[c+ot]=M()*$,s[c+Ft]=-t*.08,s[c+et]=.5,s[c+q]=1.8,s[c+F]=wt*.3,s[c+T]=_t*.3,s[c+N]=gt*.3,s[c+R]=wt*.1,s[c+V]=_t*.1,s[c+G]=gt*.1),this.air.shock(n,u+.35,o,Math.min(5,r*1.4),.01,t*.6),r>=1.2&&Xt.push(n,o,Math.min(11,2+1.7*r),3+1.5*r)}impactLight(e,r,a=6,t=.12){l0(this.cold?10274047:r,1,.65,.35),this._light(e.x,e.y,e.z,wt,_t,gt,a,t,!1)}_autoLight(e,r,a,t,h,s,n,o){return this._light(e,r,a,t,h,s,n,o,!0)}_light(e,r,a,t,h,s,n,o,u){const c=this._ilSim,f=this._frame;let i=0,l=1/0;for(let m=0;m<Pt;m++){const d=m*4,_=this._il[m];if(c[d+1]>0&&c[d+3]===f){const y=_.position.x-e,g=_.position.y-r,b=_.position.z-a;if(y*y+g*g+b*b<1){if(u)return-1;i=m,l=-1;break}}const w=c[d+1]>0?c[d+2]*Math.pow(1-c[d]/c[d+1],2):-.5;w<l&&(l=w,i=m)}const v=i*4,x=this._il[i];return x.position.set(e,r,a),x.color.setRGB(t,h,s),x.intensity=n,c[v]=0,c[v+1]=Math.max(.01,o),c[v+2]=n,c[v+3]=f,i}dangerGlint(e,r=.5,a="thrust",t=1){const h=this.glow,s=h.d;r=Math.min(r,.35);let n=0;for(let v=0;v<e0;v++){if(this._follow[v].src===null){n=v;break}this._follow[v].t<this._follow[n].t&&(n=v)}const o=this._follow[n];o.src=e,o.pull=.25,o.t=r,this._place(o);const u=ft,c=ut,f=dt,i=yt*t;let l=h.spawn(u,c,f,r,.4*i,1.5*i);l>=0&&(s[l+D]=X0,s[l+xt]=a==="sweep"?2:1,s[l+W]=nt|T0|n0,s[l+J]=n,s[l+et]=.34,s[l+ot]=0,s[l+ht]=0,s[l+F]=13,s[l+T]=.5,s[l+N]=.34,s[l+R]=7,s[l+V]=.2,s[l+G]=.12,s[l+at]=.05,s[l+q]=.7),l=h.spawn(u,c,f,r,.12*i,.42*i),l>=0&&(s[l+D]=r0,s[l+W]=nt|T0|n0,s[l+J]=n,s[l+et]=.2,s[l+F]=4,s[l+T]=.13,s[l+N]=.08,s[l+R]=2,s[l+V]=.05,s[l+G]=.03,s[l+at]=.05,s[l+q]=1.2),l=h.spawn(u,c,f,r*.6,.08,.62*i),l>=0&&(s[l+D]=$0,s[l+W]=nt|D0|n0,s[l+J]=n,s[l+i0]=.006,s[l+et]=.45,s[l+q]=1.8,s[l+F]=2.4,s[l+T]=.1,s[l+N]=.07,s[l+R]=1.6,s[l+V]=.05,s[l+G]=.03),o.light=this._autoLight(o.x,o.y,o.z,1,.08,.05,3.5,r),o.frame=this._frame}glint(e,r=.35,a=null){const t=this.glow,h=t.d;let s=0;for(let u=0;u<e0;u++){if(this._follow[u].src===null){s=u;break}this._follow[u].t<this._follow[s].t&&(s=u)}const n=this._follow[s];n.src=e,n.pull=a&&a[4]||.25,n.t=r,this._place(n);const o=t.spawn(ft,ut,dt,r,.3*yt*(a?a[3]:1),yt*(a?a[3]:1));n.light=-1,o>=0&&(h[o+D]=X0,h[o+xt]=1,h[o+W]=nt|n0,h[o+J]=s,h[o+et]=.34,h[o+ot]=.5,h[o+ht]=0,h[o+F]=3.4,h[o+T]=4.4,h[o+N]=6,h[o+R]=1.2,h[o+V]=1.7,h[o+G]=2.6,h[o+at]=.12,h[o+q]=.9,a&&(h[o+F]=a[0],h[o+T]=a[1],h[o+N]=a[2],h[o+R]=a[0]*.4,h[o+V]=a[1]*.4,h[o+G]=a[2]*.4))}deathblowFlash(e,r){const a=this.glow,t=a.d,h=e.x,s=e.y,n=e.z,o=this._q.mult;let u=1,c=.25,f=0;r&&(u=r.x,c=r.y,f=r.z);const i=Math.sqrt(u*u+c*c+f*f)||1;u/=i,c/=i,f/=i;const l=this.camera.matrixWorld.elements,v=l[0],x=l[1],m=l[2],d=l[4],_=l[5],w=l[6];let y=u*v+c*x+f*m,g=u*d+c*_+f*w;const b=Math.hypot(y,g);b<.35?(y=M()<.5?-1:1,g=.45):(y/=b,g/=b),Math.abs(g)<.2&&(g=g<0?-.35:.35);const z=v*y+d*g,P=x*y+_*g,k=m*y+w*g;this._pull(h,s,n,.6);const tt=ft,H=ut,L=dt,A=yt;let U;U=a.spawn(tt,H,L,.06,.16*A,.3*A),U>=0&&(t[U+D]=x0,t[U+W]=nt|Lt,t[U+ot]=Math.atan2(g,y),t[U+vt]=2.4,t[U+et]=.3,t[U+q]=1.4,t[U+F]=1.6,t[U+T]=1.3,t[U+N]=1.2,t[U+R]=.6,t[U+V]=.25,t[U+G]=.4),this.air.shock(h,s,n,2.2,.018,.2),this._bloodSheet(h,s,n,z,P+.1,k,.8,.34),this._bloodSheet(h,s,n,-z,.35,-k,.46,.28);for(let rt=Math.round(44*o),kt=0;kt<rt;kt++)Wt(z,P,k),qt(z,P,k,.55),this._bloodDrop(h,s,n,Z,st+.15,Q,p(2,7.5),p(.008,.024),p(.005,.03),.03);this._autoLight(h,s,n,1,.55,.42,5,.12)}slashArc(e,r,a=1.6,t,h=.18){let s=this._arcN;if(s>=f0){s=0;let u=-1;for(let c=0;c<f0;c++)this._arc[c*16+12]>u&&(u=this._arc[c*16+12],s=c)}else this._arcN++;const n=this._arc,o=s*16;l0(t,2.2,2.8,4),n[o]=e.x,n[o+1]=e.y,n[o+2]=e.z,n[o+3]=a,r?(n[o+4]=r.x,n[o+5]=r.y,n[o+6]=r.z,n[o+7]=r.w):(n[o+4]=n[o+5]=n[o+6]=0,n[o+7]=1),n[o+8]=wt,n[o+9]=_t,n[o+10]=gt,n[o+11]=1,n[o+12]=0,n[o+13]=M()*7,n[o+14]=0,n[o+15]=0,this._arcDur[s]=Math.max(.02,h),this._arcGeo.instanceCount=this._arcN,this._arcMesh.visible=!0,this._arcBuf.needsUpdate=!0}createTrail(e={}){const r=new he(this,e,M,be);return this._trails.push(r),r}ringFlames(e,r,a,t=1,h=r){this.ringRadius=h,this.fire.feedRing(e,r,t)}createFire(e,r=1,a={}){const t=new ne(this,e,r,a,M);return this._fires.push(t),t}createWeaponFire(e={}){const r=new le(this,e,M);return this._weaponFires.push(r),r}clear(){this.soft.n=0,this.glow.n=0,this.soft.commit(),this.glow.commit(),this._decSim.fill(0),this._dec.fill(0),this._decActive=0,this._decMesh.visible=!1,this._decBuf.needsUpdate=!0,this._arcN=0,this._arcMesh.visible=!1,this.fire.clear(),this.strike.clear();for(let e=0;e<u0;e++){const r=this._sprays[e];r.active=!1,r.pos=null,r.dir=null}for(let e=0;e<e0;e++)this._follow[e].src=null;for(let e=0;e<Pt;e++)this._ilSim[e*4+1]=0,this._il[e].intensity=0}dispose(){const e=this.scene;for(;this._trails.length;)this._trails[this._trails.length-1].dispose();for(;this._fires.length;)this._fires[this._fires.length-1].dispose();for(;this._weaponFires.length;)this._weaponFires[this._weaponFires.length-1].dispose();for(;this.objects.length;){const r=this.objects[0];this._removeMesh(r),r.geometry.dispose(),r.material.dispose()}for(const r of this.distScene.children)r.geometry.dispose(),r.material.dispose();this.distScene.clear(),e.remove(this.root);for(const r of this._il)e.remove(r),r.dispose();this._il.length=0,this._atlas.dispose(),this._noise.dispose();for(const r in this.tex)this.tex[r].dispose()}}var Ze=Te;export{Te as VFX,Ze as default};
