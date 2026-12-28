import*as w from"three";const S=`
#if CONTACTS > 0
uniform vec4 uHeel[CONTACTS * 2]; uniform vec4 uToe[CONTACTS * 2]; uniform vec4 uTrunk[CONTACTS]; uniform int uContacts;      // heel, toe: xyz of the sole, w = weight; trunk: xyz of the hips, w = gain
float contact(vec3 p) {
  float k = 1.0;
  for (int i = 0; i < CONTACTS; i++) {
    if (i >= uContacts) break;
    vec3 t = uTrunk[i].xyz - p; float d2 = dot(t, t); if (d2 > 4.0) continue;
    k *= 1.0 - min(uTrunk[i].w * max(t.y, 0.0) / (d2 * sqrt(d2) + 0.004), 0.62) * smoothstep(4.0, 1.5, d2);
    for (int j = 0; j < 2; j++) {
      vec4 a = uHeel[i * 2 + j]; vec3 b = uToe[i * 2 + j].xyz - a.xyz, q = p - a.xyz; float s = clamp(dot(q.xz, b.xz) / max(dot(b.xz, b.xz), 1e-4), 0.0, 1.0);
      vec3 c = q - b * s; float r = length(c.xz), up = -c.y;      // up: how far the sole is above the ground here
      if (up < -0.10 || r > 0.6) continue; up = max(up, 0.0);
      float near = 1.0 / (1.0 + up * up * 260.0), wide = 1.0 / (1.0 + up * up * 40.0), w = 0.045 + 0.02 * s;
      k *= (1.0 - 0.72 * a.w * near * smoothstep(w + 0.05 + up, w - 0.01, r)) * (1.0 - 0.30 * a.w * wide * exp(-r * r * 26.0));
    }
  }
  return k;
}
#endif
#if BLAZES > 0
uniform vec4 uBlaze[BLAZES]; uniform vec3 uBowl[BLAZES]; uniform vec4 uLimbA[BLAZES * LIMBS]; uniform vec3 uLimbB[BLAZES * LIMBS];      // flame: xyz, strength; bowl: weight, 1 if the flame stands in one, how many limbs; limb: from xyz (w = radius) to xyz
vec3 blaze(vec3 p) {
  vec3 k = vec3(1.0);
  for (int f = 0; f < BLAZES; f++) {
    if (uBowl[f].x < 0.01) continue;
    vec3 L = uBlaze[f].xyz - p; float d2 = dot(L, L); if (d2 > 150.0) continue;
    float d = sqrt(d2), z = d2 / 240.0, e = uBlaze[f].w * clamp(L.y / d, 0.30, 1.0) / (d2 + 5.0) * (1.0 - z * z) * (1.0 - z * z); if (e < 0.05) continue;
    float s = 0.0; if (uBowl[f].y > 0.5 && L.y > 0.5) s = 0.80 * smoothstep(0.95, 0.30, length(L.xz) / L.y);
    for (int i = 0; i < LIMBS; i++) {
      if (float(i) >= uBowl[f].z) break;
      vec4 A = uLimbA[f * LIMBS + i]; vec3 a = A.xyz - p, b = uLimbB[f * LIMBS + i] - A.xyz;
      float bb = dot(b, b) + 1e-4, lb = dot(L, b), la = dot(L, a), ba = dot(b, a), u = clamp((la * lb - ba * d2) / max(d2 * bb - lb * lb, 1e-4), 0.0, 1.0), t = clamp((la + u * lb) / d2, 0.0, 1.0);
      u = clamp((t * lb - ba) / bb, 0.0, 1.0); float w = 0.015 + 0.17 * t;      // w: how wide the flame looks from here at the distance of the limb: sharp at the feet, soft far behind him
      s = max(s, smoothstep(A.w + w, A.w - w, length(a + b * u - L * t)) * min(1.0, A.w * 1.5 / w) * smoothstep(1.0, 0.90, t));
    }
    vec3 E = e * vec3(1.0, 0.45, 0.13); k *= 1.0 - s * uBowl[f].x * E / (E + vec3(0.80, 0.92, 1.15));
  }
  return k;
}
#endif
`,l=new w.Box3;function k(A,u){const b=[],p=[u.propObjs,u.ch2&&u.ch2.propObjs,u.hermitage&&u.hermitage.props];for(const o of p)if(o)for(const n of o){const s=Math.hypot(n.position.x-A.pos.x,n.position.z-A.pos.z);if(s<.55||s>5.5||Math.abs(n.position.y-A.pos.y)>3)continue;l.setFromObject(n);const t=l.max.x-l.min.x,e=l.max.y-l.min.y,f=l.max.z-l.min.z;if(e<.35||Math.max(t,f)>5)continue;const r=n.userData.prop==="banner",x=r?.045:Math.min(t,f)*.4,h=r?n.position.x:(l.min.x+l.max.x)/2,m=r?n.position.z:(l.min.z+l.max.z)/2,d=e<Math.max(t,f)*.8,i=Math.max(Math.max(t,f)/2-x,0);b.push({d:s,a:d?new w.Vector4(h-(t>f?i:0),l.min.y+e*.45,m-(t>f?0:i),Math.min(x,e*.5)):new w.Vector4(h,l.min.y,m,x),b:d?new w.Vector3(h+(t>f?i:0),l.min.y+e*.45,m+(t>f?0:i)):new w.Vector3(h,l.max.y-x,m)})}return b.sort((o,n)=>o.d-n.d).slice(0,3)}const a=new w.Vector3,c=new w.Vector3,T=["Left","Right"];class g{constructor(u,b=0,p=0){this.n=u,this.fires=b,this.limbs=p;const o=t=>Array.from({length:t},()=>new w.Vector4(0,-500,0,0));this.near=[],this.lit=[];const n=t=>Array.from({length:t},()=>new w.Vector3),s=Math.max(b,1);this.f={uBlaze:{value:o(s)},uBowl:{value:n(s)},uLimbA:{value:o(s*Math.max(p,1))},uLimbB:{value:n(s*Math.max(p,1))}},this.u={uHeel:{value:o(u*2)},uToe:{value:o(u*2)},uTrunk:{value:o(u)},uContacts:{value:0}}}update(u,b,p=this.n){const o=this.near,n=this.u;if(o.length=0,a.setFromMatrixPosition(b.matrixWorld),u)for(const t of u){if(!t||!t.root||!t.root.visible||!t.bones||!t.bones.Hips)continue;const e=t.pos.distanceToSquared(a);e>900||(t._cd=e,o.push(t))}o.sort((t,e)=>t._cd-e._cd);const s=Math.min(o.length,this.n,p);n.uContacts.value=s;for(let t=0;t<s;t++){const e=o[t],f=e.bones,r=(e.height||1.75)/1.75,x=1-Math.min(Math.max((Math.sqrt(e._cd)-22)/8,0),1);a.setFromMatrixPosition(f.Hips.matrixWorld),n.uTrunk.value[t].set(a.x,a.y,a.z,.13*r*r*x);for(let h=0;h<2;h++){const m=f[T[h]+"Foot"],d=f[T[h]+"ToeBase"],i=n.uHeel.value[t*2+h],z=n.uToe.value[t*2+h];if(!m||!d){i.set(0,-500,0,0);continue}a.setFromMatrixPosition(m.matrixWorld),c.setFromMatrixPosition(d.matrixWorld);const y=c.x-a.x,v=c.z-a.z,B=Math.hypot(y,v)||1,L=y/B,M=v/B;i.set(a.x-L*.05*r,Math.min(a.y-.095*r,c.y+.02),a.z-M*.05*r,x),z.set(c.x+L*.07*r,c.y-.035*r,c.z+M*.07*r,0)}}}blazes(u,b){const p=this.f,o=this.limbs,n=this.near,s=this.lit;if(this.fires){if(s.length=0,u&&b){for(const t of u)if(t.intensity>.5&&t.userData.fire&&!t.userData.fire.still&&(s.push(t),s.length>this.fires))break}for(let t=0;t<this.fires;t++){const e=s[t],f=p.uBowl.value[t];if(!e){f.set(0,0,0);continue}const r=e.userData.fire,x=e.position,h=s[this.fires];p.uBlaze.value[t].set(x.x,x.y,x.z,e.intensity);let m=0;const d=(i,z,y,v,B,L,M)=>{m<o&&(p.uLimbA.value[t*o+m].set(i,z,y,v),p.uLimbB.value[t*o+m].set(B,L,M),m++)};for(let i=0;i<n.length&&m+3<=o;i++){const z=n[i],y=z.bones,v=(z.height||1.75)/1.75;if(!y.Head||Math.hypot(z.pos.x-x.x,z.pos.z-x.z)>8.5)continue;a.setFromMatrixPosition(y.Hips.matrixWorld),c.setFromMatrixPosition(y.Head.matrixWorld);const B=z.kind==="player";d(a.x,a.y-(B?.42:.3)*v,a.z,(B?.23:.19)*v,c.x,c.y+.04,c.z);for(const L of T){const M=y[L+"Foot"];M&&(c.setFromMatrixPosition(M.matrixWorld),d(a.x,a.y,a.z,.085*v,c.x,c.y-.05,c.z))}}for(const i of r.round||(r.round=k(r,b)))d(i.a.x,i.a.y,i.a.z,i.a.w,i.b.x,i.b.y,i.b.z);f.set(e.userData.fade*(h?Math.min(1,Math.max(0,(h.userData.k-e.userData.k)/1.5)):1),r.gain?0:1,m)}}}}export{S as CONTACT,g as Contact};
