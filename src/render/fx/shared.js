import*as e from"three";const m=new URL("../../../assets/fx/",import.meta.url).href,h={fireA:{grid:[8,8],n:64,mv:.08703,box:[.945,1.581]},fireB:{grid:[8,8],n:64,mv:.07354,box:[.941,1.637]},wall:{grid:[4,16],n:64,mv:.09149,box:[1.763,.962]},puff:{grid:[8,9],mv:.19057,foot:[.24,.38],parts:[[0,16,1.5,.8],[16,20,2.1,.92],[36,16,.62,.6],[52,20,1.36,.96]]},blood:{grid:[8,8],mv:.07766,parts:[[0,24,1.36,1.36],[24,20,1.2,1.2],[44,20,1.45,1.45]]}};function w(i){const r=new e.TextureLoader,o=i?"_lite":"",n=[],t=d=>{let l;n.push(new Promise(c=>{l=c}));const a=r.load(m+d+".webp",l,void 0,()=>{console.warn("[vfx] missing texture "+d),l()});return a.flipY=!1,a.colorSpace=e.NoColorSpace,a.wrapS=a.wrapT=e.ClampToEdgeWrapping,a.minFilter=e.LinearMipmapLinearFilter,a.magFilter=e.LinearFilter,a.generateMipmaps=!0,a};return{T:{fireA:t("fire_a"+o),fireAmv:t("fire_a_mv"),fireB:t("fire_b"+o),fireBmv:t("fire_b_mv"),wall:t("fire_wall"+o),wallmv:t("fire_wall_mv"),puff:t("puff"+o),puffmv:t("puff_mv"),blood:t("blood"+o),bloodmv:t("blood_mv"),stains:t("stains"+o),ink:t("ink")},ready:Promise.all(n)}}const F=i=>`vec2(${i.map(r=>r.toFixed(6)).join(", ")})`,b=`
uniform vec4 uFxFog;      // colour, density at eye height
out float vFog;
out float vViewZ;
void fxFog(float viewZ) { vViewZ = viewZ; vFog = 1.0 - exp(-uFxFog.w * max(viewZ, 0.0)); }
`,y=`
uniform vec4 uFxFog;
in float vFog;
in float vViewZ;
#ifdef SOFT
uniform sampler2D tDepth;
uniform vec4 uDepthP;     // near, far, 1 / width, 1 / height
float sceneZ() {
  float d = texture(tDepth, gl_FragCoord.xy * uDepthP.zw).x * 2.0 - 1.0;
  return (2.0 * uDepthP.x * uDepthP.y) / (uDepthP.y + uDepthP.x - d * (uDepthP.y - uDepthP.x));
}
float soft(float range) { return clamp((sceneZ() - vViewZ) / range, 0.0, 1.0); }
#else
float soft(float range) { return 1.0; }
#endif
vec4 fogged(vec4 c) { return vec4(c.rgb * (1.0 - vFog) + uFxFog.rgb * (vFog * c.a), c.a); }
`,A=`
vec2 cellUv(vec2 uv, float f, vec2 grid) {
  uv = clamp(uv, 0.006, 0.994);
  return (vec2(mod(f, grid.x), floor(f / grid.x)) + vec2(uv.x, 1.0 - uv.y)) / grid;
}
vec4 flip(sampler2D tex, sampler2D mv, vec2 uv, float f0, float f1, float k, vec2 grid, float range) {
  vec2 dx = dFdx(uv) / grid, dy = dFdy(uv) / grid;
  vec2 m0 = (textureLod(mv, cellUv(uv, f0, grid), 0.0).rg * 2.0 - 1.003922) * range;
  vec2 m1 = (textureLod(mv, cellUv(uv, f1, grid), 0.0).rg * 2.0 - 1.003922) * range;
  return mix(textureGrad(tex, cellUv(uv - m0 * k, f0, grid), dx, dy), textureGrad(tex, cellUv(uv + m1 * (1.0 - k), f1, grid), dx, dy), k);
}
`,D=`
vec3 fireRamp(float e, float hue) {
  float h = clamp(e * 0.80 + hue * 0.55 - 0.06, 0.0, 1.0);
  vec3 c = mix(vec3(1.10, 0.115, 0.007), vec3(2.70, 0.98, 0.15), h);
  c += vec3(2.9, 2.35, 0.95) * pow(clamp((h - 0.58) / 0.42, 0.0, 1.0), 1.7);      // the heart of a fire is the brightest thing of the night: on film it burns out to straw and white
  return c * pow(e, 1.55) * 1.12;      // (steep: dark gaps between the tongues, or a flame is one smooth cloud)
}
`;function _(i,r,o,n={}){const t=new e.ShaderMaterial({vertexShader:i,fragmentShader:r,uniforms:o,defines:n.defines||{},transparent:!0,depthWrite:!1,depthTest:!0,side:n.side??e.DoubleSide,blending:e.CustomBlending,blendEquation:e.AddEquation,blendSrc:e.OneFactor,blendDst:n.add?e.OneFactor:e.OneMinusSrcAlphaFactor,blendSrcAlpha:e.OneFactor,blendDstAlpha:n.add?e.OneFactor:e.OneMinusSrcAlphaFactor,toneMapped:!1,fog:!1});return n.polygonOffset&&(t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-4),t}function g(i){const r=i?new e.InstancedBufferGeometry:new e.BufferGeometry;return r.setIndex(new e.BufferAttribute(new Uint16Array([0,1,2,0,2,3]),1)),r.setAttribute("position",new e.BufferAttribute(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),r}function x(i,r,o){const n=i.updateRanges;n.length===0?(r.start=0,r.count=o,n.push(r)):o>r.count&&(r.count=o),i.needsUpdate=!0}function O(i,r,o,n,t){const s=r.reduce((f,v)=>f+v[1],0),d=new Float32Array(i*s),l=new e.InstancedInterleavedBuffer(d,s,1);l.setUsage(e.DynamicDrawUsage);const a=t||g(!0);let c=0;for(const[f,v]of r)a.setAttribute(f,new e.InterleavedBufferAttribute(l,v,c)),c+=v;a.instanceCount=0;const u=new e.Mesh(a,o);u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.renderOrder=n,u.visible=!1;const p={start:0,count:0};return{mesh:u,data:d,stride:s,commit(f){a.instanceCount=f,u.visible=f>0,f>0&&x(l,p,f*s)}}}const S=[[9.9,3.25,0,9.9,3.25,20.5],[-10.45,3.1,10.2,-10.45,3.1,21],[-10.75,2.8,-3,-10.75,2.8,6.6],[-9,9,-45.4,9,9,-45.4]],U=[[13.25,5.5,0,13.25,5.5,20.5],[-17.05,7.45,-8,-17.05,7.45,24],[-10.45,3.15,10.2,-10.45,3.15,21],[-10.75,2.85,-3,-10.75,2.85,6.6],[-4.6,11.4,25,4.6,11.4,25],[-7.8,10.2,-12.5,7.8,10.2,-12.5],[7,6.6,-12.5,17,6.6,-12.5],[-17,6.6,-12.5,-7,6.6,-12.5],[-17.5,7.42,-58,-17.5,7.42,-14],[17.5,7.42,-58,17.5,7.42,-14],[-9,15.8,-53,9,15.8,-53],[-9,9.05,-45.4,9,9.05,-45.4]];export{S as EAVES,D as FIRE_RAMP,A as FLIP_FRAG,b as FOG_VERT,h as FX,U as RIDGES,y as SOFT_FRAG,O as instancedQuads,w as loadFxTextures,_ as makeMaterial,x as markUpload,g as quadGeometry,F as v2};
