import*as b from"three";import{FOG_VERT as M,SOFT_FRAG as P,instancedQuads as z,makeMaterial as C}from"./shared.js";const w=0,S=2,_=3,E=5,R=6,q=7,m=48,v=16,N={clash:[[3.4,2.3,1],[3.6,2.8,1.7],[3.4,3.2,3],[2.4,3.3,4.8]],frost:[2,3,4.6],steel:[2.4,2.9,3.8],heavy:[3.6,2.2,1.3],breath:[2.3,3.5,5.4],rime:[2.6,4,6],willow:[1.5,4,2.4],blood:[3.4,.62,.32],broken:[3.6,2,.75]},T=new b.Vector3,F=new b.Vector3,I=`
in vec4 iPos;    // centre, kind
in vec4 iShp;    // height, width / height, turn, age 0..1
in vec4 iCol;    // colour, seed
in vec4 iPar;    // ink, light, two spare numbers of the shape
out vec2 vUv; flat out vec4 vCol; flat out vec4 vPar; flat out vec2 vKT;
${M}
void main() {
  vec2 c = position.xy * vec2(iShp.x * iShp.y, iShp.x); float cs = cos(iShp.z), sn = sin(iShp.z); c = vec2(c.x * cs - c.y * sn, c.x * sn + c.y * cs);
  vec4 mv = (iPos.w > 2.5 && iPos.w < 3.5) || iPos.w > 5.5 ? viewMatrix * vec4(iPos.xyz + vec3(c.x, 0.0, -c.y), 1.0) : viewMatrix * vec4(iPos.xyz, 1.0) + vec4(c, 0.0, 0.0);
  vUv = position.xy * 2.0; vCol = iCol; vPar = iPar; vKT = vec2(iPos.w, iShp.w); fxFog(-mv.z); gl_Position = projectionMatrix * mv;
}
`,W=`
uniform sampler2D uNoise;
in vec2 vUv; flat in vec4 vCol; flat in vec4 vPar; flat in vec2 vKT;
${P}
float h1(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
const vec3 INK = vec3(0.004, 0.006, 0.011);
// A hair of light along x: length 1, thinning to nothing at the ends.
float hair(vec2 p, float w) { float a = max(1.0 - abs(p.x), 0.0); return exp(-abs(p.y) / (w * a * a + 1e-4)) * a; }
void main() {
  vec2 p = vUv; float k = vKT.x, t = vKT.y, r = length(p), sd = vCol.w; vec3 c = vec3(0.0); float a = 0.0;
  if (k < 0.5) {                                          // STAR
    float pop = 1.0 - pow(1.0 - min(t * 7.0, 1.0), 3.0), go = (1.0 - t) * (1.0 - t), L = mix(0.45, 1.0, pop) * (1.0 - 0.35 * t), w = 0.030 * go + 0.004;
    // A glare as a lens makes it: one thin line along the steel, a ragged crown of short rays, none like the other, and a small burnt-out heart.
    float an = atan(p.y, p.x) * 0.31830989, ray = texture(uNoise, vec2(an * 1.5 + sd * 3.1, sd)).a, r2 = texture(uNoise, vec2(an * 4.0 - sd, 0.4 + sd)).a; ray = ray * ray * ray * (0.35 + 0.65 * r2);
    float s = 0.55 * hair(p / L, w * 0.6) + ray * exp(-r * mix(5.0, 11.0, r2) / L) * 0.55, core = exp(-r * r * 420.0) * 1.8 + exp(-r * 16.0) * 0.30;
    c = (mix(vCol.rgb, vec3(3.6), 0.45) * s + vCol.rgb * core * 1.3) * go * vPar.y * smoothstep(1.0, 0.7, r);
  } else if (k < 2.5) {                                   // RING: the air driven off by the blow, seen only where fine snow hangs in it: a soft torn shell, never a hoop of light
    float an = atan(p.y, p.x) * 0.15915494, n = texture(uNoise, vec2(an * 1.0, sd)).r, m = texture(uNoise, vec2(an * 2.0 + sd, 0.3 + sd)).g, d = r - 0.84 - (n - 0.5) * 0.16;
    float part = smoothstep(0.35, 0.80, m), go = (1.0 - t) * (1.0 - t), e = (d > 0.0 ? exp(-d * 34.0) : exp(d * 9.0)) * part * (0.4 + 0.6 * texture(uNoise, vec2(an * 6.0, r * 1.7 + sd)).a);
    a = e * go * 0.16 * vPar.y; c = mix(vCol.rgb, vec3(dot(vCol.rgb, vec3(0.33))), 0.6) * a * 0.30;
  } else if (k < 3.5) {                                   // ENSO
    float an = fract(atan(p.y, p.x) * 0.15915494 + sd), u = an, head = 1.0 - pow(1.0 - clamp(t / 0.20, 0.0, 1.0), 2.0), dry = clamp((t - 0.16) / 0.84, 0.0, 1.0);
    float n = texture(uNoise, vec2(an * 1.0, sd)).r, W = mix(0.135, 0.055, u) * (0.75 + 0.5 * n), R = 0.80 + (n - 0.5) * 0.05 + 0.035 * u, x = (r - R) / W;
    float b = texture(uNoise, vec2(an * 0.6 + sd, x * 0.42 + sd)).g, f = texture(uNoise, vec2(an * 6.0, x * 0.9 + sd)).a, load = 0.70 * b + 0.42 * f;
    float body = smoothstep(1.0, 0.72, abs(x)) * smoothstep(0.0, 0.015, u) * smoothstep(head, head - 0.04, u) * step(u, 0.965);
    float th = mix(0.20, 0.52, u) + 0.75 * dry * dry, al = smoothstep(th, th + 0.10, load), burn = al * (1.0 - smoothstep(th + 0.05, th + 0.24, load)), tip = exp(-max(head - u, 0.0) * 22.0) * step(u, head) * (1.0 - step(0.995, head));
    float thread = pow(1.0 - abs(b * 2.0 - 1.0), 7.0) * smoothstep(0.35, 0.75, f), rim = exp(-pow((abs(x) - 0.80) / 0.10, 2.0)) * smoothstep(0.35, 0.65, f);
    a = body * al * vPar.x * (1.0 - dry * 0.35); c = INK * a + body * al * (mix(vCol.rgb, vec3(1.9), 0.5) * (0.055 + 0.55 * thread + 0.22 * rim) * exp(-dry * 2.6) + vCol.rgb * burn * burn * 0.42 * (1.0 - dry)) * vPar.y + vCol.rgb * body * tip * 0.9 * vPar.y;
  } else if (k > 6.5) {                                   // LANE: the quad reaches from his feet (bottom) to a pace behind yours; the stroke runs ahead of the point
    float v = p.y * 0.5 + 0.5, n = texture(uNoise, vec2(p.x * 0.10 + sd, v * 0.9)).r, f = texture(uNoise, vec2(p.x * 0.5 + sd, v * 0.35)).a, run = 1.0 - pow(1.0 - min(t * 1.25, 1.0), 2.0), tip = run * 0.97, w = 0.40 * smoothstep(0.0, 0.12, v) * smoothstep(tip, tip - 0.32, v);
    float b = smoothstep(w, w * 0.55, abs(p.x) + (n - 0.5) * 0.22) * step(v, tip) * smoothstep(0.02, 0.10, v), out1 = 1.0 - smoothstep(0.90, 1.0, t), core = exp(-p.x * p.x * 90.0 / (w * w * 6.0 + 0.02)) * b;
    a = b * vPar.x * out1 * (0.55 + 0.45 * f); c = INK * a + (vCol.rgb * b * (0.35 + 0.5 * f) + mix(vCol.rgb, vec3(3.4, 1.5, 1.1), 0.5) * core * 0.9) * out1 * vPar.y;
  } else if (k > 5.5) {                                   // SWEEP: he stands in the middle, +y is the way he faces; the stroke fills along the arc and is full when the blow is due
    float an = atan(p.x, p.y), u = an * vPar.z / 2.6 + 0.5, n = texture(uNoise, vec2(an * 0.22 + sd, sd)).r, fill = min(t * 1.18, 1.0), out1 = 1.0 - smoothstep(0.90, 1.0, t);
    float R = 0.84 + (n - 0.5) * 0.045, W = 0.082 * (0.45 + 0.65 * sin(clamp(u, 0.0, 1.0) * 3.1416)), x = (r - R) / W, ends = smoothstep(0.0, 0.04, u) * smoothstep(1.0, 0.96, u);
    float hairs = texture(uNoise, vec2(an * 0.30 + sd, x * 0.55 + sd)).g, grit = texture(uNoise, vec2(an * 2.6, x * 0.8 + sd)).a, load = 0.62 * hairs + 0.45 * grit, th = 0.26 + 0.30 * abs(x) + 0.10 * u;      // a loaded brush: solid in the middle, bristles at the edges
    float on = smoothstep(fill + 0.01, fill - 0.03, u) * ends, body = smoothstep(1.0, 0.80, abs(x)) * smoothstep(th, th + 0.12, load), tip = exp(-abs(fill - u) * 34.0) * smoothstep(1.0, 0.3, abs(x)) * ends, guide = exp(-abs(r - R) * 120.0) * ends * (0.35 + 0.65 * grit);
    float splash = step(0.80, texture(uNoise, vec2(an * 1.9 + sd, r * 1.7)).a) * smoothstep(0.30, 0.0, abs(r - R - 0.04)) * on * smoothstep(0.55, 0.8, hairs);
    a = max(body * on, max(guide * 0.35, splash * 0.6)) * vPar.x * out1; c = INK * a + (vCol.rgb * (body * on * (0.42 + 0.55 * hairs) + splash * 0.35 + guide * 0.16) + mix(vCol.rgb, vec3(3.6, 1.6, 1.1), 0.5) * (tip * 0.9 + body * on * smoothstep(0.62, 0.85, load) * 0.30)) * out1 * vPar.y;
  } else {                                                // VEIL
    float n = texture(uNoise, p * 0.22 + sd).r, m = texture(uNoise, p * 0.6 - sd).g; a = smoothstep(1.0, 0.05, r + (n - 0.5) * 0.7 + (m - 0.5) * 0.25) * (1.0 - t) * vPar.x; a *= a * 1.4; a = min(a, 0.92); c = INK * a;
  }
  float s = soft((k > 2.5 && k < 3.5) || k > 5.5 ? 0.02 : 0.25);
  gl_FragColor = fogged(vec4(c, clamp(a, 0.0, 1.0)) * s);
}
`;class k{constructor(t,e){this.vfx=t,this.rnd=e,this.n=0,this.warn=null,this.sim=new Float32Array(m*4);const s=C(I,W,{uNoise:t.U.uNoise,...t.softU});this.set=z(m,[["iPos",4],["iShp",4],["iCol",4],["iPar",4]],s,t._ro+5),t._addMesh(this.set.mesh),t._registerSoft(s)}_put(t,e,s,o,i,a,r,c,h,d,u,p,f=0){this.n>=m&&(this.set.data.copyWithin(0,v,m*v),this.sim.copyWithin(0,4,m*4),this.n--);const x=this.n++,n=x*v,l=this.set.data,y=x*4,g=this.sim;l[n]=e,l[n+1]=s,l[n+2]=o,l[n+3]=t,l[n+4]=i,l[n+5]=r,l[n+6]=c,l[n+7]=0,l[n+8]=d[0],l[n+9]=d[1],l[n+10]=d[2],l[n+11]=this.rnd(),l[n+12]=u,l[n+13]=p,l[n+14]=f,l[n+15]=0,g[y]=0,g[y+1]=h,g[y+2]=i,g[y+3]=a}star(t,e,s,o,i,a=1){this._put(w,t.x,t.y,t.z,e,e,1,o,s,i,0,a)}ring(t,e,s,o,i,a=1,r=.3){this._put(S,t.x,t.y,t.z,e,s,1,this.rnd()*6.283,o,i,r,a)}enso(t,e,s,o,i=1,a=.85){this._put(_,t.x,t.y,t.z,e*.9,e*1.06,1,this.rnd()*6.283,s,o,a,i)}wave(t,e,s,o,i,a){this._put(_,t,e,s,o*.9,o*2.5,1,this.rnd()*6.283,i*1.5,[a[0]*1.5,a[1]*1.5,a[2]*1.5],.8,.95)}veil(t,e,s,o=.5){this._put(E,t.x,t.y,t.z,e,e*1.15,1,this.rnd()*6.283,s,[0,0,0],o,0)}turn(t,e,s){const o=this.vfx.camera.matrixWorld.elements;return Math.atan2(t*o[4]+e*o[5]+s*o[6],t*o[0]+e*o[1]+s*o[2])}_front(t,e=.35){const s=this.vfx;return s._pull(t.x,t.y,t.z,e),s.pulled(T)}clash(t,e,s,o,i){const a=this.vfx,r=a.cold,c=Math.min(3,Math.max(0,i-1)),h=r?N.frost:N.clash[c],d=Math.sqrt(o),u=this._front(t),p=this.turn(s.x,s.y,s.z);if(u.x-=e.x*.12,u.y-=.04,u.z-=e.z*.12,this.veil(u,1.1*d,.12,.35),this.star(u,1.45*d,.1,p+Math.PI/2+(this.rnd()-.5)*.5,h,1+.1*c),!r){const f=a._ground(t.x,t.z),x=a._q.mult,n=.1,l=Math.round((26+10*c)*o*x);a._sparkFan(t.x,t.y,t.z,s.x+e.x*.35,s.y+n,s.z+e.z*.35,l,4,17*d,.62,.013,13,3.2,.05,f)}this.gust(t,o*.8,.5)}needle(t,e,s,o,i=1){const a=this.vfx,r=this._front(t,.3),c=this.turn(e.x,e.y,e.z);this._put(w,r.x,r.y,r.z,1.7*s*i,2.6*s,1,c,.13+.05*s,o,0,.25+.75*i),this.ring(r,.18*s,.95*s,.24,o,.9,.25);for(let h=1;h<=3+s*2;h++)a.powder(t.x+e.x*.45*h,t.y-.12+.1*this.rnd(),t.z+e.z*.45*h,.4+.2*this.rnd(),.16*s,.62*s,.7)}warning(t,e,s,o,i=220){const a=this.vfx.cold?[3,.34,.42]:[3.4,.3,.16],r=t.pos;this._put(e?R:q,r.x,r.y+.07,r.z,1,1,e?1:.5/Math.max(1.6,s),0,o/.93,a,.85,1,e?2.6/Math.min(i*.01745,5.9):0),this.warn={who:t,sweep:e,reach:s,seed:this.set.data[(this.n-1)*v+11]},this._aim()}_aim(){const t=this.warn,e=this.set.data;if(!t)return;let s=-1;for(let u=this.n-1;u>=0;u--)if(e[u*v+3]>5.5&&e[u*v+11]===t.seed){s=u;break}if(s<0){this.warn=null;return}const o=s*v,i=s*4,a=t.who,r=t.sweep?t.reach*2.25:t.reach,c=t.sweep?0:t.reach*.5+.35,h=a.pos.x+Math.sin(a.yaw)*c,d=a.pos.z+Math.cos(a.yaw)*c;a.state!=="attack"&&(this.sim[i+1]=Math.min(this.sim[i+1],this.sim[i]+.08)),e[o]=h,e[o+1]=Math.max(a.pos.y,this.vfx._ground(h,d))+.06,e[o+2]=d,e[o+6]=a.yaw+Math.PI,this.sim[i+2]=this.sim[i+3]=r,e[o+4]=r}shatter(t,e,s,o){const i=this._front(t),a=this.vfx,r=a._ground(e.x,e.z),c=Math.round(15*s*a._q.mult);if(this.veil(i,2.2*s,.22,.45),this.star(i,2.5*s,.17,.18,o,1),!a.cold)for(let h=0;h<6;h++){const d=h*1.047+this.rnd()*.7;a._sparkFan(t.x,t.y,t.z,Math.cos(d),.15+.75*this.rnd(),Math.sin(d),c,3,14*s,.75,.012,13,3,.06,r)}this.gust(e,1.9*s,1.4)}gust(t,e,s=1){const o=this.vfx;if(o.push(t.x,t.y,t.z,e),s<=0)return;const i=o._ground(t.x,t.z),a=Math.round(9*s*o._q.mult),r=o.soft.d,c=this.rnd()*6.283;if(!(t.y-i>2.4))for(let h=0;h<a;h++){const d=c+h*6.283/a+(this.rnd()-.5)*.5,u=Math.cos(d),p=Math.sin(d),f=(2.2+2.2*this.rnd())*Math.sqrt(e),x=o.powder(t.x+u*.5,i-.03,t.z+p*.5,.42+.22*this.rnd(),.38*Math.sqrt(e),.85*Math.sqrt(e),.2*Math.min(1,e));if(x<0)break;r[x+4]=u*f,r[x+6]=p*f,r[x+19]=4.2}}update(t){const e=this.set.data,s=this.sim;let o=0;for(let i=0;i<this.n;i++){const a=i*4;s[a]+=t;const r=s[a]/s[a+1];if(r>=1)continue;o!==i&&(e.copyWithin(o*v,i*v,(i+1)*v),s.copyWithin(o*4,a,a+4));const c=o*v,h=o*4;e[c+7]=r,e[c+4]=s[h+2]+(s[h+3]-s[h+2])*(1-Math.pow(1-r,3)),o++}this.n=o,this.warn&&this._aim(),this.set.commit(o)}clear(){this.n=0,this.warn=null,this.set.commit(0)}}export{k as Strikes,N as TONE};
