import*as S from"three";import{wind as Q0}from"../wind.js";import{EAVES as le,RIDGES as ce,FLIP_FRAG as fe,FOG_VERT as Ut,FX as o0,SOFT_FRAG as Dt,loadFxTextures as ue,makeMaterial as at,markUpload as de,quadGeometry as Tt,v2 as Vt}from"./fx/shared.js";import{Fire as ve,FireSystem as pe,WeaponFire as me}from"./fx/fire.js";import{Trail as xe}from"./fx/trail.js";import{AmbientFx as we}from"./fx/ambient.js";import{Strikes as _e}from"./fx/strike.js";const $=Math.PI*2,gt={low:{mult:.45,snow:1200,embers:60,glowCap:640,softCap:256},medium:{mult:.7,snow:2100,embers:110,glowCap:1024,softCap:384},high:{mult:1,snow:3200,embers:170,glowCap:1536,softCap:640},ultra:{mult:1.4,snow:5200,embers:256,glowCap:2048,softCap:896}},ye=2048,ge=896,Me=5200,G0=256,nt=64,Mt=6,bt=4,rt=4,be=24,V0=4,J0=8,Nt=2,O0=V0+J0+Nt,ht=0,lt=1,ct=2,zt=3,V=4,B=5,N=6,h0=7,Kt=8,Wt=9,Ht=10,$t=11,T=12,s0=13,l0=14,g0=15,M0=16,ft=17,H=18,K=19,It=20,Xt=21,i0=22,c0=23,P=24,U=25,I=26,b0=27,F=28,E=29,G=30,r0=31,q=32,tt=33,Q=34,R0=35,O=36,J=37,ut=38,K0=39,z0=40,St=41,N0=42,jt=43,S0=44,U0=1,f0=2,Yt=4,Bt=8,Zt=16,L0=32,ze=64,Et=128,n0=256,dt=512,vt=1024,pt=2048,Ze=0,D0=1,Se=2,Qe=3,Le=4,Gt=5,Je=0,ts=1,et=2,Ae=3,es=4,_0=15,Lt=16,Qt=17,Jt=18,mt=19,te=20,ke=21,ee=32,T0=33,A0=34,se=35,Ot=40,xt=41,ie=42,ss=48,is=50;let st=305441741;function z(){st=st+1831565813|0;let A=Math.imul(st^st>>>15,1|st);return A=A+Math.imul(A^A>>>7,61|A)^A,((A^A>>>14)>>>0)/4294967296}function d(A,s){return A+(s-A)*z()}let Y=0,e0=0,Z=0,W0=1,H0=0,$0=0,At=0,kt=0,qt=1,k0=1,q0=1,C0=1,m0=0,x0=0,w0=0,P0=1;const qe=new S.Vector2,oe=new S.Color,Ct=[1,1,1],Ce=(A,s,h,n)=>(_t(A,s,h,n),Ct[0]=k0,Ct[1]=q0,Ct[2]=C0,Ct),Pt=new S.Vector3,ae=new S.Vector3,Pe=new S.Vector3,Ft=new S.Color,Fe=[1,2,3,5,6],Re=[0,4,7];function wt(){const A=z()*2-1,s=z()*$,h=Math.sqrt(1-A*A);Y=h*Math.cos(s),e0=A,Z=h*Math.sin(s)}function I0(A,s,h){if(Math.abs(s)<.995){const n=1/Math.sqrt(h*h+A*A);W0=-h*n,H0=0,$0=A*n}else W0=1,H0=0,$0=0;At=s*$0-h*H0,kt=h*W0-A*$0,qt=A*H0-s*W0}function y0(A,s,h,n){const r=1-z()*(1-n),e=Math.sqrt(Math.max(0,1-r*r)),o=z()*$,i=Math.cos(o)*e,a=Math.sin(o)*e;Y=A*r+W0*i+At*a,e0=s*r+H0*i+kt*a,Z=h*r+$0*i+qt*a}function _t(A,s,h,n){A==null?(k0=s,q0=h,C0=n):A.isColor?(k0=A.r,q0=A.g,C0=A.b):(Ft.set(A),k0=Ft.r,q0=Ft.g,C0=Ft.b)}function yt(A){return A=A<0?0:A>1?1:A,A*A*(3-2*A)}function t0(A,s,h){return yt((h-A)/(s-A))}class Ue{constructor(s,h){this.p=s;const n=s*s;this.g=new Float32Array(n*2);let r=h*2654435761>>>0;for(let e=0;e<n;e++){r=Math.imul(r^r>>>15,739982445)+2654435769>>>0,r=Math.imul(r^r>>>12,695872825)>>>0,r^=r>>>15;const o=(r>>>0)/4294967296*$;this.g[e*2]=Math.cos(o),this.g[e*2+1]=Math.sin(o)}}at(s,h){const n=this.p,r=this.g,e=Math.floor(s),o=Math.floor(h),i=s-e,a=h-o,u=(e%n+n)%n,f=(o%n+n)%n,c=(u+1)%n,l=(f+1)%n,t=(f*n+u)*2,p=(f*n+c)*2,x=(l*n+u)*2,m=(l*n+c)*2,v=r[t]*i+r[t+1]*a,_=r[p]*(i-1)+r[p+1]*a,w=r[x]*i+r[x+1]*(a-1),M=r[m]*(i-1)+r[m+1]*(a-1),y=i*i*i*(i*(i*6-15)+10),g=a*a*a*(a*(a*6-15)+10);return(v+(_-v)*y+(w+(M-w)*y-(v+(_-v)*y))*g)*1.5}}class B0{constructor(s,h,n){this.f=s,this.o=[];for(let r=0;r<h;r++)this.o.push(new Ue(s<<r,n+r*17+1))}at(s,h){let n=.5,r=0,e=0,o=this.f;for(let i=0;i<this.o.length;i++)r+=n*this.o[i].at(s*o,h*o),e+=n,n*=.5,o*=2;return r/e}}function De(){const s=new Uint8Array(262144),h=new B0(4,4,3),n=new B0(8,3,41),r=new B0(2,3,77),e=new B0(6,3,113);for(let i=0;i<256;i++)for(let a=0;a<256;a++){const u=(a+.5)/256,f=(i+.5)/256,c=(i*256+a)*4;s[c]=Math.max(0,Math.min(255,(.5+h.at(u,f)*.95)*255)),s[c+1]=Math.max(0,Math.min(255,(.5+n.at(u,f)*.95)*255)),s[c+2]=Math.max(0,Math.min(255,(.5+r.at(u,f)*.95)*255)),s[c+3]=Math.max(0,Math.min(255,(1-Math.abs(e.at(u,f))*2.2)*255))}const o=new S.DataTexture(s,256,256,S.RGBAFormat,S.UnsignedByteType);return o.wrapS=o.wrapT=S.RepeatWrapping,o.magFilter=S.LinearFilter,o.minFilter=S.LinearMipmapLinearFilter,o.generateMipmaps=!0,o.colorSpace=S.NoColorSpace,o.needsUpdate=!0,o}function Te(){const n=new Uint8Array(1048576),r=new B0(3,4,201),e=new B0(5,4,307),o=new B0(4,3,409),i=new B0(16,2,503);let a=0,u=0;const f=[];for(let t=0;t<4;t++){const p={bx:[0],by:[0],br:[d(.13,.17)],lx:[],ly:[],lw:[],dx:[],dy:[],dr:[],ox:z()*7,oy:z()*7},x=3+(z()*3|0);for(let v=0;v<x;v++){const _=z()*$,w=d(.07,.17);p.bx.push(Math.cos(_)*w),p.by.push(Math.sin(_)*w),p.br.push(d(.06,.12))}const m=3+(z()*3|0);for(let v=0;v<m;v++){const _=z()*$,w=d(.27,.42);p.lx.push(Math.cos(_)*w),p.ly.push(Math.sin(_)*w),p.lw.push(d(.008,.016))}for(let v=0;v<12;v++){const _=z()*$,w=d(.24,.44);p.dx.push(Math.cos(_)*w),p.dy.push(Math.sin(_)*w),p.dr.push(d(.008,.026))}f.push(p)}const c=(t,p,x)=>{const m=p-.5,v=x-.5,_=Math.sqrt(m*m+v*v)*2;switch(t){case 0:{const w=Math.max(0,1-_*_);a=Math.exp(-_*_*4.5)*w*w,u=Math.exp(-_*_*30);break}case 1:{const w=Math.max(0,1-_*_);a=Math.min(1,.4*Math.exp(-_*_*5)*w*w+Math.exp(-_*_*60)),u=Math.exp(-_*_*130);break}case 2:{const w=.5*(.22+.78*Math.pow(p,.7)),M=Math.abs(v)/w,y=Math.pow(p,.9)*(1-t0(.88,1,p));a=Math.exp(-M*M*3.2)*(1-t0(.7,1,M))*y,u=Math.exp(-M*M*14)*Math.pow(p,3)*(1-t0(.8,.98,p));break}case 3:{const w=Math.sqrt(((p-.7)/.26)**2+(v/.36)**2),M=1-t0(.78,1,w),y=.34*Math.pow(Math.min(1,p/.7),1.5),g=p<.7?(1-t0(y*.6,y+1e-4,Math.abs(v)))*t0(.02,.22,p):0;a=Math.max(M,g),u=Math.exp(-(((p-.74)/.07)**2+((x-.62)/.06)**2));break}case 4:case 5:case 6:{const w=t*1.37,M=r.at(p*.9+w,x*.9+w*.6),y=e.at(p*.8-w,x*.8+w);let g=(1-_)*1.35+M*1-.22;g=yt(g),a=Math.pow(g,1.6)*(1-t0(.75,1,_)),u=Math.max(0,Math.min(1,.58+v*.7+y*.55));break}case 7:case 14:{const w=t*.73,M=e.at(p*.55+w,x*.55-w),y=r.at(p*.8+w,x*.8+w);let g=(1-_)*1.7+M*1+y*.4-.4;g=yt(g);const b=Math.max(0,1-_*_);a=Math.pow(g,1.4)*b,u=yt((1-_)*1.9+M*.9-.95);break}case 8:case 9:case 10:case 11:{const w=f[t-8];let M=0;for(let b=0;b<w.bx.length;b++){const R=((m-w.bx[b])**2+(v-w.by[b])**2)/(w.br[b]*w.br[b]);M+=Math.exp(-R*1.1)}M+=o.at(p*1.6+w.ox,x*1.6+w.oy)*.22+i.at(p*.5+w.oy,x*.5)*.06;let y=t0(.42,.52,M),g=Math.min(1,Math.max(0,(M-.45)*1.1))*y;for(let b=0;b<w.lx.length;b++){const R=w.lx[b],C=w.ly[b],X=R*R+C*C;let W=(m*R+v*C)/X;W=W<0?0:W>1?1:W;const L=Math.sqrt((m-R*W)**2+(v-C*W)**2),k=w.lw[b]*(.45+.9*(1-W)+(W>.9?1.6:0)),D=1-t0(k-.008,k,L);D>y&&(y=D,g=Math.max(g,.4*D))}for(let b=0;b<w.dx.length;b++){const R=Math.sqrt((m-w.dx[b])**2+(v-w.dy[b])**2),C=1-t0(w.dr[b]-.009,w.dr[b],R);C>y&&(y=C,g=Math.max(g,.45*C))}a=y,u=g;break}case 12:{const w=Math.pow(Math.max(0,4*p*(1-p)),.42)*(.6+.4*t0(0,.55,p)),M=.44*w*(.8+.2*r.at(p*1.7,.31)),y=Math.abs(v)/Math.max(M,1e-4),g=.55+.45*t0(-.25,.2,i.at(p*.16+.2,x*1.7)),b=1-t0(.35,.9,p)*t0(.1,-.3,i.at(p*.3,x*2.3+.5));a=(1-t0(.5,1,y))*g*b*t0(0,.03,p)*(1-t0(.97,1,p)),u=Math.exp(-y*y*10)*w;break}case 13:{const w=_*.5,M=Math.atan2(v,m),y=.5+e.at(Math.cos(M)*.9+3.3,Math.sin(M)*.9+1.1)*1.1,g=.09+.365*Math.pow(Math.max(0,Math.min(1,y)),2);let b=1-t0(g*.72,g,w);const R=t0(.28,.42,i.at(p*.9,x*.9))*(1-t0(.3,.46,w))*t0(.1,.2,w);b=Math.max(b,R*.9),a=b,u=Math.max(0,1-w/g);break}case 15:{const y=m*.8-v*.6,g=m*.6+v*.8,b=Math.abs(y)*1.5+Math.abs(g)*.95+r.at(p*.6,x*.6)*.07;a=1-t0(.27,.34,b),u=Math.max(0,Math.min(1,.6+v*1.6));break}default:a=0,u=0}};for(let t=0;t<16;t++){const p=t%4*128,x=(t/4|0)*128;for(let m=0;m<128;m++)for(let v=0;v<128;v++){const _=(v+.5)/128,w=(m+.5)/128;c(t,_,w);const M=Math.min(v,m,127-v,127-m),y=M<3?M/3:1,g=((x+m)*512+p+v)*4;n[g]=Math.sqrt(Math.max(0,Math.min(1,a*y)))*255,n[g+1]=Math.sqrt(Math.max(0,Math.min(1,u*y)))*255,n[g+2]=0,n[g+3]=255}}const l=new S.DataTexture(n,512,512,S.RGBAFormat,S.UnsignedByteType);return l.wrapS=l.wrapT=S.ClampToEdgeWrapping,l.magFilter=S.LinearFilter,l.minFilter=S.LinearMipmapLinearFilter,l.generateMipmaps=!0,l.colorSpace=S.NoColorSpace,l.needsUpdate=!0,l}const Rt=`
uniform vec3 uAmbient;
uniform vec3 uMoon;
uniform vec4 uPLPos[${O0}];
uniform vec3 uPLCol[${O0}];
vec3 vfxLight(vec3 wp) {
  vec3 L = uAmbient + uMoon * 0.5;
  for (int i = 0; i < ${O0}; i++) {
    vec3 d = uPLPos[i].xyz - wp;
    float d2 = dot(d, d);
    float q = d2 * uPLPos[i].w;
    float win = clamp(1.0 - q * q, 0.0, 1.0);
    L += uPLCol[i] * (win * win / (d2 + 0.3));
  }
  return L * 0.31831;
}
`,Ve=`
uniform vec3 uMoonDir;
// kd: where the strongest lamp near by stands, as seen from the sprite (right, up, towards the lens); kc: what arrives from it.
void vfxLight4(vec3 wp, vec3 R, vec3 U, out vec3 lr, out vec3 ll, out vec3 lt, out vec3 lb, out vec3 kd, out vec3 kc) {
  vec3 a = uAmbient * 0.5; float mr = dot(uMoonDir, R), mu = dot(uMoonDir, U), best = 1e-4; kd = vec3(0.0, 1.0, 0.0); kc = vec3(0.0);
  lr = a * 0.5 + uMoon * max(mr, 0.0); ll = a * 0.5 + uMoon * max(-mr, 0.0); lt = a + uMoon * (max(mu, 0.0) + 0.15); lb = a * 0.6 + uMoon * max(-mu, 0.0);
  for (int i = 0; i < ${O0}; i++) {
    vec3 d = uPLPos[i].xyz - wp; float d2 = dot(d, d), q = d2 * uPLPos[i].w, win = clamp(1.0 - q * q, 0.0, 1.0);
    vec3 E = uPLCol[i] * (win * win / (d2 + 0.3)); d /= sqrt(d2 + 0.05); float r = dot(d, R), u = dot(d, U), e = E.r + E.g + E.b;
    if (e > best) { best = e; kc = E; kd = vec3(r, u, dot(d, vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))); }
    lr += E * max(r, 0.0); ll += E * max(-r, 0.0); lt += E * (max(u, 0.0) + 0.1); lb += E * (max(-u, 0.0) + 0.1);
  }
  // powder beside a brazier is bright, not a white cut-out: the more light there is on it, the less each further bit adds
  const vec3 Y = vec3(0.30, 0.50, 0.20); float k = 0.31831 * 1.30 / (1.0 + 2.0 * 0.31831 * max(max(dot(lr, Y), dot(ll, Y)), max(dot(lt, Y), dot(lb, Y))));
  lr *= k; ll *= k; lt *= k; lb *= k;
}
`,X0=(A,s)=>Vt(A.parts[s].slice(0,2)),ne=`
in vec4 iPosSize;
in vec4 iVelLen;
in vec4 iColor;
in vec4 iShape;   // shape id, rotation, mode, param
uniform float uViewH;
out vec2 vUv;
out vec4 vColor;
flat out vec4 vShape;
${Ut}
#ifdef LIT
uniform float uLitGain;
flat out vec3 vLr; flat out vec3 vLl; flat out vec3 vLt; flat out vec3 vLb; flat out vec3 vKd; flat out vec3 vKc; flat out vec3 vMd;
${Rt}
${Ve}
#endif
void main() {
  float size = iPosSize.w;
  float mode = iShape.z;
  vec2 c = position.xy;
  vec4 mv = viewMatrix * vec4(iPosSize.xyz, 1.0);
  float dist = max(-mv.z, 0.01);
  float pix = 2.0 * dist / (projectionMatrix[1][1] * uViewH);   // world size of one pixel at this depth
  float fade = smoothstep(0.12, 0.5, -mv.z); vec2 along = vec2(1.0, 0.0);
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
    if (iShape.x < 33.5) {                 // powder on the ground, baked as seen from a little above: the foot of the picture reaches out over the ground towards the lens
      float v0 = iShape.x < 32.5 ? ${o0.puff.foot[0].toFixed(3)} : ${o0.puff.foot[1].toFixed(3)}, sn = clamp((cameraPosition.y - iPosSize.y) / dist, 0.10, 0.90), sq = clamp(0.5 + 1.7 * sn, 0.70, 1.10), h = c.y + 0.5;
      vp = mv.xyz + vec3(c.x * size * iVelLen.w, (h - v0) * size * sq, 0.0);
      vp *= 1.0 - min((1.0 - h) * v0 * size * sq * sqrt(1.0 - sn * sn) / sn + 0.03, dist * 0.5) / dist;      // (drawn nearer along the line of sight: the same place on the picture, but in front of the paving)
      R *= mir;
    } else if (mode < 4.5) {               // standing, turned to the camera; iVelLen.w = aspect
      vec3 wp = iPosSize.xyz + R * (c.x * size * iVelLen.w) + vec3(0.0, (c.y + 0.5) * size, 0.0);
      vp = (viewMatrix * vec4(wp, 1.0)).xyz; R *= mir;
    } else {                               // thrown from a point along iVelLen.xyz; the sheet always falls downwards; iVelLen.w = aspect
      vec3 dv = mat3(viewMatrix) * normalize(iVelLen.xyz + vec3(1e-5)); float l = length(dv.xy);
      vec2 ax = l > 0.02 ? dv.xy / l : vec2(1.0, 0.0), sd = vec2(-ax.y, ax.x) * (ax.x < 0.0 ? -1.0 : 1.0) * mir; float len = (c.x + 0.44) * size * iVelLen.w;
      vp = mv.xyz + vec3(ax * (len * clamp(l, 0.45, 1.0)) + sd * ((c.y - 0.02) * size), 0.0) + vec3(0.0, 0.0, dv.z * len * 0.5);
      vec3 R0 = R; R = R0 * ax.x + U * ax.y; U = R0 * sd.x + U * sd.y; mir = 1.0;
    }
    if (mir < 0.0) vUv.x = 1.0 - vUv.x;
#ifdef LIT
    vfxLight4(iPosSize.xyz + vec3(0.0, size * 0.25, 0.0), R, U, vLr, vLl, vLt, vLb, vKd, vKc); vMd = vec3(dot(uMoonDir, R), dot(uMoonDir, U), dot(uMoonDir, vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])));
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
    vp = mix(tailV, headV, t) + vec3(side * c.x * w + axis * (t - 0.5) * w, 0.0); along = axis;
    vUv = vec2(t, c.x + 0.5);
  } else {                                 // flat on the ground (normal +Y)
    float cs = cos(iShape.y), sn = sin(iShape.y);
    vec2 q = c * size;
    vec3 wp = iPosSize.xyz + vec3(q.x * cs - q.y * sn, 0.0, q.x * sn + q.y * cs);
    vp = (viewMatrix * vec4(wp, 1.0)).xyz;
  }
  vColor = vec4(iColor.rgb, iColor.a * fade);
#ifdef LIT
  if (abs(iShape.x - 3.0) < 0.5) {         // a drop of blood is lit like the sheets: from four sides, with a lamp and the moon to mirror
    vec3 X = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), R = X * along.x + Y * along.y, U = Y * along.x - X * along.y;
    vfxLight4(iPosSize.xyz, R, U, vLr, vLl, vLt, vLb, vKd, vKc); vMd = vec3(dot(uMoonDir, R), dot(uMoonDir, U), dot(uMoonDir, vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))); vColor.rgb *= uLitGain;
  } else if (iShape.x < 31.5) { vColor.rgb *= vfxLight(iPosSize.xyz) * uLitGain + vec3(iShape.w); vLr = vLl = vLt = vLb = vKd = vKc = vMd = vec3(0.0); } else vColor.rgb *= uLitGain * (iShape.x > 39.5 ? 1.0 : 0.80);
#endif
  vShape = vec4(iShape.x, iShape.w, abs(iShape.x - 3.0) < 0.5 || abs(iShape.x - 21.0) < 0.5 ? iShape.y * 7.3 : iPosSize.x + iPosSize.z, size);
  fxFog(-vp.z);
  gl_Position = projectionMatrix * vec4(vp, 1.0);
  if (vColor.a <= 0.0005 || size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,re=`
uniform sampler2D uAtlas;
uniform sampler2D uNoise;
in vec2 vUv;
in vec4 vColor;
flat in vec4 vShape;
${Dt}
#ifdef LIT
uniform sampler2D uPuff; uniform sampler2D uPuffMv; uniform sampler2D uBlood; uniform sampler2D uBloodMv;
flat in vec3 vLr; flat in vec3 vLl; flat in vec3 vLt; flat in vec3 vLb; flat in vec3 vKd; flat in vec3 vKc; flat in vec3 vMd;
uniform vec3 uMoon;
${fe}
// Blood is a dark liquid with a wet skin. n: its surface (right, up, towards the lens), th: how much of it the light has to pass (0 a film .. 1 a fingertip deep).
vec3 wet(vec3 n, float th) {
  vec3 L = vLr * max(n.x + 0.10, 0.0) + vLl * max(0.10 - n.x, 0.0) + vLt * max(n.y + 0.15, 0.0) + vLb * max(0.15 - n.y, 0.0) + (vLt + vLb + vLr + vLl) * 0.20 * n.z;
  L = mix(vec3(dot(L, vec3(0.30, 0.45, 0.25))), L, 0.35); L *= 1.25 / (0.45 + dot(L, vec3(0.95)));   // neither black in the moon nor glowing in the flash of a blow, but the side away from the light stays dark (post.js knows blood by its colour: dark, and as blue as it is green)
  vec3 alb = mix(vec3(0.255, 0.0105, 0.0066), vec3(0.052, 0.0015, 0.0012), sqrt(th));                    // light goes through a film and comes back red; where it is deep next to nothing does
  // The skin: the sky above mirrored in what faces up and in every edge, the moon and the nearest lamp as small hard lights.
  float e = 1.0 - n.z, fr = 0.030 + 0.34 * e * e * e; vec3 V = vec3(0.0, 0.0, 1.0);
  float m = max(dot(n, normalize(vMd + V)), 0.0), k = max(dot(n, normalize(vKd + V)), 0.0); m *= m; m *= m; m *= m; k *= k; k *= k; k *= k;      // (to the eighth; the rest below)
  vec3 sky = vLt * (0.35 + 0.65 * max(n.y, 0.0)) + vLb * (0.10 + 0.25 * max(-n.y, 0.0)) + (vLr * max(n.x, 0.0) + vLl * max(-n.x, 0.0)) * 0.5, hot = vKc / (1.0 + 0.35 * dot(vKc, vec3(0.33)));
  return alb * vColor.rgb * L + (mix(vec3(dot(sky, vec3(0.33))), sky, 0.6) * fr * 1.5 + uMoon * (m * m * m * m * 1.9 + m * 0.10) + hot * (k * k * k * k * 1.5 + k * 0.08)) * (0.35 + 0.65 * smoothstep(0.02, 0.30, th));
}
vec4 flipSprite(float shape, float t) {
  t = clamp(t > 1.5 ? t - 2.0 : t, 0.0, 1.0);
  if (shape < 39.5) {                      // powder and smoke: 0 kick, 1 land, 2 wisp, 3 knock
    vec2 part = shape < 33.5 ? (shape < 32.5 ? ${X0(o0.puff,0)} : ${X0(o0.puff,1)}) : shape < 34.5 ? ${X0(o0.puff,2)} : ${X0(o0.puff,3)};
    float fr = t * (part.y - 1.001), f0 = floor(fr);
    vec4 q = flip(uPuff, uPuffMv, vUv, part.x + f0, part.x + min(f0 + 1.0, part.y - 1.0), fr - f0, ${Vt(o0.puff.grid)}, ${o0.puff.mv});
    float n = texture(uNoise, vUv * 1.7 + vShape.z).g * 0.6 + texture(uNoise, vUv * 5.3 - vShape.z).r * 0.4, a = q.g * q.g, er = 0.02 + 0.10 * t;
    a = clamp((a * mix(0.70, 1.3, n) - er * (1.0 - a)) / (1.0 - er * 0.5), 0.0, 1.0);            // no two alike, and thinning out along their own texture
    vec3 L = vLt * (0.40 + 0.95 * q.r) + vLb * (0.90 - 0.75 * q.r) + (vLr * clamp(q.b * 1.6 - 0.35, 0.0, 1.2) + vLl * clamp(1.25 - q.b * 1.6, 0.0, 1.2)) * 0.8;
    L = mix(vec3(dot(L, vec3(0.30, 0.50, 0.20))), L, 0.45);      // (snow is white: it takes the brightness of a lamp more than its colour)
    a = clamp(a * vColor.a, 0.0, 1.0) * soft(shape < 33.5 ? 0.10 : 0.25 * vShape.w);
    return vec4(vColor.rgb * L * a, a);
  }
  vec2 part = shape < 40.5 ? ${X0(o0.blood,0)} : shape < 41.5 ? ${X0(o0.blood,1)} : ${X0(o0.blood,2)};
  float fr = t * (part.y - 1.001), f0 = floor(fr);
  vec4 q = flip(uBlood, uBloodMv, vUv, part.x + f0, part.x + min(f0 + 1.0, part.y - 1.0), fr - f0, ${Vt(o0.blood.grid)}, ${o0.blood.mv});
  // G: up to a quarter how much of the texel is covered at all, above that how deep the liquid is there. At the end of its life the last films go first, then the strings.
  float w = max(fwidth(q.g) * 0.9, 0.035), cut = 0.14 + 0.30 * smoothstep(0.62, 1.0, t), cov = smoothstep(cut - w, cut + w, q.g), th = clamp((q.g - 0.27) / 0.73, 0.0, 1.0); th *= th;
  vec2 n = clamp((q.rb * 2.0 - 1.004) * 1.30, -1.0, 1.0); float l2 = dot(n, n); if (l2 > 0.94) { n *= sqrt(0.94 / l2); l2 = 0.94; }
  float a = cov * mix(0.62, 0.98, smoothstep(0.0, 0.22, th)) * vColor.a * soft(0.08);
  return vec4(wet(vec3(n, sqrt(1.0 - l2)), th) * a, a);
}
// One drop on its way, drawn out while the shutter is open, or a string of them that has not parted yet. Along x, the head at 1.
vec4 dropSprite() {
  float sd = fract(vShape.z * 3.17), x = vUv.x, y = vUv.y * 2.0 - 1.0, k = 1.0 + floor(sd * 2.99), b = x * k, c = fract(b) * 2.0 - 1.0;
  float bead = sqrt(max(1.0 - c * c, 0.0)), one = x < 0.72 ? 0.80 * pow(x / 0.72, 1.4) : 0.80 * sqrt(max(1.0 - pow((x - 0.72) / 0.28, 2.0), 0.0)), many = max(bead * (0.45 + 0.30 * fract(sd * 7.7 + floor(b) * 0.37)), 0.12 * smoothstep(0.0, 0.1, x) * smoothstep(1.0, 0.9, x));
  float hw = k < 1.5 ? one : many, p = y / max(hw, 0.03), w = max(fwidth(y) / max(hw, 0.03), 0.05), cov = 1.0 - smoothstep(1.0 - w, 1.0 + w * 0.5, abs(p));
  float nx = k < 1.5 ? smoothstep(0.55, 1.0, x) * 0.7 - 0.12 : c * 0.55; vec2 n = vec2(nx, clamp(p, -0.95, 0.95) * sqrt(1.0 - nx * nx)); float a = cov * vColor.a * soft(0.05);
  return vec4(wet(vec3(n, sqrt(max(1.0 - dot(n, n), 0.0))), 0.10 + 0.35 * hw) * a, a);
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
  if (shape > 2.5 && shape < 3.5) { gl_FragColor = fogged(dropSprite()); return; }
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
    } else if (shape > 20.5) {             // a fibre torn out of cloth: a short bent thread
      float y = p.y - (0.55 * sin(p.x * 2.6 + vShape.z * 9.0) + 0.25 * sin(p.x * 6.0 + vShape.z * 23.0)), w = max(fwidth(y), 0.16);
      a = (1.0 - smoothstep(0.12, 0.12 + w, abs(y))) * (1.0 - smoothstep(0.75, 1.0, q.x)); g = 0.6;
    } else if (shape > 19.5) {             // the way of a spark while the shutter is open: a hair-thin line, whitest just behind the head
      float y = p.y * p.y, u = vUv.x;
      a = exp(-y * 7.0) * (1.0 - y) * smoothstep(0.0, 0.55, u) * (1.0 - smoothstep(0.90, 1.0, u)); g = a * smoothstep(0.35, 0.90, u) * exp(-y * 20.0);
    } else {                               // smooth glow (no texture -> no banding at HDR intensities)
      float w2 = max(0.0, 1.0 - d * d);
      a = exp(-d * d * 4.5) * w2 * w2;
      g = exp(-d * d * 36.0) * 0.6;
    }
  }
#ifdef LIT
  float al = clamp(a * vColor.a, 0.0, 1.0);
  al *= soft(0.05 + 0.25 * vShape.w);
  vec3 lc = vColor.rgb * mix(0.5, 1.0, g);
  gl_FragColor = fogged(vec4(lc * al, al));
#else
  // emissive: additive by default; atlas shapes may set param (0..1) to also occlude what is behind them (ink)
  float m = max(vColor.r, max(vColor.g, vColor.b));
  gl_FragColor = fogged(vec4((vColor.rgb * a + vec3(m) * g * 0.45) * vColor.a, clamp(a * vColor.a, 0.0, 1.0) * occ) * soft(0.05 + 0.2 * vShape.w));
#endif
}
`,Ne=`
in vec4 iPosRot;    // xyz, rotation
in vec4 iSizeTile;  // size x, size z, tile, alpha
in vec4 iNormal;    // normal xyz, how much snow there is to soak (0..1)
in vec4 iAge;       // seconds since it landed, seed, -, -
out vec2 vUv;
out vec3 vL;
out vec3 vWp;
flat out vec4 vD; flat out vec4 vKd; flat out vec3 vKc;
${Rt}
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
  vKd = vec4(0.0); vKc = vec3(0.0); float best = 1e-4;      // the lamp that is strongest here: a wet floor mirrors it
  for (int i = 0; i < ${O0}; i++) { vec3 d = uPLPos[i].xyz - iPosRot.xyz; float d2 = dot(d, d), w = clamp(1.0 - d2 * d2 * uPLPos[i].w * uPLPos[i].w, 0.0, 1.0); vec3 E = uPLCol[i] * (w * w / (d2 + 0.6)); float e = E.r + E.g + E.b; if (e > best) { best = e; vKc = E; vKd = vec4(uPLPos[i].xyz, 1.0); } }
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  if (iSizeTile.w <= 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,Ie=`
uniform sampler2D uStains;    // 4 x 2 stains: R soak, G wet, B depth
in vec2 vUv;
in vec3 vL;
in vec3 vWp;
flat in vec4 vD; flat in vec4 vKd; flat in vec3 vKc;
uniform vec3 uMoonDir; uniform vec3 uMoon; uniform vec3 uAmbient;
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
  vec3 wet = mix(vec3(0.125, 0.0050, 0.0036), vec3(0.042, 0.0014, 0.0011), q.b), old = mix(vec3(0.066, 0.010, 0.008), vec3(0.034, 0.006, 0.005), q.b);
  float film = clamp(0.35 + 0.85 * q.b + 0.5 * (0.5 - rough), 0.0, 1.0);      // deep it is nearly black, drawn out thin the ground shows through it
  vec3 c = mix(wet, old, dry) * mix(1.25, 0.55, film); float ca = core * mix(0.95, 0.80, dry) * mix(0.62, 1.0, film), ha = halo * mix(0.42, 0.30, dry) * (1.0 - core);
  vec3 hc = mix(vec3(0.20, 0.012, 0.012), vec3(0.11, 0.020, 0.016), dry);
  float a = (ca + ha) * vD.y;
  // At rest it is dark red, never black: a floor of light under it; and a flash of sparks near by does not make it leap up.
  vec3 L = vL / (1.0 + 0.55 * max(vL.r, max(vL.g, vL.b))); L = max(L * 1.25, vec3(0.30, 0.20, 0.22));
  // Fresh, it stands on the stone as a skin of liquid with a rounded rim: it mirrors the night sky, the moon and the nearest fire. What the snow and the cold take from it goes dull from the rim inward.
  float fresh = 1.0 - smoothstep(3.0, 13.0, age + 3.0 * (1.0 - q.b)), h = q.b * 0.012 + (g1 - 0.5) * 0.0010 * fine * (1.0 - 0.7 * q.b); vec3 dx = dFdx(vWp), dy = dFdy(vWp);
  vec2 dh = vec2(dFdx(h), dFdy(h)); vec3 r1 = cross(dy, vec3(0.0, 1.0, 0.0)), r2 = cross(vec3(0.0, 1.0, 0.0), dx); float det = dot(dx, r1); vec3 gr = (r1 * dh.x + r2 * dh.y) * sign(det) / max(abs(det), 1e-9); gr *= min(1.0, 0.9 / max(length(gr), 1e-4));
  vec3 V = normalize(cameraPosition - vWp), N = normalize(vec3(0.0, 1.0, 0.0) - gr), K = normalize(vKd.xyz - vWp); float nv = max(dot(N, V), 0.0), fr = 0.035 + 0.42 * pow(1.0 - nv, 4.0);
  vec3 gl = uAmbient * (fr * 0.95) + uMoon * (pow(max(dot(N, normalize(V + uMoonDir)), 0.0), 60.0) * 0.90 + fr * 0.16) + vKc / (1.0 + 0.3 * dot(vKc, vec3(0.33))) * ((pow(max(dot(N, normalize(V + K)), 0.0), 70.0) * 1.0 + fr * 0.22) * vKd.w);
  gl = mix(vec3(dot(gl, vec3(0.30, 0.45, 0.25))), gl, 0.55);
  gl_FragColor = vec4(((c * ca + hc * ha) * mix(1.9, 1.5, fresh) * L + gl * (ca * fresh * (0.45 + 0.55 * film))) * vD.y, a);
}
`,Be=`
in vec4 iPosR;
in vec4 iQuat;
in vec4 iColor;
in vec4 iAnim;   // t (0..1), seed
out vec2 vUv;
out vec4 vColor;
flat out vec2 vAnim;
${Ut}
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
`,Ee=`
uniform sampler2D uNoise;
in vec2 vUv;
in vec4 vColor;
flat in vec2 vAnim;
${Dt}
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
`,Ge=`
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
${Ut}
${Rt}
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
`,Oe=`
in vec2 vUv;
in vec4 vCol;
in float vKind; in vec3 vLump;
${Dt}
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
`;class he{constructor(s,h,n,r){this.max=s,this.cap=s,this.n=0,this.d=new Float32Array(s*S0),this.buf=new S.InstancedInterleavedBuffer(this.d,S0,1),this.buf.setUsage(S.DynamicDrawUsage),this.range={start:0,count:0};const e=Tt(!0);e.setAttribute("iPosSize",new S.InterleavedBufferAttribute(this.buf,4,0)),e.setAttribute("iVelLen",new S.InterleavedBufferAttribute(this.buf,4,4)),e.setAttribute("iColor",new S.InterleavedBufferAttribute(this.buf,4,8)),e.setAttribute("iShape",new S.InterleavedBufferAttribute(this.buf,4,12)),e.instanceCount=0,this.geometry=e,this.mesh=new S.Mesh(e,h),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=n,this.mesh.visible=!1,this.mesh.onBeforeRender=r}spawn(s,h,n,r,e,o){if(this.n>=this.cap)return-1;const i=this.d,a=this.n++*S0;return i.fill(0,a,a+S0),i[a+ht]=s,i[a+lt]=h,i[a+ct]=n,i[a+ft]=r,i[a+It]=e,i[a+Xt]=o,i[a+zt]=e,i[a+h0]=1,i[a+i0]=1,i[a+jt]=1,i[a+q]=1,i[a+P]=i[a+U]=i[a+I]=i[a+b0]=1,i[a+F]=i[a+E]=i[a+G]=1,i[a+St]=z(),a}commit(){const s=this.n;this.geometry.instanceCount=s,this.mesh.visible=s>0,s>0&&de(this.buf,this.range,s*S0)}}class Ke{constructor(s,h,n={}){this.scene=s,this.camera=h,this._groundFn=typeof n.groundHeight=="function"?n.groundHeight:null,this._flashRate=n.hitStopFlashRate??.3,this._ro=n.renderOrder??10,this._layer=n.layer??0,n.seed!==void 0&&(st=n.seed|0),this.quality=gt[n.quality]?n.quality:"high",this._q=gt[this.quality],this._time=0,this._wind=new S.Vector3(.5,0,.2),this._snow=0,this._embers=0,this._bounds=18,this._fall=0,this._rise=0,this._snowT=0,this._fallSpeed=1.05,this._windOff=new S.Vector3,this._trails=[],this._fires=[],this._weaponFires=[],this._forks={n:0,d:new Float32Array(96)},this._cutAt={frame:-1,x:1,y:0,z:0};const r=Te(),e=De();this._atlas=r,this._noise=e,this.rnd=z;const o=ue(n.lite??this.quality==="low");this.tex=o.T,this.ready=o.ready,this.root=new S.Group,this.root.matrixAutoUpdate=!1,s.add(this.root),this.fxScene=new S.Scene,this.distScene=new S.Scene,this.fxScene.matrixAutoUpdate=this.distScene.matrixAutoUpdate=!1,this._soft=!1,this._softMats=[],this.objects=[],this.ringRadius=3,this.eaves=le,this.ridges=ce,this._follow=[];for(let l=0;l<rt;l++)this._follow.push({src:null,pull:0,x:0,y:0,z:0,px:0,py:0,pz:0,light:-1,frame:0,t:0});this.softU={tDepth:{value:null},uDepthP:{value:new S.Vector4(.1,100,1,1)},uFxFog:{value:new S.Vector4(0,0,0,0)}},this.U={uAtlas:{value:r},uNoise:{value:e},uViewH:{value:1080},uTime:{value:0},uAmbient:{value:new S.Vector3(.1,.14,.24)},uMoon:{value:new S.Vector3(.35,.45,.7)},uPLPos:{value:new Float32Array(O0*4)},uPLCol:{value:new Float32Array(O0*3)},uMoonDir:{value:new S.Vector3(.3,.5,-.8).normalize()},uWind:{value:this._wind},uLitGain:{value:n.particleLightGain??2.5}};const i=this.U,a=(l,t,p,x,m)=>{const v=l.getRenderTarget();i.uViewH.value=v?v.height:l.getDrawingBufferSize(qe).y,m.uniformsNeedUpdate=!0};this._onBefore=a;const u=this.lightU={uAmbient:i.uAmbient,uMoon:i.uMoon,uPLPos:i.uPLPos,uPLCol:i.uPLCol},f=this.softU,c=this.tex;this._softMat=at(ne,re,{uAtlas:i.uAtlas,uNoise:i.uNoise,uViewH:i.uViewH,uLitGain:i.uLitGain,uMoonDir:i.uMoonDir,uPuff:{value:c.puff},uPuffMv:{value:c.puffmv},uBlood:{value:c.blood},uBloodMv:{value:c.bloodmv},...u,...f},{defines:{LIT:1}}),this._glowMat=at(ne,re,{uAtlas:i.uAtlas,uNoise:i.uNoise,uViewH:i.uViewH,uInk:{value:c.ink},...f}),this.soft=new he(ge,this._softMat,this._ro+2,a),this.glow=new he(ye,this._glowMat,this._ro+6,a),this._softMats.push(this._softMat,this._glowMat);{const l=Tt(!0);this._dec=new Float32Array(nt*16),this._decBuf=new S.InstancedInterleavedBuffer(this._dec,16,1),this._decBuf.setUsage(S.DynamicDrawUsage),l.setAttribute("iPosRot",new S.InterleavedBufferAttribute(this._decBuf,4,0)),l.setAttribute("iSizeTile",new S.InterleavedBufferAttribute(this._decBuf,4,4)),l.setAttribute("iNormal",new S.InterleavedBufferAttribute(this._decBuf,4,8)),l.setAttribute("iAge",new S.InterleavedBufferAttribute(this._decBuf,4,12)),l.instanceCount=nt,this._decSim=new Float32Array(nt*6),this._decNext=0,this._decActive=0,this._decMat=at(Ne,Ie,{uStains:{value:c.stains},uMoonDir:i.uMoonDir,...u},{polygonOffset:!0}),this._decMesh=new S.Mesh(l,this._decMat),this._decMesh.frustumCulled=!1,this._decMesh.matrixAutoUpdate=!1,this._decMesh.renderOrder=this._ro,this._decMesh.visible=!1}{const l=Tt(!0),t=G0+Me,p=new Float32Array(t*4),x=new Float32Array(t*4);for(let m=0;m<t;m++)p[m*4]=z(),p[m*4+1]=z(),p[m*4+2]=z(),p[m*4+3]=z(),x[m*4]=z(),x[m*4+1]=z(),x[m*4+2]=z(),x[m*4+3]=m<G0?1:0;for(let m=0;m<G0;m++)p[m*4+3]=(m+.5)/G0;l.setAttribute("iSeed",new S.InstancedBufferAttribute(p,4)),l.setAttribute("iRnd",new S.InstancedBufferAttribute(x,4)),l.instanceCount=G0+this._q.snow,this._snowGeo=l,this._snowU={uCam:{value:new S.Vector3},uFwd:{value:new S.Vector3(0,0,-1)},uBox:{value:new S.Vector4(18,0,0,0)},uWindOff:{value:this._windOff},uWindVel:{value:new S.Vector4(0,0,0,1)},uAmb:{value:new S.Vector4(0,0,1,1)},uViewH:i.uViewH,uCamVel:{value:new S.Vector3},uPush:{value:new Float32Array(12)},uPushK:{value:new Float32Array(3)},uPushOn:{value:0},...u,...f},this._pushN=0,this._pushK=new Float32Array(3),this._pushT=new Float32Array(3),this._camP=new S.Vector3,this._camHas=!1,this._snowMat=at(Ge,Oe,this._snowU),this._snowMesh=new S.Mesh(l,this._snowMat),this._snowMesh.frustumCulled=!1,this._snowMesh.matrixAutoUpdate=!1,this._snowMesh.renderOrder=this._ro+1,this._snowMesh.visible=!1,this._snowMesh.onBeforeRender=a,this._snowGain=1.6,this._softMats.push(this._snowMat)}{const x=new S.InstancedBufferGeometry,m=new Float32Array(246),v=new Float32Array(164),_=new Uint16Array(240);for(let w=0;w<=40;w++){const M=w/40,y=(M-.5)*2.75,g=Math.sin(y),b=Math.cos(y);m[w*6]=g*.52,m[w*6+1]=0,m[w*6+2]=-b*.52,m[w*6+3]=g,m[w*6+4]=0,m[w*6+5]=-b,v[w*4]=M,v[w*4+1]=0,v[w*4+2]=M,v[w*4+3]=1}for(let w=0;w<40;w++){const M=w*2,y=w*6;_[y]=M,_[y+1]=M+1,_[y+2]=M+2,_[y+3]=M+1,_[y+4]=M+3,_[y+5]=M+2}x.setIndex(new S.BufferAttribute(_,1)),x.setAttribute("position",new S.BufferAttribute(m,3)),x.setAttribute("uv",new S.BufferAttribute(v,2)),this._arc=new Float32Array(Mt*16),this._arcBuf=new S.InstancedInterleavedBuffer(this._arc,16,1),this._arcBuf.setUsage(S.DynamicDrawUsage),x.setAttribute("iPosR",new S.InterleavedBufferAttribute(this._arcBuf,4,0)),x.setAttribute("iQuat",new S.InterleavedBufferAttribute(this._arcBuf,4,4)),x.setAttribute("iColor",new S.InterleavedBufferAttribute(this._arcBuf,4,8)),x.setAttribute("iAnim",new S.InterleavedBufferAttribute(this._arcBuf,4,12)),x.instanceCount=0,this._arcGeo=x,this._arcN=0,this._arcDur=new Float32Array(Mt),this._arcMat=at(Be,Ee,{uNoise:i.uNoise,...f}),this._softMats.push(this._arcMat),this._arcMesh=new S.Mesh(x,this._arcMat),this._arcMesh.frustumCulled=!1,this._arcMesh.matrixAutoUpdate=!1,this._arcMesh.renderOrder=this._ro+5,this._arcMesh.visible=!1}this._il=[],this._ilSim=new Float32Array(V0*4);for(let l=0;l<V0;l++){const t=new S.PointLight(16777215,0,9,2);t.castShadow=!1,t.position.set(0,-50,0),this._ilSim[l*4+1]=0,s.add(t),this._il.push(t)}this._frame=0,this._sprays=[];for(let l=0;l<bt;l++)this._sprays.push({active:!1,pos:null,dir:null,px:0,py:0,pz:0,dx:0,dy:1,dz:0,t:0,dur:0,acc:0,mist:0});this._addMesh(this._decMesh,!0);for(const l of[this._snowMesh,this.soft.mesh,this._arcMesh,this.glow.mesh])this._addMesh(l);this.fire=new pe(this,be,Nt),this.air=new we(this,Rt),this.strike=new _e(this,z),this._plIdx=new Int16Array(J0),this._plD=new Float32Array(J0),this.setQuality(this.quality)}_addMesh(s,h){this.objects.push(s),this._layer!==0&&s.layers.set(this._layer),(h?this.scene:this.root).add(s)}_removeMesh(s){s.parent&&s.parent.remove(s);const h=this.objects.indexOf(s);h>=0&&this.objects.splice(h,1)}_registerSoft(s,h){if(h){s.defines.SOFT=1,s.depthTest=!1,s.needsUpdate=!0;return}this._softMats.push(s),this._applySoft(s)}_applySoft(s){this._soft?s.defines.SOFT=1:delete s.defines.SOFT,s.depthTest=!this._soft,s.needsUpdate=!0}setSeparatePass(s){if(s!==this._soft){this._soft=s,(s?this.fxScene:this.scene).add(this.root);for(const h of this._softMats)this._applySoft(h);s||this.softU.uFxFog.value.set(0,0,0,0)}}renderPass(s,h,n,r,e,o){const i=this.softU,a=s.getClearColor(oe),u=s.getClearAlpha(),f=s.autoClear;return i.tDepth.value=e,i.uFxFog.value.set(o.fogColor.r,o.fogColor.g,o.fogColor.b,o.fogDensity*Math.min(2,Math.exp(-(h.matrixWorld.elements[13]-o.fogBase)*o.fogHeightFalloff))),s.setClearColor(0,0),s.autoClear=!0,i.uDepthP.value.set(h.near,h.far,1/n.width,1/n.height),s.setRenderTarget(n),s.render(this.fxScene,h),s.setClearColor(a,u),s.autoClear=f,i.tDepth.value=null,r?this.renderDist(s,h,r,e):!1}renderDist(s,h,n,r){const e=this.distScene.children;let o=!1;for(let c=0;c<e.length&&!o;c++)o=e[c].visible;if(!o)return!1;const i=this.softU,a=s.getClearColor(oe),u=s.getClearAlpha(),f=s.autoClear;return i.tDepth.value=r,i.uDepthP.value.set(h.near,h.far,1/n.width,1/n.height),s.setClearColor(0,0),s.autoClear=!0,s.setRenderTarget(n),s.render(this.distScene,h),s.setClearColor(a,u),s.autoClear=f,i.tDepth.value=null,!0}_ground(s,h){return this._groundFn!==null?this._groundFn(s,h):0}_pull(s,h,n,r){const e=this.camera.matrixWorld.elements,o=e[12]-s,i=e[13]-h,a=e[14]-n,u=Math.sqrt(o*o+i*i+a*a)||1,f=Math.min(r,u*.5),c=f/u;m0=s+o*c,x0=h+i*c,w0=n+a*c,P0=(u-f)/u}pulled(s){return s.set(m0,x0,w0)}push(s,h,n,r){const e=this._pushN=(this._pushN+1)%3,o=this._snowU.uPush.value,i=this._snowU.uPushK.value;o[e*4]=s,o[e*4+1]=h,o[e*4+2]=n,o[e*4+3]=.2,i[e]=Math.min(1.5,.75*r),this._pushK[e]=i[e],this._pushT[e]=0}_updatePush(s){const h=this._snowU.uPush.value,n=this._snowU.uPushK.value;let r=0;for(let e=0;e<3;e++){if(n[e]<=0)continue;const o=this._pushT[e]+=s,i=Math.min(1,o/.9);h[e*4+3]=.2+5.6*(1-(1-i)*(1-i)),n[e]=i>=1?0:this._pushK[e]*(1-i)*(1-i),n[e]>0&&(r=1)}this._snowU.uPushOn.value=r}powder(s,h,n,r,e,o,i){return this._puff(T0,s,h,n,r,e,o,.8,z()<.5?1:0,.84,.88,.96,i)}setQuality(s){gt[s]&&(this.quality=s,this._q=gt[s],this.glow.cap=Math.min(this.glow.max,this._q.glowCap),this.soft.cap=Math.min(this.soft.max,this._q.softCap),this.glow.n>this.glow.cap&&(this.glow.n=this.glow.cap),this.soft.n>this.soft.cap&&(this.soft.n=this.soft.cap),this._snowGeo.instanceCount=G0+this._q.snow)}setAmbient(s={}){s.snow!==void 0&&(this._snow=Math.max(0,Math.min(1,s.snow))),s.embers!==void 0&&(this._embers=Math.max(0,Math.min(1,s.embers))),s.wind&&this._wind.copy(s.wind),s.bounds!==void 0&&s.bounds>0&&s.bounds!==this._bounds&&(this._bounds=s.bounds,this._fall=0,this._rise=0,this._windOff.set(0,0,0)),s.snowBrightness!==void 0&&(this._snowGain=s.snowBrightness),s.fallSpeed!==void 0&&(this._fallSpeed=s.fallSpeed)}setLightColors(s={}){s.ambient&&this.U.uAmbient.value.set(s.ambient.r,s.ambient.g,s.ambient.b),s.moon&&this.U.uMoon.value.set(s.moon.r,s.moon.g,s.moon.b),s.moonDir&&(this.U.uMoonDir.value=s.moonDir),s.particleGain!==void 0&&(this.U.uLitGain.value=s.particleGain)}update(s,h){s>=0||(s=0),h>=s||(h=s);const n=s+(h-s)*this._flashRate;this._time+=s,this._frame++,this.U.uTime.value=this._time%4096,this._updateSprays(s),this.fire.update(s),this.air.update(s,n),this._updateLights(n),this._updateFollow(s),this._updatePool(this.soft,s,n),this._updatePool(this.glow,s,n),this.soft.commit(),this.glow.commit(),this._updateDecals(s),this._updateArcs(n),this.strike.update(n),this._updatePush(s),this._updateSnow(s)}_place(s){const h=s.src,n=h.matrixWorld;if(n!==void 0)s.x=n.elements[12],s.y=n.elements[13],s.z=n.elements[14];else{const r=typeof h=="function"?h(Pt)||Pt:h;s.x=r.x,s.y=r.y,s.z=r.z}this._pull(s.x,s.y,s.z,s.pull),s.px=m0,s.py=x0,s.pz=w0}_updateFollow(s){for(let h=0;h<rt;h++){const n=this._follow[h];if(n.src!==null){if((n.t-=s)<-.1){n.src=null;continue}this._place(n),n.light>=0&&this._ilSim[n.light*4+3]===n.frame&&this._il[n.light].position.set(n.x,n.y,n.z)}}}_updatePool(s,h,n){const r=this._forks;r.n=0;const e=s.d,o=s.n,i=this._groundFn,a=this._wind.x,u=this._wind.y,f=this._wind.z;let c=0;for(let l=0;l<o;l++){let t=l*S0;const p=e[t+O]|0,x=(p&U0)!==0?n:h,m=e[t+M0]+x;let v=e[t+ft];if(m>=v)continue;if(c!==l&&(e.copyWithin(c*S0,t,t+S0),t=c*S0),c++,e[t+M0]=m,m<0){e[t+$t]=0;continue}let _=e[t+V],w=e[t+B],M=e[t+N];if(x>0&&(p&n0)===0){w+=e[t+H]*x;const j=e[t+z0];if(j!==0){const a0=e[t+St]*40;_+=Math.sin(m*2.3+a0)*j*x,M+=Math.cos(m*1.9+a0*1.7)*j*x}const j0=e[t+K];if(j0!==0){const a0=1/(1+j0*x),F0=e[t+J];if(F0!==0){const Z0=a*F0,E0=u*F0,ot=f*F0;_=Z0+(_-Z0)*a0,w=E0+(w-E0)*a0,M=ot+(M-ot)*a0}else _*=a0,w*=a0,M*=a0}const v0=e[t+ht]+_*x,p0=e[t+ct]+M*x;let Y0=e[t+lt]+w*x;if((p&(f0|Zt))!==0){let a0=e[t+Q];if(i!==null&&Y0<a0+.6&&(a0=i(v0,p0),e[t+Q]=a0),(p&Zt)!==0){const F0=a0+e[t+zt]*.34;Y0<F0&&(Y0=F0,w<0&&(w=0))}else if(Y0<=a0+.012&&w<0){if((p&Yt)!==0){this._dropletSplat(v0,a0,p0,_,M,e[t+It]),c--;continue}if((p&L0)!==0){c--;continue}const F0=e[t+tt],Z0=-w;Y0=a0+.012,w=Z0*F0*(.7+.5*z());const E0=Z0*.22;if(_=_*.68+d(-E0,E0),M=M*.68+d(-E0,E0),Z0<1.6){e[t+O]=p|L0;const ot=m+.08+.3*e[t+St];ot<v&&(v=ot,e[t+ft]=v)}}}e[t+ht]=v0,e[t+lt]=Y0,e[t+ct]=p0,e[t+V]=_,e[t+B]=w,e[t+N]=M}if((p&pt)!==0){const j=this._follow[e[t+Q]];e[t+ht]=j.px,e[t+lt]=j.py,e[t+ct]=j.pz}const y=e[t+c0];y!==0&&(e[t+s0]+=y*x);const g=m/v,b=e[t+It],R=e[t+Xt],C=e[t+i0];let X;(p&Et)!==0?(X=g<C?g/C:1-(g-C)/(1-C),X=X*X*(3-2*X)):X=C===1?g:Math.pow(g,C);const W=b+(R-b)*X;e[t+zt]=W;const L=e[t+jt],k=L===1?g:Math.pow(g,L);if((p&vt)!==0){if(e[t+U]>0&&m>e[t+U]&&(e[t+U]=0,r.n<12)){const v0=r.n++*8,p0=r.d;p0[v0]=e[t+ht],p0[v0+1]=e[t+lt],p0[v0+2]=e[t+ct],p0[v0+3]=_,p0[v0+4]=w,p0[v0+5]=M,p0[v0+6]=e[t+zt],p0[v0+7]=e[t+P]*Math.exp(-m*e[t+F])}const j=Math.exp(-m*e[t+F]),j0=e[t+P]*j;e[t+Kt]=j0,e[t+Wt]=j0*(.21+.56*j),e[t+Ht]=j0*.5*j*j*j*j}else e[t+Kt]=e[t+P]+(e[t+F]-e[t+P])*k,e[t+Wt]=e[t+U]+(e[t+E]-e[t+U])*k,e[t+Ht]=e[t+I]+(e[t+G]-e[t+I])*k;let D=e[t+b0];const u0=e[t+r0];u0>0&&g<u0&&(D*=g/u0);const d0=e[t+q];if(d0>0){const j=1-g;D*=d0===1?j:d0===2?j*j:d0===.5?Math.sqrt(j):Math.pow(j,d0)}const it=e[t+N0];if(it>0&&(D*=1-it*(.5+.5*Math.sin(m*70+e[t+St]*90))),e[t+$t]=D,(p&ze)!==0)e[t+h0]=e[t+ut]+(e[t+K0]-e[t+ut])*X;else if(e[t+l0]===D0){const j=e[t+R0];e[t+h0]=Math.sqrt(_*_+w*w+M*M)*(m<j?m:j)}(p&dt)!==0&&(e[t+g0]=Math.min(g,.999)+e[t+K0]),(p&Bt)!==0&&(e[t+g0]=2*e[t+ut]/(W>1e-4?W:1e-4))}s.n=c;for(let l=0;l<r.n;l++){const t=l*8,p=r.d,x=Math.sqrt(p[t+3]*p[t+3]+p[t+4]*p[t+4]+p[t+5]*p[t+5]),m=.35*x+.7;for(let v=2+(z()*2.4|0);v>0&&(wt(),!!this._spark(p[t],p[t+1],p[t+2],p[t+3]*.8+Y*m,p[t+4]*.8+e0*m,p[t+5]*.8+Z*m,d(.07,.18),p[t+6]*.75,Math.min(14,p[t+7]*1.5),6,.02,3.5,e[S0+Q],!0));v--);}}_updateLights(s){const h=this.U.uPLPos.value,n=this.U.uPLCol.value,r=this._ilSim;for(let c=0;c<V0;c++){const l=this._il[c],t=c*4;let p=0;if(r[t+1]>0){r[t]+=s;const x=r[t]/r[t+1];if(x>=1)r[t+1]=0;else{const m=1-x;p=r[t+2]*m*m}}l.intensity=p,h[c*4]=l.position.x,h[c*4+1]=l.position.y,h[c*4+2]=l.position.z,h[c*4+3]=1/81,n[c*3]=l.color.r*p,n[c*3+1]=l.color.g*p,n[c*3+2]=l.color.b*p}const e=this._fires,o=this._plIdx,i=this._plD,a=this.camera.matrixWorld.elements;let u=0;for(let c=0;c<e.length;c++){const l=e[c].position,t=(l.x-a[12])*(l.x-a[12])+(l.z-a[14])*(l.z-a[14]);let p=u;if(u<J0)u++;else{if(t>=i[u-1])continue;p=u-1}for(;p>0&&i[p-1]>t;)i[p]=i[p-1],o[p]=o[p-1],p--;i[p]=t,o[p]=c}for(let c=0;c<J0;c++){const l=V0+c;if(c<u){const t=e[o[c]],p=t.lightIntensity*t.intensity*t.flicker,x=t.lightRange;h[l*4]=t.position.x,h[l*4+1]=t.position.y+.55*t.scale,h[l*4+2]=t.position.z,h[l*4+3]=1/(x*x),n[l*3]=t.color.r*p,n[l*3+1]=t.color.g*p,n[l*3+2]=t.color.b*p}else h[l*4+3]=1,n[l*3]=n[l*3+1]=n[l*3+2]=0}const f=this._weaponFires;for(let c=0;c<Nt;c++){const l=V0+J0+c;if(c<f.length){const t=f[c],p=t.lightIntensity*t.intensity*t.flicker;h[l*4]=t.mid.x,h[l*4+1]=t.mid.y,h[l*4+2]=t.mid.z,h[l*4+3]=1/49,n[l*3]=t.color.r*p,n[l*3+1]=t.color.g*p,n[l*3+2]=t.color.b*p}else h[l*4+3]=1,n[l*3]=n[l*3+1]=n[l*3+2]=0}}_fireEmber(s){const h=this.glow,n=s.scale,r=s.position,e=z()*$,o=Math.sqrt(z())*.26*n,i=h.spawn(r.x+Math.cos(e)*o,r.y+d(.1,.8)*n,r.z+Math.sin(e)*o,d(1,3),d(.009,.021),.004);if(i<0)return;const a=h.d;a[i+V]=d(-.3,.3),a[i+B]=d(1.1,2.7)*Math.sqrt(n),a[i+N]=d(-.3,.3),a[i+l0]=D0,a[i+T]=et,a[i+R0]=.03,a[i+H]=.6,a[i+K]=.9,a[i+J]=.8,a[i+z0]=4.5,a[i+O]=vt,a[i+P]=10,a[i+F]=d(.45,1),a[i+N0]=.55,a[i+q]=.5,a[i+r0]=.04,a[i+i0]=2}_bladeEmber(s,h,n,r,e,o){const i=this.glow,a=.15+.85*z(),u=z(),f=(n.x-s.x)*(1-a)+(r.x-h.x)*a,c=(n.y-s.y)*(1-a)+(r.y-h.y)*a,l=(n.z-s.z)*(1-a)+(r.z-h.z)*a,t=n.x+(r.x-n.x)*a-f*u,p=n.y+(r.y-n.y)*a-c*u,x=n.z+(r.z-n.z)*a-l*u,m=i.spawn(t,p,x,d(.35,1),d(.009,.02),.004);if(m<0)return!1;const v=i.d,_=e*.4;return v[m+V]=f*_+d(-.7,.7),v[m+B]=c*_+d(.3,1.7),v[m+N]=l*_+d(-.7,.7),v[m+M0]=u*o,v[m+l0]=D0,v[m+T]=et,v[m+R0]=.035,v[m+H]=-2.2,v[m+K]=1.8,v[m+J]=.5,v[m+z0]=5,v[m+P]=10,v[m+F]=d(1.2,2.4),v[m+N0]=.45,v[m+q]=.5,v[m+O]=vt|f0|L0,v[m+Q]=this._ground(t,x),!0}_puff(s,h,n,r,e,o,i,a,u,f,c,l,t){const p=this.soft,x=o0.puff.parts[s-ee],m=p.spawn(h,n,r,e,x[3]*o,x[3]*i);if(m<0)return-1;const v=p.d;return v[m+l0]=Le,v[m+T]=s,v[m+h0]=x[2]/x[3]*a*(s===T0?1.2:1),v[m+K0]=u*2,v[m+O]=dt,v[m+P]=v[m+F]=f,v[m+U]=v[m+E]=c,v[m+I]=v[m+G]=l,v[m+b0]=t,v[m+i0]=.6,v[m+q]=.5,m}_fireSmoke(s){const h=s.scale,n=s.position,r=d(1.5,2.1)*h,e=this._puff(A0,n.x+d(-.12,.12)*h,n.y+d(.75,1)*h,n.z+d(-.12,.12)*h,d(2.4,3.4),r,r*2.6,.9,z()<.5?1:0,.1,.095,.095,d(.22,.34));if(e<0)return;const o=this.soft.d;o[e+V]=d(-.1,.1),o[e+B]=d(.7,1.1),o[e+N]=d(-.1,.1),o[e+K]=.5,o[e+J]=.8,o[e+H]=.2,o[e+r0]=.22,o[e+q]=1.2}_updateDecals(s){if(this._decActive===0){this._decMesh.visible=!1;return}const h=this._decSim,n=this._dec;let r=0;for(let e=0;e<nt;e++){const o=e*6,i=e*16;if(h[o+5]===0)continue;const a=h[o]+=s,u=h[o+1];if(a>=u){h[o+5]=0,n[i+7]=0;continue}if(r++,a<0){n[i+7]=0;continue}const f=.72+.28*yt(a/.1);n[i+4]=h[o+3]*f,n[i+5]=h[o+4]*f;const c=a>u-3?(u-a)/3:1,l=a<.06?a/.06:1;n[i+7]=h[o+2]*c*l,n[i+12]=a}this._decActive=r,this._decMesh.visible=!0,this._decBuf.needsUpdate=!0}_spawnDecal(s,h,n,r,e,o,i,a){const u=this._decNext;this._decNext=(u+1)%nt;const f=this._dec,c=this._decSim,l=u*16,t=u*6,p=this._groundFn;let x=0,m=0,v=1,_=0;if(p!==null){x=p(s,h);const M=.15,y=p(s-M,h)-p(s+M,h),g=p(s,h-M)-p(s,h+M),b=1/Math.sqrt(y*y+4*M*M+g*g);m=y*b,v=2*M*b,_=g*b}f[l]=s,f[l+1]=x,f[l+2]=h;const w=e!==null;w||(e=z()*$),f[l+3]=e,f[l+4]=n,f[l+5]=r,f[l+6]=w?Fe[z()*5|0]:Re[z()*3|0],f[l+7]=0,f[l+8]=m,f[l+9]=v,f[l+10]=_,f[l+11]=.8,f[l+12]=0,f[l+13]=z(),f[l+14]=0,f[l+15]=0,c[t+5]===0&&this._decActive++,c[t]=-o,c[t+1]=a,c[t+2]=i,c[t+3]=n,c[t+4]=r,c[t+5]=1,this._decMesh.visible=!0}_dropletSplat(s,h,n,r,e,o){if(z()>.36)return;const i=o*d(5,10),a=Math.sqrt(r*r+e*e);this._spawnDecal(s,n,i*(1+Math.min(.8,a*.16)),i,a>.6?this._dirRot(r,e):null,0,d(.75,.95),d(16,24))}_dirRot(s,h){return Math.atan2(h,-s)}_updateArcs(s){const h=this._arcN;if(h===0){this._arcMesh.visible=!1;return}const n=this._arc,r=this._arcDur;let e=0;for(let o=0;o<h;o++){const i=o*16,a=n[i+12]+s/r[o];a>=1||(e!==o&&(n.copyWithin(e*16,i,i+16),r[e]=r[o]),n[e*16+12]=a,e++)}this._arcN=e,this._arcGeo.instanceCount=e,this._arcMesh.visible=e>0,e>0&&(this._arcBuf.needsUpdate=!0)}_updateSnow(s){const h=this._snow>.001||this._embers>.001;this._snowMesh.visible=h;const n=this._bounds,r=8*n,e=this._snowU;this._fall=(this._fall+this._fallSpeed*s)%r,this._rise=(this._rise+.45*s)%r,this._snowT=(this._snowT+s)%64;const o=this._windOff;if(o.x=(o.x+this._wind.x*s)%r,o.z=(o.z+this._wind.z*s)%r,!h)return;const i=this.camera.matrixWorld.elements,a=Math.sqrt(i[8]*i[8]+i[10]*i[10]),u=e.uCamVel.value,f=this._camP;if(s>1e-4&&this._camHas){let c=(i[12]-f.x)/s,l=(i[13]-f.y)/s,t=(i[14]-f.z)/s;const p=Math.sqrt(c*c+l*l+t*t),x=p>40?0:p>7?7/p:1;u.x+=(c*x-u.x)*.35,u.y+=(l*x-u.y)*.35,u.z+=(t*x-u.z)*.35}s>1e-4&&(f.set(i[12],i[13],i[14]),this._camHas=!0),e.uCam.value.set(i[12],i[13],i[14]),a>1e-4&&e.uFwd.value.set(-i[8]/a,0,-i[10]/a),e.uBox.value.set(n,this._fall,this._rise,this._snowT),e.uWindVel.value.set(this._wind.x,this._wind.y,this._wind.z,this._fallSpeed),e.uAmb.value.set(this._snow,this._embers*(this._q.embers/G0),this._snowGain,1)}_updateSprays(s){if(!(s<=0))for(let h=0;h<bt;h++){const n=this._sprays[h];if(!n.active)continue;if(n.pos!==null){const i=typeof n.pos=="function"?n.pos(Pt)||Pt:n.pos;n.px=i.x,n.py=i.y,n.pz=i.z}if(n.dir!==null){const i=typeof n.dir=="function"?n.dir(ae)||ae:n.dir,a=Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z)||1;n.dx=i.x/a,n.dy=i.y/a,n.dz=i.z/a}if(n.t+=s,n.t>=n.dur){n.active=!1,n.pos=null,n.dir=null;continue}const r=n.t/n.dur,e=.5+.5*Math.sin(n.t*$*4.5-1.2),o=(.5+.5*e*e)*Math.pow(1-r,.6);for(n.acc+=150*o*this._q.mult*s,I0(n.dx,n.dy,n.dz);n.acc>=1;)n.acc-=1,y0(n.dx,n.dy,n.dz,.975),this._bloodDrop(n.px,n.py,n.pz,Y,e0,Z,d(3,6)*(.45+.55*o),d(.009,.022),z()*s,.036);n.mist+=s,n.mist>.14&&(n.mist=0,this._bloodSheet(n.px,n.py,n.pz,n.dx+d(-.15,.15),n.dy+d(-.1,.2),n.dz+d(-.15,.15),d(.55,.8)*(.45+.6*o),d(.34,.42),xt,.1))}}_spark(s,h,n,r,e,o,i,a,u,f,c,l,t,p){const x=this.glow,m=d(.002,.016),v=x.spawn(s+r*m,h+e*m,n+o*m,i,a,a*.5);if(v<0)return!1;const _=x.d;return _[v+M0]=m,_[v+V]=r,_[v+B]=e,_[v+N]=o,_[v+l0]=D0,_[v+T]=te,_[v+R0]=c,_[v+H]=p?-4:-11.5,_[v+K]=l,_[v+tt]=d(.28,.52),_[v+Q]=t,_[v+O]=vt|(p?U0:f0),_[v+P]=u,_[v+F]=f,_[v+q]=.35,_[v+N0]=.22,_[v+i0]=2,u>8&&z()<.16&&(_[v+U]=d(.05,.22)),!0}_sparkFan(s,h,n,r,e,o,i,a,u,f,c,l,t,p,x){I0(r,e,o);const m=d(-.9,.9),v=Math.cos(m),_=Math.sin(m),w=W0*v+At*_,M=H0*v+kt*_,y=$0*v+qt*_;for(let g=0;g<i;g++){const b=z()<.72?1:-1,R=z(),C=a+(u-a)*R*R,X=d(-.42,.42),W=d(-.05,.75);let L=w*b+r*W,k=M*b+e*W+X+p,D=y*b+o*W;const u0=1/(Math.sqrt(L*L+k*k+D*D)||1);L=(L*u0+d(-.12,.12))*C,k=k*u0*C,D=(D*u0+d(-.12,.12))*C;const d0=z();if(!this._spark(s,h,n,L,k,D,f*d(.45,1.25),c*(d0<.12?1:.62)*d(.8,1.2),l*(d0<.12?1.3:1),t*d(.75,1.7),d(.017,.026),d(1.2,3),x,!1))return}}_filings(s,h,n,r,e,o,i,a){const u=this.glow,f=u.d;for(let c=0;c<i;c++){y0(r,e,o,-.5);const l=d(.5,3.4)*a,t=u.spawn(s+d(-.05,.05),h+d(-.05,.05),n+d(-.05,.05),d(.35,.95),d(.008,.016),.004);if(t<0)return;f[t+V]=Y*l,f[t+B]=e0*l+.5,f[t+N]=Z*l,f[t+l0]=D0,f[t+T]=et,f[t+R0]=.012,f[t+H]=d(-2.6,-.9),f[t+K]=d(3.5,6),f[t+z0]=1.6,f[t+J]=.4,f[t+O]=vt,f[t+P]=9,f[t+F]=d(.6,1.5),f[t+q]=.5,f[t+N0]=.5,f[t+i0]=2}}sparks(s,h,n="deflect",r=1){if(this.cold&&(n==="deflect"||n==="guard")){this.frost(s,h,n==="guard"?r*.55:r);return}const e=this.glow,o=e.d,i=this._q.mult,a=s.x,u=s.y,f=s.z;let c=0,l=1,t=0;if(h){const _=Math.sqrt(h.x*h.x+h.y*h.y+h.z*h.z);_>1e-5&&(c=h.x/_,l=h.y/_,t=h.z/_)}const p=this._ground(a,f),x=r,m=Math.sqrt(x);let v;if(n==="deflect"){this._pull(a,u,f,.25);const _=m0,w=x0,M=w0,y=P0*m,g=d(-.5,.5);v=e.spawn(_,w,M,.07,.14*y,.36*y),v>=0&&(o[v+O]=U0|n0,o[v+T]=mt,o[v+i0]=.4,o[v+q]=1.6,o[v+P]=7*x,o[v+U]=4.6*x,o[v+I]=2.4*x,o[v+F]=3,o[v+E]=1.2,o[v+G]=.3),v=e.spawn(_,w,M,.09,.3*y,.52*y),v>=0&&(o[v+O]=U0|n0,o[v+T]=Lt,o[v+s0]=g,o[v+h0]=2.1,o[v+i0]=.35,o[v+q]=1.5,o[v+P]=4.6*x,o[v+U]=3.6*x,o[v+I]=2.5*x,o[v+F]=2.2,o[v+E]=1,o[v+G]=.35),I0(c,l,t);for(let b=Math.round(14*x*i),R=0;R<b;R++){y0(c,l,t,-.25);const C=d(14,30)*m;if(!this._spark(a,u,f,Y*C,e0*C,Z*C,d(.08,.17),d(.008,.015),12,4,d(.022,.038),10,p,!0))break}this._sparkFan(a,u,f,c,l,t,Math.round(62*x*i),2.4*m,14.5*m,.7,.0145,13,3,.22,p);for(let b=Math.round(7*x*i),R=0;R<b;R++){y0(c,l,t,0);const C=d(1.4,4.2);if(!this._spark(a,u,f,Y*C,e0*C+1.6,Z*C,d(.8,1.5),d(.016,.025),9,1.7,.03,.9,p,!1))break}this._filings(a,u,f,c,l,t,Math.round(34*x*i),m),this._smokeWisp(a,u,f,1,.34*Math.min(1,x),.55*m,1.7*m,.3),x>.7&&this.air.shock(a,u,f,1.5*m,.016*x,.16),this._autoLight(a+c*.15,u+l*.15,f+t*.15,1,.62,.3,8*x,.14)}else if(n==="guard")this._pull(a,u,f,.2),v=e.spawn(m0,x0,w0,.055,.1*m*P0,.26*m*P0),v>=0&&(o[v+O]=U0|n0,o[v+T]=mt,o[v+i0]=.4,o[v+q]=1.6,o[v+P]=4*x,o[v+U]=1.9*x,o[v+I]=.55*x,o[v+F]=2,o[v+E]=.6,o[v+G]=.1),this._sparkFan(a,u,f,c,l,t,Math.round(14*x*i),1.4*m,6.2*m,.42,.0105,6,4.6,-.05,p),this._smokeWisp(a,u,f,1,.28*Math.min(1,x),.45,1.3,.26),this._autoLight(a,u,f,1,.55,.22,2.6*x,.09);else if(n==="hit")this._pull(a,u,f,.2),v=e.spawn(m0,x0,w0,.045,.06,.18*m*P0),v>=0&&(o[v+O]=U0|n0,o[v+T]=mt,o[v+q]=1.5,o[v+P]=4*x,o[v+U]=2.8*x,o[v+I]=1.5*x,o[v+F]=2,o[v+E]=.9,o[v+G]=.3),this._sparkFan(a,u,f,c,l,t,Math.max(4,Math.round(16*x*i)),2.5*m,11*m,.42,.012,10,3.6,.1,p),this._cutAt.frame===this._frame&&this.knock(s,this._cutAt,Pe.set(c,l,t),x,!0);else{I0(c,l,t);for(let y=Math.round(26*x*i),g=0;g<y;g++){y0(c,l,t,0);const b=d(1.5,6.5)*m,R=(Y*c+e0*l+Z*t)*.5;if(!this._spark(a,u+.02,f,(Y-c*R)*b,(e0-l*R)*b+.5,(Z-t*R)*b,d(.25,.7),d(.009,.015),8,3.6,d(.024,.042),d(1.5,3),p,!1))break}const _=this.soft,w=_.d,M=Math.round(8*x*i);for(let y=0;y<M;y++){y0(c,l,t,.3);const g=d(1.5,4.5);if(v=_.spawn(a,u+.03,f,d(.4,.8),d(.015,.035),.012),v<0)break;w[v+V]=Y*g,w[v+B]=e0*g+.8,w[v+N]=Z*g,w[v+T]=_0,w[v+s0]=z()*$,w[v+c0]=d(-14,14),w[v+H]=-12,w[v+K]=.8,w[v+tt]=.25,w[v+O]=f0,w[v+Q]=p,w[v+P]=w[v+F]=.3,w[v+U]=w[v+E]=.3,w[v+I]=w[v+G]=.32,w[v+q]=.3}this.dust(s,.6*x),this._autoLight(a,u+.2,f,1,.55,.2,2.5*x,.1)}}fleck(s,h,n,r,e,o,i,a){if(i){const p=this.soft,x=p.d,m=d(.01,.026),v=p.spawn(s,h,n,d(.28,.6),m,m*.6);if(v<0)return;x[v+V]=r*1.2,x[v+B]=e*1.2,x[v+N]=o*1.2,x[v+T]=_0,x[v+s0]=z()*$,x[v+c0]=d(-9,9),x[v+H]=-7,x[v+K]=1.6,x[v+q]=.4,x[v+P]=x[v+F]=.012,x[v+U]=x[v+E]=.014,x[v+I]=x[v+G]=.022;return}const u=this.glow,f=u.d,c=d(.004,.008),l=u.spawn(s,h,n,d(.22,.65),c,c*.4);if(l<0)return;const t=d(.6,1.8);f[l+V]=r,f[l+B]=e,f[l+N]=o,f[l+l0]=D0,f[l+T]=te,f[l+R0]=d(.018,.034),f[l+K]=d(2.2,4.5),f[l+H]=d(-2.6,.5),f[l+z0]=2.2,f[l+P]=a.x*t,f[l+U]=a.y*t,f[l+I]=a.z*t,f[l+F]=a.x*.35,f[l+E]=a.y*.35,f[l+G]=a.z*.35,f[l+q]=.8,f[l+N0]=.5}fibres(s,h){const n=this.soft,r=n.d,e=this._ground(s.x,s.z)+.02;for(let o=0;o<16;o++){wt();const i=d(.8,3.6),a=o<11?d(.006,.017):d(.022,.036),u=o>=11,f=h.x*i+Y*1.1,c=d(.2,2.2),l=h.z*i+Z*1.1,t=n.spawn(s.x+Y*.05,s.y+(u?d(.6,1.8):e0*.05),s.z+Z*.05,u?d(1.2,2.2):d(.45,.9),a,a*.8);if(t<0)return;r[t+V]=u?f*.3:f,r[t+B]=u?d(-.2,.4):c,r[t+N]=u?l*.3:l,r[t+T]=_0,r[t+s0]=z()*$,r[t+c0]=d(-12,12),r[t+H]=u?-1.4:-9.8,r[t+K]=u?1.5:1.7,r[t+J]=u?.9:.2,r[t+O]=f0|L0,r[t+Q]=e;const p=u?[.1,.16,.05]:z()<.7?[.62,.6,.36]:[.2,.3,.1];r[t+P]=r[t+F]=p[0],r[t+U]=r[t+E]=p[1],r[t+I]=r[t+G]=p[2],r[t+g0]=.02,r[t+q]=.4}}frost(s,h,n=1,r=!1){const e=this.glow,o=e.d,i=this._q.mult,a=s.x,u=s.y,f=s.z;let c=0,l=1,t=0,p;if(h){const v=Math.sqrt(h.x*h.x+h.y*h.y+h.z*h.z);v>1e-5&&(c=h.x/v,l=h.y/v,t=h.z/v)}const x=this._ground(a,f),m=Math.sqrt(n);if(!r){this._pull(a,u,f,.25);const v=P0*m;p=e.spawn(m0,x0,w0,.07,.12*v,.32*v),p>=0&&(o[p+O]=U0|n0,o[p+T]=mt,o[p+i0]=.4,o[p+q]=1.6,o[p+P]=3*n,o[p+U]=4.6*n,o[p+I]=7*n,o[p+F]=.8,o[p+E]=1.6,o[p+G]=3),p=e.spawn(m0,x0,w0,.12,.5*v,1*v),p>=0&&(o[p+O]=U0|n0,o[p+T]=Lt,o[p+s0]=d(-.5,.5),o[p+h0]=2.1,o[p+i0]=.35,o[p+q]=1.5,o[p+P]=2.4*n,o[p+U]=3.5*n,o[p+I]=5*n,o[p+F]=.5,o[p+E]=1,o[p+G]=2),this._sparkFan(a,u,f,c,l,t,Math.round(36*n*i),2.6*m,13.5*m,.55,.0135,12,3.2,.22,x),this._filings(a,u,f,c,l,t,Math.round(14*n*i),m),this._autoLight(a+c*.15,u+l*.15,f+t*.15,.6,.78,1,7*n,.14),n>.7&&this.air.shock(a,u,f,1.4*m,.013*n,.16)}I0(c,l,t);for(let v=Math.round((r?16:30)*n*i),_=0;_<v;_++){y0(c,l,t,r?.4:-.3);const w=r?d(.4,1.7):d(.6,4.6)*m,M=d(.022,.06)*(z()<.12?1.8:1);if(p=e.spawn(a+Y*.05,u+e0*.05,f+Z*.05,r?d(.9,1.9):d(.45,1.15),M,M*.35),p<0)break;o[p+V]=Y*w,o[p+B]=e0*w+(r?.4:.55),o[p+N]=Z*w,o[p+T]=Lt,o[p+h0]=d(1,1.5),o[p+s0]=z()*$,o[p+c0]=d(-5,5),o[p+K]=r?1.2:3.4,o[p+H]=r?-.35:-1.7,o[p+J]=.35,o[p+z0]=.4;const y=d(.5,1.5);o[p+P]=1.5*y,o[p+U]=2.2*y,o[p+I]=3.3*y,o[p+F]=.45*y,o[p+E]=.8*y,o[p+G]=1.5*y,o[p+q]=.8,o[p+N0]=.75,o[p+Q]=x}r||this._smokeWisp(a,u,f,1,.2*Math.min(1,n),.5*m,1.5*m,.8)}ice(s,h,n,r,e,o,i,a,u=this.camera.position){const f=this.glow,c=f.d,l=this.soft,t=l.d,p=this._ground(s,n)+.01;let x=s-u.x,m=n-u.z;{const v=Math.hypot(x,m)||1;x/=v,m/=v}s+=x*.1,n+=m*.1,i=Math.round(i*this._q.mult);for(let v=0;v<i;v++){wt();const _=z(),w=a*(.25+.75*_*_);let M=(r+Y*.75+x*.35)*w,y=(o+Z*.75+m*.35)*w;const g=(e+e0*.6+.12)*w,b=M*x+y*m;b<0&&(M-=1.6*b*x,y-=1.6*b*m);const R=v%5,C=s+Y*.06,X=h+e0*.06,W=n+Z*.06;if(R<2){const L=f.spawn(C,X,W,d(.45,1.25),d(.0045,.0095),.002);if(L<0)return;const k=z()<.22?3.6:d(.8,1.9);c[L+V]=M*1.25,c[L+B]=g*1.25,c[L+N]=y*1.25,c[L+l0]=D0,c[L+T]=et,c[L+R0]=d(.018,.042),c[L+H]=-10.5,c[L+K]=d(.8,2.6),c[L+tt]=d(.2,.4),c[L+Q]=p,c[L+O]=f0,c[L+P]=1.25*k,c[L+U]=1.6*k,c[L+I]=2.15*k,c[L+F]=.5*k,c[L+E]=.75*k,c[L+G]=1.15*k,c[L+N0]=.9,c[L+q]=.5}else if(R<4){const L=d(.008,.021)*(z()<.14?2.1:1),k=l.spawn(C,X,W,d(.7,1.7),L,L);if(k<0)continue;const D=d(.72,1);t[k+V]=M,t[k+B]=g,t[k+N]=y,t[k+T]=_0,t[k+h0]=d(2.2,5),t[k+s0]=z()*$,t[k+c0]=d(-24,24),t[k+H]=-9.8,t[k+K]=d(.7,1.6),t[k+tt]=d(.15,.35),t[k+Q]=p,t[k+O]=f0,t[k+P]=t[k+F]=.8*D,t[k+U]=t[k+E]=.91*D,t[k+I]=t[k+G]=1.04*D,t[k+b0]=.95,t[k+g0]=z()<.3?.22:.05,t[k+q]=.3}else{const L=l.spawn(C,X,W,d(.6,1.5),d(.004,.009),.004);if(L<0)continue;t[L+V]=M*.6,t[L+B]=g*.6,t[L+N]=y*.6,t[L+T]=_0,t[L+s0]=z()*$,t[L+H]=-2.6,t[L+K]=3.4,t[L+z0]=1.4,t[L+J]=.4,t[L+Q]=p,t[L+O]=f0|L0,t[L+P]=t[L+F]=.86,t[L+U]=t[L+E]=.93,t[L+I]=t[L+G]=1,t[L+b0]=.9,t[L+g0]=.05,t[L+q]=.6}}}rimeCloud(s,h,n,r,e,o,i,a=this.camera.position){const u=this.soft.d,f=Math.max(.4,this._q.mult);let c=s-a.x,l=n-a.z;{const t=Math.hypot(c,l)||1;c/=t,l/=t}for(let t=0,p=Math.round(o*9*f);t<p;t++){wt();const x=i*(.2+1.1*z()),m=d(.0035,.008),v=r+Y*.8+c*.4,_=e+Z*.8+l*.4,w=this.soft.spawn(s+Y*.05,h+e0*.08,n+Z*.05,d(.35,.95),m,m*.7);if(w<0)return;const M=d(.9,1.5);u[w+V]=v*x,u[w+B]=(e0*.55+.15)*x,u[w+N]=_*x,u[w+T]=_0,u[w+h0]=d(1,1.8),u[w+s0]=z()*$,u[w+c0]=d(-12,12),u[w+H]=-4.2,u[w+K]=d(4,7),u[w+z0]=1.2,u[w+J]=.4,u[w+P]=u[w+F]=.9*M,u[w+U]=u[w+E]=M,u[w+I]=u[w+G]=1.12*M,u[w+b0]=.85,u[w+g0]=.05,u[w+q]=.7}for(let t=0,p=Math.round(o*.5*f);t<p;t++){const x=i*d(.35,1),m=d(-.7,.7),v=Math.cos(m),_=Math.sin(m),w=r*v-e*_+c*.5,M=r*_+e*v+l*.5,y=d(.22,.34),g=this._puff(A0,s+c*.3+w*.1,h+d(-.1,.12),n+l*.3+M*.1,d(.35,.7),y,y*d(2.6,3.6),d(1.2,2),t&1,1.1,1.22,1.4,d(.12,.22));if(g<0)return;u[g+V]=w*x,u[g+B]=d(-.3,.5),u[g+N]=M*x,u[g+K]=3.6,u[g+H]=-1.6,u[g+J]=.5,u[g+r0]=.1,u[g+q]=1.4}}rimeMist(s,h,n=1){const r=this.soft.d,e=this._ground(s,h),o=z()*$,i=Math.round(9*n*Math.max(.6,this._q.mult));for(let a=0;a<i;a++){const u=o+a*$/i+d(-.25,.25),f=Math.cos(u),c=Math.sin(u),l=d(.9,2.3)*Math.sqrt(n),t=this._puff(a%3?T0:A0,s+f*.2,e-.03,h+c*.2,d(.9,1.7),d(.3,.45),d(.85,1.35)*Math.sqrt(n),a%3?1.1:2,a&1,1.35,1.46,1.62,d(.3,.46));if(t<0)return;r[t+V]=f*l,r[t+N]=c*l,r[t+K]=2.2,r[t+J]=.3,r[t+r0]=.05,r[t+q]=1}}_smokeWisp(s,h,n,r,e,o,i,a){const u=this.soft.d;for(let f=0;f<r;f++){const c=this._puff(A0,s+d(-.05,.05),h-o*.25,n+d(-.05,.05),d(.6,1),o,i*d(.85,1.2),.85,z()<.5?1:0,a,a*.97,a*.95,e);if(c<0)return;u[c+V]=d(-.15,.15),u[c+B]=d(.12,.4),u[c+N]=d(-.15,.15),u[c+K]=1.6,u[c+J]=.6,u[c+r0]=.1,u[c+q]=1.1}}tracer(s,h){const n=this.glow,r=n.d,e=h.x-s.x,o=h.y-s.y,i=h.z-s.z,a=Math.hypot(e,o,i);if(a<.05)return;const u=n.spawn((s.x+h.x)/2,(s.y+h.y)/2,(s.z+h.z)/2,.11,.03,.012);u<0||(r[u+T]=et,r[u+V]=e/a*.01,r[u+B]=o/a*.01,r[u+N]=i/a*.01,r[u+h0]=a*1.05,r[u+K0]=a*1.05,r[u+P]=5.5,r[u+U]=3.4,r[u+I]=1.7,r[u+F]=1.2,r[u+E]=.6,r[u+G]=.3,r[u+b0]=1)}gunSmoke(s,h,n=1){const r=this.soft.d;Q0.push(s.x-h.x*.4,s.z-h.z*.4,5.5*n,4.5);for(let e=this._q.mult<.6?7:10,o=0;o<e;o++){const i=o/(e-1),a=.1+1.35*i,u=1.3+d(-.1,.1),f=.9+.8*i+d(-.1,.1),c=this._puff(A0,s.x+h.x*a+d(-.12,.12),s.y+h.y*a-.27*f,s.z+h.z*a+d(-.12,.12),d(2.4,4),f,d(3.4,4.8),1.1,z()<.5?1:0,u,u*.99,u*.97,.85*n);if(c<0)return;const l=3.6-1.6*i;r[c+V]=h.x*l+d(-.4,.4),r[c+B]=h.y*1.2+d(-.35,.2),r[c+N]=h.z*l+d(-.4,.4),r[c+K]=2.3,r[c+J]=.6,r[c+r0]=.03,r[c+q]=1.4}}_bloodDrop(s,h,n,r,e,o,i,a,u,f){const c=this.soft,l=c.d,t=c.spawn(s+r*i*u,h+e*i*u,n+o*i*u,d(.7,1.3),a,a*.7);t<0||(l[t+M0]=u,l[t+V]=r*i,l[t+B]=e*i,l[t+N]=o*i,l[t+l0]=D0,l[t+T]=Ae,l[t+R0]=f*d(.8,1.25),l[t+s0]=z(),l[t+H]=-11.5,l[t+K]=.7,l[t+O]=f0|Yt,l[t+Q]=this._ground(s,n),l[t+q]=.3)}_bloodSheet(s,h,n,r,e,o,i,a,u=z()<.62?Ot:xt,f=.2){const c=this.soft,l=c.d,t=c.spawn(s,h,n,a,i*.96,i);t<0||(l[t+l0]=Gt,l[t+T]=u,l[t+V]=r,l[t+B]=e,l[t+N]=o,l[t+K0]=0,l[t+O]=dt|n0,l[t+M0]=a*f,l[t+q]=0)}gash(s,h,n,r,e,o=1){this._pull(s.x,s.y+.02,s.z,.1);const i=m0,a=x0,u=w0,f=.05*o;this._bloodSheet(i+h.x*.04-n*f,a-r*f,u+h.z*.04-e*f,n,r+.05,e,.72*o,.42,xt,.12);const c=this._cutAt;c.frame=this._frame,c.x=n,c.y=r,c.z=e,this.knock(s,c,h,o)}knock(s,h,n,r=1,e=!1){const o=this.soft,i=o.d,a=this._q.mult,u=Math.sqrt(r),f=this._ground(s.x,s.z)+.01,c=Math.hypot(h.x,h.y,h.z)||1,l=h.x/c*.86+n.x*.34,t=h.y/c*.86+.16,p=h.z/c*.86+n.z*.34,x=s.x+n.x*.06,m=s.y,v=s.z+n.z*.06;if(!e)for(let _=0;_<2;_++){const w=_?.62:1,M=o0.puff.parts[3][3]*d(.8,.95)*u*w,y=o.spawn(x-l*.03,m-.02+_*.05,v-p*.03,d(.62,.78)*(_?1.25:1),M,M*1.18);if(y<0)break;i[y+l0]=Gt,i[y+T]=se,i[y+h0]=o0.puff.parts[3][2]/o0.puff.parts[3][3],i[y+V]=l+(_?n.x*.5:0),i[y+B]=t+(_?.45:0),i[y+N]=p+(_?n.z*.5:0),i[y+K0]=_?2:0,i[y+O]=dt|n0,i[y+M0]=i[y+ft]*.1,i[y+i0]=.6,i[y+q]=.7,i[y+P]=i[y+F]=.86,i[y+U]=i[y+E]=.89,i[y+I]=i[y+G]=.95,i[y+b0]=_?.42:.62}I0(l,t,p);for(let _=0,w=Math.round((e?0:16)*r*a);_<w;_++){y0(l,t,p,.45);const M=z(),y=(.8+5.2*M*M)*u,g=d(.004,.011),b=o.spawn(x+d(-.07,.07),m+d(-.09,.09),v+d(-.07,.07),d(.45,1),g,g*.7);if(b<0)return;i[b+V]=Y*y,i[b+B]=e0*y+.5,i[b+N]=Z*y,i[b+T]=_0,i[b+s0]=z()*$,i[b+c0]=d(-10,10),i[b+H]=-8.5,i[b+K]=d(1.4,3.2),i[b+J]=.3,i[b+O]=f0|L0,i[b+Q]=f,i[b+P]=i[b+F]=.9,i[b+U]=i[b+E]=.94,i[b+I]=i[b+G]=1,i[b+q]=.4}for(let _=0,w=Math.max(2,Math.round((e?7:6)*r*a));_<w;_++){y0(l,t,p,.5);const M=e?d(1.4,4.6)*u:d(.8,2.8),y=e?d(.008,.018):d(.01,.02),g=o.spawn(x,m+d(-.06,.06),v,e?d(.6,1.1):d(.7,1.4),y,y);if(g<0)return;i[g+V]=Y*M,i[g+B]=e0*M+.7,i[g+N]=Z*M,i[g+T]=e?_0:ke,i[g+h0]=e?d(1.6,3.4):d(3,6),i[g+s0]=z()*$,i[g+c0]=e?d(-22,22):d(-9,9),i[g+H]=e?-9.8:-2.6,i[g+K]=e?.7:3.4,i[g+J]=e?0:.7,i[g+z0]=e?0:1.2,i[g+tt]=.28,i[g+O]=f0|(e?0:L0),i[g+Q]=f;const b=e?z()<.4?[.16,.05,.035]:[.07,.06,.06]:z()<.5?[.34,.32,.28]:[.1,.12,.15];i[g+P]=i[g+F]=b[0],i[g+U]=i[g+E]=b[1],i[g+I]=i[g+G]=b[2],i[g+q]=.3,i[g+g0]=.01}}_bloodMist(s,h,n,r,e,o,i){const a=o0.puff.parts[3],u=a[3]*.62*(.6+.4*i),f=this.soft.spawn(s,h,n,d(.3,.42),u,u*1.25),c=this.soft.d;f<0||(c[f+l0]=Gt,c[f+T]=se,c[f+h0]=a[2]/a[3],c[f+V]=r,c[f+B]=e,c[f+N]=o,c[f+K0]=z()<.5?2:0,c[f+O]=dt|n0,c[f+M0]=c[f+ft]*.12,c[f+q]=1,c[f+P]=c[f+F]=.15,c[f+U]=c[f+E]=.006,c[f+I]=c[f+G]=.005,c[f+b0]=.3*Math.min(1.1,.5+i))}blood(s,h,n=1){const r=s.x,e=s.y,o=s.z,i=this._q.mult;let a=0,u=.4,f=1;h&&(a=h.x,u=h.y,f=h.z);const c=Math.sqrt(a*a+u*u+f*f)||1;a/=c,u/=c,f/=c,I0(a,u,f);const l=Math.sqrt(n),t=a,p=u,x=f,m=n>1.45;this._bloodSheet(r+a*.02,e+u*.02,o+f*.02,a,u+.05,f,d(.78,.92)*Math.min(1.3,l),d(.44,.5),m?ie:n>.75?Ot:xt),m&&this._bloodSheet(r,e,o,a+d(-.25,.25),u+d(0,.35),f+d(-.25,.25),d(.62,.78)*Math.min(1.3,l),d(.42,.48),Ot,.12);let v=Math.round(16*l*i);{const y=d(.35,.75)*(z()<.5?-1:1),g=d(-.9,.9),b=Math.cos(g),R=Math.sin(g),C=d(3.6,5.2)*l,X=W0*b+At*R,W=H0*b+kt*R,L=$0*b+qt*R;for(let k=0;k<v;k++){const D=z(),u0=y*(D-.25)+d(-.05,.05),d0=C*(1.15-.55*D)*d(.82,1.12),it=z();this._bloodDrop(r,e,o,t+X*u0,p+W*u0+.12,x+L*u0,d0,(.007+.015*it*it)*(1.1-.5*D),.03+.05*D,.034)}}v=Math.round(26*n*i);for(let y=0;y<v;y++){y0(a,u,f,.74);const g=z();this._bloodDrop(r,e,o,Y,e0+.12,Z,(1.8+5.4*g*g)*l,z()<.15?d(.016,.026):d(.006,.014),d(0,.06),.024)}this._bloodMist(r,e,o,a,u,f,l);const _=this._ground(r,o),w=Math.sqrt(Math.max(.05,2*Math.max(.1,e-_)/11.5)),M=Math.sqrt(a*a+f*f);v=Math.max(1,Math.round(1.6*l));for(let y=0;y<v;y++){const g=d(.4,1.3)*(.4+M)*l,b=d(.62,1.05)*l,R=d(-.3,.3),C=Math.cos(R),X=Math.sin(R),W=a*C-f*X,L=f*C+a*X;this._spawnDecal(r+W*g,o+L*g,b*d(1.1,1.4),b,M>.2?this._dirRot(W,L):null,w*d(.85,1.1),d(.82,.96),d(20,28))}}bloodSpray(s,h,n=.8){let r=null,e=this._sprays[0];for(let o=0;o<bt;o++){const i=this._sprays[o];if(!i.active){r=i;break}i.t/i.dur>e.t/e.dur&&(e=i)}r===null&&(r=e),r.active=!0,r.pos=s,r.dir=h||null,r.t=0,r.dur=Math.max(.05,n),r.acc=2,r.mist=1,h||(r.dx=0,r.dy=1,r.dz=0)}dust(s,h=1,n){const r=this.soft.d,e=s.x,o=s.z,i=this._ground(e,o),a=Math.max(s.y,i)-.03;_t(n,.78,.82,.9);const u=k0,f=q0,c=C0,l=Math.sqrt(h),t=.95*l;this._puff(T0,e,a,o,d(.9,1.15),t,t*1.35,.8,z()<.5?1:0,u,f,c,.7),h>.5&&this._puff(T0,e+d(-.12,.12),a,o+d(-.12,.12),d(1.2,1.6),t*.9,t*1.8,.95,z()<.5?1:0,u,f,c,.36);for(let p=h>.5?Math.max(1,Math.round(1.4*h*this._q.mult)):0,x=0;x<p;x++){const m=z()*$,v=d(.4,1.2)*l,_=this._puff(A0,e+Math.cos(m)*.25*l,a-.05,o+Math.sin(m)*.25*l,d(.9,1.5),.7*l,d(1.4,2)*l,1.5,x&1,u,f,c,.34);if(_<0)return;r[_+V]=Math.cos(m)*v,r[_+B]=.1,r[_+N]=Math.sin(m)*v,r[_+K]=2.4,r[_+J]=.5,r[_+r0]=.08,r[_+q]=1.1}}_snowGrains(s,h,n,r,e,o,i,a,u){const f=this.soft,c=f.d;for(let l=0;l<i;l++){wt();const t=d(.9,3.4)*a,p=d(0,.02),x=r*t+Y*.9,m=Math.abs(e)*t+d(.7,2.9)*a,v=o*t+Z*.9,_=f.spawn(s+d(-.12,.12)+x*p,h+m*p,n+d(-.12,.12)+v*p,d(.4,.8),d(.009,.026),.007);if(_<0)return;c[_+M0]=p,c[_+V]=x,c[_+B]=m,c[_+N]=v,c[_+T]=_0,c[_+s0]=z()*$,c[_+c0]=d(-10,10),c[_+H]=-9.8,c[_+K]=1.8,c[_+J]=.3,c[_+O]=f0|L0,c[_+Q]=u,c[_+P]=c[_+F]=.92,c[_+U]=c[_+E]=.95,c[_+I]=c[_+G]=1,c[_+g0]=.02,c[_+q]=.4}}snowKick(s,h,n=1){const r=s.x,e=s.z,o=this._ground(r,e),i=Math.max(s.y,o),a=Math.sqrt(n),u=this.camera.matrixWorld.elements;let f=0,c=1,l=0;if(h){f=h.x,c=h.y,l=h.z;const x=Math.sqrt(f*f+c*c+l*l);x>1e-5&&(f/=x,c/=x,l/=x)}const t=f*u[0]+l*u[2],p=Math.sqrt(f*f+l*l);if(p>.35&&Math.abs(t)>.45*p){const x=d(.95,1.15)*a,m=t<0?1:0,v=x*1.34;this._puff(ee,r+u[0]*v*.22*(m?-1:1),i-.03,e+u[2]*v*.22*(m?-1:1),d(.8,1),x,x*1.25,1,m,.84,.88,.96,.85)}else this._puff(T0,r+f*.15,i-.03,e+l*.15,d(.8,1.05),.8*a,1.05*a,.8,z()<.5?1:0,.84,.88,.96,.52);this._snowGrains(r,i+.03,e,f,c,l,Math.round(34*n*this._q.mult),a,o)}footstep(s,h,n,r,e){const o=this._ground(s,h),i=.28+.3*e;this._puff(T0,s-n*.06,o-.02,h-r*.06,d(.55,.8),i*.85,i*1.25,.72,z()<.5?1:0,.84,.88,.96,.22+.26*e),this._snowGrains(s,o+.02,h,-n*.25,.4,-r*.25,Math.round((3+5*e)*this._q.mult),.45+.3*e,o)}snowBurst(s,h=1){const n=s.x,r=s.z,e=this._ground(n,r),o=Math.sqrt(h);this._puff(T0,n,e-.04,r,d(1.1,1.3),1*o,1.35*o,.9,0,.84,.88,.96,.58),this._puff(T0,n+.2,e-.04,r+.15,d(1.3,1.6),.9*o,1.75*o,.75,1,.84,.88,.96,.42),this._snowGrains(n,e+.05,r,0,.6,0,Math.round(26*h*this._q.mult),o,e)}hatSnow(s,h,n,r=1){const e=this.soft.d,o=this._ground(s.x,s.z),i=this._puff(A0,s.x+h*.03,s.y-.3,s.z+n*.03,d(.55,.8),.3+.12*r,.75,1.2,z()<.5?1:0,.8,.84,.92,.3*r);i>=0&&(e[i+V]=h*.25,e[i+B]=.25,e[i+N]=n*.25,e[i+H]=-1.4,e[i+K]=2.2,e[i+J]=.6,e[i+r0]=.05,e[i+q]=.9);for(let a=0,u=Math.round((this.quality==="low"?4:11)*r);a<u;a++){const f=z()*$,c=d(.05,.17),l=this.soft.spawn(s.x+Math.sin(f)*c,s.y+d(-.02,.05),s.z+Math.cos(f)*c,d(.6,1.2),d(.006,.024),.005);if(l<0)return;e[l+V]=h*d(.2,.9)+Math.sin(f)*d(.2,1),e[l+B]=d(.4,1.9),e[l+N]=n*d(.2,.9)+Math.cos(f)*d(.2,1),e[l+T]=_0,e[l+s0]=z()*$,e[l+c0]=d(-7,7),e[l+H]=-8,e[l+K]=1,e[l+O]=f0|L0,e[l+Q]=o,e[l+P]=e[l+F]=.8,e[l+U]=e[l+E]=.84,e[l+I]=e[l+G]=.92,e[l+q]=.25}}eaveSnow(s,h,n){const r=this.soft.d,e=this._ground(s,n),o=this._puff(A0,s,h-.5,n,d(.9,1.3),1,2.4,.9,z()<.5?1:0,.84,.88,.96,.4);o>=0&&(r[o+B]=-.6,r[o+H]=-5.5,r[o+K]=1.1,r[o+J]=.35,r[o+r0]=.12,r[o+q]=.9);for(let i=0;i<2;i++){const a=this.soft.spawn(s+d(-.2,.2),h,n+d(-.1,.1),d(1,1.6),d(.02,.055),.015);if(a<0)return;r[a+V]=d(-.2,.2),r[a+N]=d(-.2,.2),r[a+T]=_0,r[a+s0]=z()*$,r[a+c0]=d(-4,4),r[a+H]=-9,r[a+K]=.5,r[a+O]=f0|L0,r[a+Q]=e,r[a+P]=r[a+F]=.9,r[a+U]=r[a+E]=.93,r[a+I]=r[a+G]=1,r[a+q]=.2}}roofSmoke(s,h,n,r){const e=this.soft.d,o=z()<.5,i=.8+.45*r,a=(o?1:.55)*i,u=this._puff(A0,s,h-a*.35+d(0,.15),n,d(.9,1.7),a,(o?3.3:2.1)*i,d(1.2,1.9),z()<.5?1:0,1.55,1.7,1.95,Math.min(1,.45+.55*r));if(u<0)return;const f=d(3.2,5.4)*i;if(e[u+V]=Q0.x*f,e[u+N]=Q0.z*f,e[u+B]=d(0,.8),e[u+H]=-1.3,e[u+K]=.35,e[u+J]=.9,e[u+r0]=.05,e[u+q]=.8,z()<.5){const c=this.soft.spawn(s+d(-.3,.3),h+d(0,.2),n+d(-.3,.3),d(.7,1.4),d(.014,.03),.012);if(c<0)return;const l=d(3.2,6.2)*i;e[c+P]=e[c+F]=.92,e[c+U]=e[c+E]=.96,e[c+I]=e[c+G]=1,e[c+b0]=.9,e[c+l0]=D0,e[c+T]=et,e[c+R0]=.02,e[c+V]=Q0.x*l,e[c+N]=Q0.z*l,e[c+B]=d(-.2,1.1),e[c+H]=-2.4,e[c+K]=.4,e[c+J]=1,e[c+z0]=3,e[c+q]=.7}}breath(s,h,n=.5,r=0,e=0){const o=Math.min(1,Math.hypot(r,e)/5),i=(.17+.09*n)*(1-.25*o),a=this._puff(A0,s.x,s.y-i*.62,s.z,d(.6,.95)*(1-.6*o),i,i*(2.1+1.6*n)*(1-.3*o),1,z()<.5?1:0,.8,.86,.95,(.2+.16*n)*(1-.45*o));if(a<0)return;const u=this.soft.d,f=.55+.7*n;u[a+V]=h.x*f+r*.9,u[a+B]=Math.min(0,h.y*f)-.1,u[a+N]=h.z*f+e*.9,u[a+K]=2.6-1.7*o,u[a+J]=.5*(1-.8*o),u[a+H]=0,u[a+r0]=.16,u[a+q]=1.5,u[a+i0]=.55}follow(s,h){s.post&&s.post.chars&&(s.post.chars.arm(s.characters),s.post.lean.game=s),this.air.follow(s,h)}shockwave(s,h=3,n,r=.5){const e=this.glow,o=e.d,i=s.x,a=s.z,u=Math.max(s.y,this._ground(i,a))+.04;_t(n,1.7,1.9,2.5),h>=1.2&&this.strike.wave(i,u,a,h,r,[k0,q0,C0]);let f=e.spawn(i,u,a,r*.75,h*.15,h*1.45);f>=0&&(o[f+l0]=Se,o[f+T]=Qt,o[f+O]=n0|Bt,o[f+ut]=.12+h*.05,o[f+s0]=z()*$,o[f+M0]=-r*.08,o[f+i0]=.5,o[f+q]=1.8,o[f+P]=k0*.3,o[f+U]=q0*.3,o[f+I]=C0*.3,o[f+F]=k0*.1,o[f+E]=q0*.1,o[f+G]=C0*.1),this.air.shock(i,u+.35,a,Math.min(5,h*1.4),.01,r*.6),h>=1.2&&Q0.push(i,a,Math.min(11,2+1.7*h),3+1.5*h)}impactLight(s,h,n=6,r=.12){_t(this.cold?10274047:h,1,.65,.35),this._light(s.x,s.y,s.z,k0,q0,C0,n,r,!1)}_autoLight(s,h,n,r,e,o,i,a){return this._light(s,h,n,r,e,o,i,a,!0)}_light(s,h,n,r,e,o,i,a,u){const f=this._ilSim,c=this._frame;let l=0,t=1/0;for(let m=0;m<V0;m++){const v=m*4,_=this._il[m];if(f[v+1]>0&&f[v+3]===c){const M=_.position.x-s,y=_.position.y-h,g=_.position.z-n;if(M*M+y*y+g*g<1){if(u)return-1;l=m,t=-1;break}}const w=f[v+1]>0?f[v+2]*Math.pow(1-f[v]/f[v+1],2):-.5;w<t&&(t=w,l=m)}const p=l*4,x=this._il[l];return x.position.set(s,h,n),x.color.setRGB(r,e,o),x.intensity=i,f[p]=0,f[p+1]=Math.max(.01,a),f[p+2]=i,f[p+3]=c,l}dangerGlint(s,h=.5,n="thrust",r=1){const e=this.glow,o=e.d;h=Math.min(h,.35);let i=0;for(let p=0;p<rt;p++){if(this._follow[p].src===null){i=p;break}this._follow[p].t<this._follow[i].t&&(i=p)}const a=this._follow[i];a.src=s,a.pull=.25,a.t=h,this._place(a);const u=m0,f=x0,c=w0,l=P0*r;let t=e.spawn(u,f,c,h,.4*l,1.5*l);t>=0&&(o[t+T]=Jt,o[t+g0]=n==="sweep"?2:1,o[t+O]=n0|Et|pt,o[t+Q]=i,o[t+i0]=.34,o[t+s0]=0,o[t+c0]=0,o[t+P]=13,o[t+U]=.5,o[t+I]=.34,o[t+F]=7,o[t+E]=.2,o[t+G]=.12,o[t+r0]=.05,o[t+q]=.7),t=e.spawn(u,f,c,h,.12*l,.42*l),t>=0&&(o[t+T]=mt,o[t+O]=n0|Et|pt,o[t+Q]=i,o[t+i0]=.2,o[t+P]=4,o[t+U]=.13,o[t+I]=.08,o[t+F]=2,o[t+E]=.05,o[t+G]=.03,o[t+r0]=.05,o[t+q]=1.2),t=e.spawn(u,f,c,h*.6,.08,.62*l),t>=0&&(o[t+T]=Qt,o[t+O]=n0|Bt|pt,o[t+Q]=i,o[t+ut]=.006,o[t+i0]=.45,o[t+q]=1.8,o[t+P]=2.4,o[t+U]=.1,o[t+I]=.07,o[t+F]=1.6,o[t+E]=.05,o[t+G]=.03),a.light=this._autoLight(a.x,a.y,a.z,1,.08,.05,3.5,h),a.frame=this._frame}glint(s,h=.35,n=null){const r=this.glow,e=r.d;let o=0;for(let u=0;u<rt;u++){if(this._follow[u].src===null){o=u;break}this._follow[u].t<this._follow[o].t&&(o=u)}const i=this._follow[o];i.src=s,i.pull=n&&n[4]||.25,i.t=h,this._place(i);const a=r.spawn(m0,x0,w0,h,.3*P0*(n?n[3]:1),P0*(n?n[3]:1));i.light=-1,a>=0&&(e[a+T]=Jt,e[a+g0]=1,e[a+O]=n0|pt,e[a+Q]=o,e[a+i0]=.34,e[a+s0]=.5,e[a+c0]=0,e[a+P]=3.4,e[a+U]=4.4,e[a+I]=6,e[a+F]=1.2,e[a+E]=1.7,e[a+G]=2.6,e[a+r0]=.12,e[a+q]=.9,n&&(e[a+P]=n[0],e[a+U]=n[1],e[a+I]=n[2],e[a+F]=n[0]*.4,e[a+E]=n[1]*.4,e[a+G]=n[2]*.4))}deathblowFlash(s,h){const n=this.glow,r=n.d,e=s.x,o=s.y,i=s.z,a=this._q.mult;let u=1,f=.25,c=0;h&&(u=h.x,f=h.y,c=h.z);const l=Math.sqrt(u*u+f*f+c*c)||1;u/=l,f/=l,c/=l;const t=this.camera.matrixWorld.elements,p=t[0],x=t[1],m=t[2],v=t[4],_=t[5],w=t[6];let M=u*p+f*x+c*m,y=u*v+f*_+c*w;const g=Math.hypot(M,y);g<.35?(M=z()<.5?-1:1,y=.45):(M/=g,y/=g),Math.abs(y)<.2&&(y=y<0?-.35:.35);const b=p*M+v*y,R=x*M+_*y,C=m*M+w*y;this._pull(e,o,i,.6);const X=m0,W=x0,L=w0,k=P0;let D;D=n.spawn(X,W,L,.06,.16*k,.3*k),D>=0&&(r[D+T]=Lt,r[D+O]=n0|U0,r[D+s0]=Math.atan2(y,M),r[D+h0]=2.4,r[D+i0]=.3,r[D+q]=1.4,r[D+P]=1.6,r[D+U]=1.3,r[D+I]=1.2,r[D+F]=.6,r[D+E]=.25,r[D+G]=.4),this.air.shock(e,o,i,2.2,.018,.2),this._bloodSheet(e,o,i,b,R+.1,C,1.15,.46,ie),this._bloodSheet(e,o,i,-b,.35,-C,.6,.36,xt);for(let u0=Math.round(44*a),d0=0;d0<u0;d0++)I0(b,R,C),y0(b,R,C,.55),this._bloodDrop(e,o,i,Y,e0+.15,Z,d(2,7.5),d(.006,.018),d(.005,.03),.026);this._autoLight(e,o,i,1,.55,.42,5,.12)}slashArc(s,h,n=1.6,r,e=.18){let o=this._arcN;if(o>=Mt){o=0;let u=-1;for(let f=0;f<Mt;f++)this._arc[f*16+12]>u&&(u=this._arc[f*16+12],o=f)}else this._arcN++;const i=this._arc,a=o*16;_t(r,2.2,2.8,4),i[a]=s.x,i[a+1]=s.y,i[a+2]=s.z,i[a+3]=n,h?(i[a+4]=h.x,i[a+5]=h.y,i[a+6]=h.z,i[a+7]=h.w):(i[a+4]=i[a+5]=i[a+6]=0,i[a+7]=1),i[a+8]=k0,i[a+9]=q0,i[a+10]=C0,i[a+11]=1,i[a+12]=0,i[a+13]=z()*7,i[a+14]=0,i[a+15]=0,this._arcDur[o]=Math.max(.02,e),this._arcGeo.instanceCount=this._arcN,this._arcMesh.visible=!0,this._arcBuf.needsUpdate=!0}createTrail(s={}){const h=new xe(this,s,z,Ce);return this._trails.push(h),h}ringFlames(s,h,n,r=1,e=h){this.ringRadius=e,this.fire.feedRing(s,h,r)}createFire(s,h=1,n={}){const r=new ve(this,s,h,n,z);return this._fires.push(r),r}createWeaponFire(s={}){const h=new me(this,s,z);return this._weaponFires.push(h),h}clear(){this.soft.n=0,this.glow.n=0,this.soft.commit(),this.glow.commit(),this._decSim.fill(0),this._dec.fill(0),this._decActive=0,this._decMesh.visible=!1,this._decBuf.needsUpdate=!0,this._arcN=0,this._arcMesh.visible=!1,this.fire.clear(),this.strike.clear();for(let s=0;s<bt;s++){const h=this._sprays[s];h.active=!1,h.pos=null,h.dir=null}for(let s=0;s<rt;s++)this._follow[s].src=null;for(let s=0;s<V0;s++)this._ilSim[s*4+1]=0,this._il[s].intensity=0}dispose(){const s=this.scene;for(;this._trails.length;)this._trails[this._trails.length-1].dispose();for(;this._fires.length;)this._fires[this._fires.length-1].dispose();for(;this._weaponFires.length;)this._weaponFires[this._weaponFires.length-1].dispose();for(;this.objects.length;){const h=this.objects[0];this._removeMesh(h),h.geometry.dispose(),h.material.dispose()}for(const h of this.distScene.children)h.geometry.dispose(),h.material.dispose();this.distScene.clear(),s.remove(this.root);for(const h of this._il)s.remove(h),h.dispose();this._il.length=0,this._atlas.dispose(),this._noise.dispose();for(const h in this.tex)this.tex[h].dispose()}}var os=Ke;export{Ke as VFX,os as default};
