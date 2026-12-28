import*as a from"three";const f={uGrC:["granite_c",[120,118,112]],uGrN:["granite_n",[128,128,128]],uSnN:["snow_n",[128,128,128]],uGrm:["grime",[128,128,128]],uWdN:["wood_n",[128,128,158]]},n={},s=e=>l!=="medium"?8:e==="uGrm"?1:4;let l="high";function p(e){l=e;for(const r in n){const t=n[r].value,i=s(r);!t.isDataTexture&&t.anisotropy!==i&&(t.anisotropy=i,t.needsUpdate=!0)}}function d(e){if(n[e])return n[e];const[r,t]=f[e],i=new a.DataTexture(new Uint8Array([...t,255]),1,1);i.needsUpdate=!0;const c=n[e]={value:i};return new a.TextureLoader().load(`./assets/textures/${r}.webp`,o=>{o.wrapS=o.wrapT=a.RepeatWrapping,o.anisotropy=s(e),o.colorSpace=a.NoColorSpace,c.value=o}),c}function u(e,...r){for(const t of r)e.uniforms[t]=d(t)}const g=`
float slA = 0.0, slG = 0.0; vec3 slF = vec3(0.0, 0.0, 1.0), slS = vec3(0.0);      // how much of this pixel is snow; how plain its grains can be seen, how the one grain here is turned (view space); what they flash
void RE_Direct_Land(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
  RE_Direct_Physical(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  if (slA > 0.0) {
    float d = dot(geometryNormal, directLight.direction), x = max((d + 0.55) / 1.55 * 0.62 - max(d, 0.0), 0.0);
    reflectedLight.directDiffuse += slA * x * directLight.color * BRDF_Lambert(material.diffuseContribution) * vec3(0.80, 0.93, 1.07);
    if (slG > 0.0) slS += slG * directLight.color * smoothstep(0.990, 0.9990, dot(slF, normalize(directLight.direction + geometryViewDir)));
  }
}
#undef RE_Direct
#define RE_Direct RE_Direct_Land
// the grain a point of the snow lies on (p: metres along it, N: view space normal)
void slGrain(vec2 p, vec3 N, float a, float dist) {
  slA = a; slG = a * (1.0 - smoothstep(1.6, 5.5, dist)); if (slG <= 0.0) return; vec2 c = floor(p * 330.0), f = fract(p * 330.0) - 0.5, q = fract(c * vec2(0.1031, 0.1030) * 1.37); q += dot(q, q.yx + 33.33); float r = fract((q.x + q.y) * q.x), r2 = fract(r * 57.31), r3 = fract(r * 311.7);
  slG *= step(0.72, r3) * (0.25 + 0.75 * r2 * r2) * smoothstep(0.42, 0.18, length(f)); slF = normalize(N + (vec3(r, r2, r3) - 0.5) * 1.7);
}
`;function h(e){e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+g).replace("#include <opaque_fragment>",`outgoingLight += slS * 0.55;
#include <opaque_fragment>`)}export{g as SNOW_LIGHT,u as land,h as snowLight,p as tileQuality};
