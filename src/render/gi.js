import*as g from"three";import{take as m,takeJSON as _}from"../stock.js";const s={uGi:{value:null},uGiLo:{value:new Float32Array(4)},uGiN:{value:new Float32Array(4)},uGiOpen:{value:new Float32Array(4)},uGiMoon:{value:new Float32Array(3)},uGiFire:{value:new Float32Array(3)}},k=()=>{const a=new g.Data3DTexture(new Uint8Array(4).fill(255),1,1,1);return a.needsUpdate=!0,y(a)},y=a=>(Object.defineProperty(a,"isTexture",{value:!1}),a),L=a=>`
#if defined( USE_GI )
uniform lowp sampler3D uGi; uniform vec4 uGiLo, uGiN, uGiOpen; uniform vec3 uGiMoon, uGiFire;      // lo: corner, 1 / step; n: points each way, 0 = no grid here; open: what an open place sees up, sideways, down, and the least of the sky that stays
vec3 giSide( vec3 g, float k ) { vec3 q = texture( uGi, vec3( g.x / uGiN.x, ( clamp( g.y, 0.5, uGiN.y - 0.5 ) + k * uGiN.y ) / ( 6.0 * uGiN.y ), g.z / uGiN.z ) ).rgb; return q * q; }
// x: how open to the sky, against a place with nothing about it; yz: moon and fire thrown back; w: how far inside the grid
vec4 giAt( vec3 viewPos, vec3 viewN ) {
  if ( uGiN.w < 0.5 ) return vec4( 1.0, 0.0, 0.0, 0.0 );
  vec3 n = ( vec4( viewN, 0.0 ) * viewMatrix ).xyz, w = cameraPosition + ( vec4( viewPos, 0.0 ) * viewMatrix ).xyz + n * 0.40, g = ( w - uGiLo.xyz ) * uGiLo.w + 0.5, e = min( g, uGiN.xyz - g );
  float in1 = smoothstep( 0.0, 3.0, min( min( e.x, e.z ), e.y + 2.5 ) ); if ( in1 <= 0.0 ) return vec4( 1.0, 0.0, 0.0, 0.0 );
  vec3 k = n * n, q;
  ${a?"if ( k.y > k.x && k.y > k.z ) q = giSide( g, n.y > 0.0 ? 2.0 : 3.0 ); else if ( k.x > k.z ) q = giSide( g, n.x > 0.0 ? 0.0 : 1.0 ); else q = giSide( g, n.z > 0.0 ? 4.0 : 5.0 );":"q = k.x * giSide( g, n.x > 0.0 ? 0.0 : 1.0 ) + k.y * giSide( g, n.y > 0.0 ? 2.0 : 3.0 ) + k.z * giSide( g, n.z > 0.0 ? 4.0 : 5.0 );"}
  float open = k.y * ( n.y > 0.0 ? uGiOpen.x : uGiOpen.z ) + ( 1.0 - k.y ) * uGiOpen.y;
  return vec4( mix( 1.0, max( min( q.x / open, 1.12 ), uGiOpen.w ), in1 ), q.yz * in1, in1 );
}
#endif
`;function S(a){s.uGi.value=k();const e=g.ShaderChunk;for(const n of["standard","physical","lambert"])Object.assign(g.ShaderLib[n].uniforms,s);const i=(n,t,r)=>{if(!e[n].includes(t)){console.warn("[glow] another three.js:",n);return}e[n]=e[n].replace(t,r)};e.lights_pars_begin=`#define USE_GI
`+L(a)+e.lights_pars_begin,i("lights_fragment_begin","IncidentLight directLight;",`IncidentLight directLight;
#ifdef USE_GI
 vec4 gi = giAt( geometryPosition, geometryNormal );
#else
 vec4 gi = vec4( 1.0, 0.0, 0.0, 0.0 );
#endif
`),i("lights_fragment_begin","getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
#if ! defined( USE_SHADOWMAP ) || ( UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS )
 directLight.color *= gi.x;
#endif
`),e.lights_fragment_end=`#if defined( USE_GI ) && defined( RE_IndirectDiffuse )
 irradiance = irradiance * gi.x + uGiMoon * gi.y + uGiFire * gi.z;
 #if defined( RE_IndirectSpecular )
 radiance *= gi.x * mix( gi.x, 1.0, 0.35 );
 #endif
#endif
`+e.lights_fragment_end}class N{constructor(){this.grids={},this.now=null,this.scale=[1,1,1],this.tex=null}async load(e){if(this.grids[e])return!0;const[i,n]=await Promise.all([_(`assets/light/${e}.json`),m(`assets/light/${e}.webp`)]);if(!i)throw new Error(e);const t=await createImageBitmap(new Blob([n],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),[r,c,l]=i.n,o=6*c,d=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t.width,t.height):Object.assign(document.createElement("canvas"),{width:t.width,height:t.height}),f=d.getContext("2d",{willReadFrequently:!0});f.drawImage(t,0,0),t.close&&t.close();const v=new Uint32Array(f.getImageData(0,0,d.width,d.height).data.buffer),w=new Uint32Array(r*o*l);for(let u=0;u<l;u++){const G=u%i.cols*r,x=Math.floor(u/i.cols)*o;for(let h=0;h<o;h++){const p=(x+h)*d.width+G;w.set(v.subarray(p,p+r),(u*o+h)*r)}}return this.grids[e]={M:i,image:{data:new Uint8Array(w.buffer),width:r,height:o,depth:l}},!0}use(e){const i=this.grids[e]||null;if(this.now===(i&&e)||(this.now=i&&e,s.uGiN.value[3]=i?1:0,!i))return;if(this.tex)this.tex.dispose();else{const t=this.tex=new g.Data3DTexture(null,1,1,1);t.minFilter=t.magFilter=g.LinearFilter,t.unpackAlignment=4,s.uGi.value=y(t)}this.tex.image=i.image,this.tex.needsUpdate=!0;const{M:n}=i;s.uGiLo.value.set([...n.lo,1/n.step]),s.uGiN.value.set([...n.n,1]),s.uGiOpen.value.set([...n.open.map(t=>t/n.scale[0]),.18]),this.scale=n.scale}update(e,i,n,t=1){if(!this.now)return;const r=s.uGiMoon.value,c=s.uGiFire.value,l=e.intensity*this.scale[1]*t,o=53*n*this.scale[2]*t;r[0]=e.color.r*l,r[1]=e.color.g*l,r[2]=e.color.b*l,i&&(c[0]=i.color.r*o,c[1]=i.color.g*o,c[2]=i.color.b*o)}}export{N as Glow,S as glowEverywhere};
