import*as b from"three";import{FOG_VERT as N,SOFT_FRAG as P,instancedQuads as z,makeMaterial as S}from"./shared.js";const w=0,C=2,_=3,E=5,R=6,q=7,f=48,v=16,M={clash:[[3.4,2.3,1],[3.6,2.8,1.7],[3.4,3.2,3],[2.4,3.3,4.8]],frost:[2,3,4.6],steel:[2.4,2.9,3.8],heavy:[3.6,2.2,1.3],breath:[2.3,3.5,5.4],rime:[2.6,4,6],willow:[1.5,4,2.4],blood:[3.4,.62,.32],broken:[3.6,2,.75]},T=new b.Vector3,F=new b.Vector3,I=`
in vec4 iPos;    // centre, kind
in vec4 iShp;    // height, width / height, turn, age 0..1
in vec4 iCol;    // colour, seed
in vec4 iPar;    // ink, light, two spare numbers of the shape
out vec2 vUv; flat out vec4 vCol; flat out vec4 vPar; flat out vec2 vKT;
${N}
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
    float th = 1.05 + 0.6 * h1(sd), s = hair(p / L, w) + 0.75 * hair(mat2(cos(th), -sin(th), sin(th), cos(th)) * p / (L * 0.52), w * 1.5) + 0.5 * hair(mat2(cos(-0.75), -sin(-0.75), sin(-0.75), cos(-0.75)) * p / (L * 0.30), w * 2.2);
    float core = exp(-r * r * 190.0) * 1.6 + exp(-r * 13.0) * 0.32;
    c = (mix(vCol.rgb, vec3(3.6), 0.45) * s + vCol.rgb * core * 1.3) * go * vPar.y;
  } else if (k < 2.5) {                                   // RING: no hoop, two or three torn arcs of light
    float an = atan(p.y, p.x) * 0.15915494, n = texture(uNoise, vec2(an * 1.0, sd)).r, m = texture(uNoise, vec2(an * 2.0 + sd, 0.3 + sd)).g, d = r - 0.84 - (n - 0.5) * 0.16;
    float part = smoothstep(0.50, 0.68, m + 0.10 * (1.0 - t)), w = mix(0.018, 0.005, t) * part, go = (1.0 - t) * (1.0 - t), e = exp(-abs(d) / (w + 5e-4)) * part;
    c = vCol.rgb * (e * 0.9 + exp(-abs(d) * 26.0) * part * 0.05) * go * vPar.y; a = 0.0;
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
`;class L{constructor(t,o){this.vfx=t,this.rnd=o,this.n=0,this.warn=null,this.sim=new Float32Array(f*4);const s=S(I,W,{uNoise:t.U.uNoise,...t.softU});this.set=z(f,[["iPos",4],["iShp",4],["iCol",4],["iPar",4]],s,t._ro+5),t._addMesh(this.set.mesh),t._registerSoft(s)}_put(t,o,s,i,a,e,h,c,r,d,u,p,m=0){this.n>=f&&(this.set.data.copyWithin(0,v,f*v),this.sim.copyWithin(0,4,f*4),this.n--);const x=this.n++,n=x*v,l=this.set.data,y=x*4,g=this.sim;l[n]=o,l[n+1]=s,l[n+2]=i,l[n+3]=t,l[n+4]=a,l[n+5]=h,l[n+6]=c,l[n+7]=0,l[n+8]=d[0],l[n+9]=d[1],l[n+10]=d[2],l[n+11]=this.rnd(),l[n+12]=u,l[n+13]=p,l[n+14]=m,l[n+15]=0,g[y]=0,g[y+1]=r,g[y+2]=a,g[y+3]=e}star(t,o,s,i,a,e=1){this._put(w,t.x,t.y,t.z,o,o,1,i,s,a,0,e)}ring(t,o,s,i,a,e=1,h=.3){this._put(C,t.x,t.y,t.z,o,s,1,this.rnd()*6.283,i,a,h,e)}enso(t,o,s,i,a=1,e=.85){this._put(_,t.x,t.y,t.z,o*.9,o*1.06,1,this.rnd()*6.283,s,i,e,a)}wave(t,o,s,i,a,e){this._put(_,t,o,s,i*.9,i*2.5,1,this.rnd()*6.283,a*1.5,[e[0]*1.5,e[1]*1.5,e[2]*1.5],.8,.95)}veil(t,o,s,i=.5){this._put(E,t.x,t.y,t.z,o,o*1.15,1,this.rnd()*6.283,s,[0,0,0],i,0)}turn(t,o,s){const i=this.vfx.camera.matrixWorld.elements;return Math.atan2(t*i[4]+o*i[5]+s*i[6],t*i[0]+o*i[1]+s*i[2])}_front(t,o=.35){const s=this.vfx;return s._pull(t.x,t.y,t.z,o),s.pulled(T)}clash(t,o,s,i,a){const e=this.vfx,h=e.cold,c=Math.min(3,Math.max(0,a-1)),r=h?M.frost:M.clash[c],d=Math.sqrt(i),u=this._front(t),p=this.turn(s.x,s.y,s.z);if(u.x-=o.x*.12,u.y-=.04,u.z-=o.z*.12,this.veil(u,1.1*d,.12,.35),this.star(u,1.45*d,.1,p+Math.PI/2+(this.rnd()-.5)*.5,r,1+.1*c),!h){const m=e._ground(t.x,t.z),x=e._q.mult,n=.1,l=Math.round((26+10*c)*i*x);e._sparkFan(t.x,t.y,t.z,s.x+o.x*.35,s.y+n,s.z+o.z*.35,l,4,17*d,.62,.013,13,3.2,.05,m)}this.gust(t,i*.8,.5)}needle(t,o,s,i,a=1){const e=this.vfx,h=this._front(t,.3),c=this.turn(o.x,o.y,o.z);this._put(w,h.x,h.y,h.z,1.7*s*a,2.6*s,1,c,.13+.05*s,i,0,.25+.75*a),this.ring(h,.18*s,.95*s,.24,i,.9,.25);for(let r=1;r<=3+s*2;r++)e.powder(t.x+o.x*.45*r,t.y-.12+.1*this.rnd(),t.z+o.z*.45*r,.4+.2*this.rnd(),.16*s,.62*s,.7)}warning(t,o,s,i,a=220){const e=this.vfx.cold?[3,.34,.42]:[3.4,.3,.16],h=t.pos;this._put(o?R:q,h.x,h.y+.07,h.z,1,1,o?1:.5/Math.max(1.6,s),0,i/.93,e,.85,1,o?2.6/Math.min(a*.01745,5.9):0),this.warn={who:t,sweep:o,reach:s,seed:this.set.data[(this.n-1)*v+11]},this._aim()}_aim(){const t=this.warn,o=this.set.data;if(!t)return;let s=-1;for(let u=this.n-1;u>=0;u--)if(o[u*v+3]>5.5&&o[u*v+11]===t.seed){s=u;break}if(s<0){this.warn=null;return}const i=s*v,a=s*4,e=t.who,h=t.sweep?t.reach*2.25:t.reach,c=t.sweep?0:t.reach*.5+.35,r=e.pos.x+Math.sin(e.yaw)*c,d=e.pos.z+Math.cos(e.yaw)*c;e.state!=="attack"&&(this.sim[a+1]=Math.min(this.sim[a+1],this.sim[a]+.08)),o[i]=r,o[i+1]=Math.max(e.pos.y,this.vfx._ground(r,d))+.06,o[i+2]=d,o[i+6]=e.yaw+Math.PI,this.sim[a+2]=this.sim[a+3]=h,o[i+4]=h}shatter(t,o,s,i){const a=this._front(t),e=this.vfx,h=e._ground(o.x,o.z),c=Math.round(15*s*e._q.mult);if(this.veil(a,2.2*s,.22,.45),this.star(a,2.5*s,.17,.18,i,1),!e.cold)for(let r=0;r<6;r++){const d=r*1.047+this.rnd()*.7;e._sparkFan(t.x,t.y,t.z,Math.cos(d),.15+.75*this.rnd(),Math.sin(d),c,3,14*s,.75,.012,13,3,.06,h)}this.gust(o,1.9*s,1.4)}gust(t,o,s=1){const i=this.vfx;if(i.push(t.x,t.y,t.z,o),s<=0)return;const a=i._ground(t.x,t.z),e=Math.round(9*s*i._q.mult),h=i.soft.d,c=this.rnd()*6.283;if(!(t.y-a>2.4))for(let r=0;r<e;r++){const d=c+r*6.283/e+(this.rnd()-.5)*.5,u=Math.cos(d),p=Math.sin(d),m=(2.2+2.2*this.rnd())*Math.sqrt(o),x=i.powder(t.x+u*.5,a-.03,t.z+p*.5,.42+.22*this.rnd(),.38*Math.sqrt(o),.85*Math.sqrt(o),.2*Math.min(1,o));if(x<0)break;h[x+4]=u*m,h[x+6]=p*m,h[x+19]=4.2}}update(t){const o=this.set.data,s=this.sim;let i=0;for(let a=0;a<this.n;a++){const e=a*4;s[e]+=t;const h=s[e]/s[e+1];if(h>=1)continue;i!==a&&(o.copyWithin(i*v,a*v,(a+1)*v),s.copyWithin(i*4,e,e+4));const c=i*v,r=i*4;o[c+7]=h,o[c+4]=s[r+2]+(s[r+3]-s[r+2])*(1-Math.pow(1-h,3)),i++}this.n=i,this.warn&&this._aim(),this.set.commit(i)}clear(){this.n=0,this.warn=null,this.set.commit(0)}}export{L as Strikes,M as TONE};
