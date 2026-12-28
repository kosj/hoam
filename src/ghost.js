import*as r from"three";const g=4,y=.46,w=`
  #include <common>
  #include <skinning_pars_vertex>
  varying vec3 vN; varying vec3 vV; varying vec3 vW;
  void main() {
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <defaultnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    #include <project_vertex>
    vN = transformedNormal; vV = -mvPosition.xyz; vW = (modelMatrix * vec4(transformed, 1.0)).xyz;
  }`,S=`
  uniform float uK; uniform float uSeed; uniform vec3 uTint; uniform vec3 uWay; uniform vec3 uHim;      // where the living one is: nothing is drawn over him
  varying vec3 vN; varying vec3 vV; varying vec3 vW;
  float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  void main() {
    vec3 N = normalize(vN), V = normalize(vV); float f = 1.0 - abs(dot(N, V)), age = 1.0 - uK;
    // It goes thread by thread along the way he went, and only its outline is ever more than a breath on the air.
    vec3 q = vW * 7.0 - uWay * dot(vW, uWay) * 5.6; float d = n3(q * 1.6 + uSeed) * 0.62 + n3(q * 4.7 - uSeed) * 0.38, a = smoothstep(-0.10, 0.35, d - mix(-0.35, 1.0, age));
    a *= uK * (0.07 + 0.38 * f * f) * smoothstep(0.25, 0.85, distance(vW.xz, uHim.xz));
    if (a < 0.004) discard;
    gl_FragColor = vec4(uTint * (0.35 + 0.9 * f), a * 0.8);      // light only: it neither darkens what is behind it nor leaves a depth (that gave it a black hem on snow)
  }`;class M{constructor(s,o,t){this.p=s,this.o=o,this.sets=[],this.next=0,this.live=0,this.scene=t;const u=[],a=[],m=[];s.model.traverse(e=>{e.isSkinnedMesh&&a.push(e)});for(const e of o.cloth.meshes)e.isMesh&&!e.isInstancedMesh&&e.geometry.attributes.position.count>200&&m.push(e);o.gat.traverse(e=>{e.isMesh&&u.push(e)}),s.weapon&&s.weapon.mesh.traverse(e=>{e.isMesh&&u.push(e)});for(let e=0;e<g;e++){const n=new r.Group;n.name="hero_ghost",n.matrixAutoUpdate=!1,n.visible=!1;const f=new r.ShaderMaterial({vertexShader:w,fragmentShader:S,side:r.FrontSide,transparent:!0,depthWrite:!1,blending:r.CustomBlending,blendSrc:r.SrcAlphaFactor,blendDst:r.OneFactor,blendSrcAlpha:r.ZeroFactor,blendDstAlpha:r.OneFactor,uniforms:{uK:{value:0},uSeed:{value:e*3.7},uTint:{value:new r.Vector3(.5,.9,1.7)},uWay:{value:new r.Vector3(1,0,0)},uHim:{value:s.pos}}}),v=(i,c)=>(i.castShadow=i.receiveShadow=!1,i.frustumCulled=!1,i.matrixAutoUpdate=!1,n.add(i),{m:i,src:c}),d=a.map(i=>{const c=new r.Skeleton(i.skeleton.bones,i.skeleton.boneInverses),h=new r.SkinnedMesh(i.geometry,f);return c.update=()=>{},c.computeBoneTexture(),h.bind(c,i.bindMatrix),v(h,i)}),b=m.map(i=>{const c=new r.BufferGeometry;for(const h of["position","normal"]){const p=i.geometry.attributes[h];if(p){const x=new r.BufferAttribute(new Float32Array(p.count*3),3);x.setUsage(r.DynamicDrawUsage),c.setAttribute(h,x)}}return i.geometry.index&&c.setIndex(i.geometry.index),v(new r.Mesh(c,f),i)}),k=u.map(i=>v(new r.Mesh(i.geometry,f),i));t.add(n),this.sets.push({g:n,mat:f,sk:d,cl:b,ri:k,t:9,life:y})}}leave(s,o,t,u=y){const a=this.sets[this.next];this.next=(this.next+1)%g;const m=Math.hypot(s,o)||1;for(const{m:e,src:n}of a.sk)e.visible=n.visible,n.skeleton.update(),e.skeleton.boneMatrices.set(n.skeleton.boneMatrices),e.skeleton.boneTexture&&(e.skeleton.boneTexture.needsUpdate=!0);for(const{m:e,src:n}of a.cl){e.visible=n.visible,e.matrixWorld.copy(n.matrixWorld),e.matrix.copy(n.matrixWorld);const f=n.geometry.attributes,v=e.geometry.attributes;for(const d in v)W(f[d],v[d]),v[d].needsUpdate=!0}for(const{m:e,src:n}of a.ri)e.visible=n.visible,e.matrix.copy(n.matrixWorld),e.matrixWorld.copy(n.matrixWorld);a.t=0,a.life=u,a.mat.uniforms.uWay.value.set(s/m,0,o/m),a.mat.uniforms.uTint.value.set(t[0],t[1],t[2]).multiplyScalar(.34),a.mat.uniforms.uSeed.value=(a.mat.uniforms.uSeed.value+1.93)%97,a.g.visible=!0,this.live=1}update(s){if(!this.live)return;let o=0;for(const t of this.sets){if(!t.g.visible)continue;t.t+=s;const u=1-t.t/t.life;if(u<=0){t.g.visible=!1;continue}o=1,t.mat.uniforms.uK.value=u}this.live=o}clear(){for(const s of this.sets)s.g.visible=!1;this.live=0}}function W(l,s){if(!l.isInterleavedBufferAttribute&&l.array instanceof Float32Array&&l.itemSize===3){s.array.set(l.array);return}const o=s.array;for(let t=0;t<l.count;t++)o[t*3]=l.getX(t),o[t*3+1]=l.getY(t),o[t*3+2]=l.getZ(t)}export{M as Ghosts};
