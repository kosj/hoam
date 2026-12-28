import*as l from"three";import{VIEW as w}from"./unseen.js";const c=l.ShaderChunk,y=`
				if ( shadowRadius > 3.0 ) {
					vec2 rx = shadowRadius * texelSize; float ph = interleavedGradientNoise( gl_FragCoord.xy ) * PI2, wide = 0.0, away = 0.0, sum = 0.0;
					for ( int i = 0; i < 5; i ++ ) { vec2 o = vogelDiskSample( i, 5, ph ) * rx; wide += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z + dot( sLean, o ) ) ); }
					if ( wide > 4.99 ) return 1.0;
					for ( int i = 0; i < 4; i ++ ) { vec2 o = vogelDiskSample( i, 4, ph + 1.3 ) * rx; away += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z + dot( sLean, o ) - 0.0108 ) ); }
					vec2 r = rx * mix( 0.24, 1.0, clamp( ( 1.0 - away * 0.25 ) / max( 1.0 - wide * 0.2, 0.05 ), 0.0, 1.0 ) );
					for ( int i = 0; i < 12; i ++ ) { vec2 o = vogelDiskSample( i, 12, ph + 2.1 ) * r; sum += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z + dot( sLean, o ) ) ); }
					return mix( 1.0, sum / 12.0, shadowIntensity );
				}`,p=72,u=`
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			vec2 q = abs( shadowCoord.xy / shadowCoord.w - 0.5 ); float gone = smoothstep( 0.415, 0.492, max( q.x, q.y ) );
			float s = gone < 1.0 ? nearShadow( shadowMap, shadowMapSize, shadowIntensity, shadowBias, shadowRadius, shadowCoord ) : 1.0; if ( gone <= 0.0 ) return s; float f = 1.0;
			#if NUM_DIR_LIGHT_SHADOWS > 1
				vec3 c = vDirectionalShadowCoord[ 1 ].xyz + vec3( 0.0, 0.0, directionalLightShadows[ 1 ].shadowBias ); vec2 e = abs( c.xy - 0.5 );
				if ( max( e.x, e.y ) < 0.499 && c.z < 1.0 ) { vec2 t = 0.75 / directionalLightShadows[ 1 ].shadowMapSize;
					f = 0.25 * ( texture( directionalShadowMap[ 1 ], c + vec3( - t.x, - 0.4 * t.y, 0.0 ) ) + texture( directionalShadowMap[ 1 ], c + vec3( 0.4 * t.x, - t.y, 0.0 ) ) + texture( directionalShadowMap[ 1 ], c + vec3( t.x, 0.4 * t.y, 0.0 ) ) + texture( directionalShadowMap[ 1 ], c + vec3( - 0.4 * t.x, t.y, 0.0 ) ) );
					f = mix( 1.0, f, directionalLightShadows[ 1 ].shadowIntensity * smoothstep( 0.499, 0.45, max( e.x, e.y ) ) ); }
			#endif
			return mix( s, f, gone );
		}`;function S(){let h=c.shadowmap_pars_fragment;const t=h.indexOf("float getShadow( sampler2DShadow");if(t<0)return!1;let s=h.slice(0,t),e=h.slice(t);const o="shadowCoord.xyz /= shadowCoord.w;",i="vec2 texelSize = vec2( 1.0 ) / shadowMapSize;";if(!e.includes(o)||!e.includes(i))return!1;e=e.replace(o,o+" vec3 sdx = dFdx( shadowCoord.xyz ), sdy = dFdy( shadowCoord.xyz ); float sdet = sdx.x * sdy.y - sdx.y * sdy.x; vec2 sLean = abs( sdet ) > 1e-13 ? clamp( vec2( sdy.y * sdx.z - sdx.y * sdy.z, sdx.x * sdy.z - sdy.x * sdx.z ) / sdet, -1.3, 1.3 ) : vec2( 0.0 );").replace(i,i+y);const d=`return mix( 1.0, shadow, shadowIntensity );
		}`;let r=e.indexOf(d);if(r<0)return!1;r+=d.length,e=e.slice(0,r).replace("float getShadow( sampler2DShadow","float nearShadow( sampler2DShadow")+u+e.slice(r),c.shadowmap_pars_fragment=s+e;const a=c.lights_fragment_begin,n=a.indexOf("directionalLight = directionalLights[ i ];"),f=a.indexOf("#pragma unroll_loop_end",n),x=a.lastIndexOf("}",f);return n<0||f<0||(c.lights_fragment_begin=a.slice(0,n)+`#if ! defined( USE_SHADOWMAP ) || NUM_DIR_LIGHT_SHADOWS < 2 || UNROLLED_LOOP_INDEX != 1
		`+a.slice(n,x)+`#endif
	`+a.slice(x)),!0}class g{constructor(t,s){const e=this.light=new l.DirectionalLight(0,0),o=e.shadow.camera;e.name="far_shade",e.castShadow=!0,e.shadow.mapSize.set(s,s),e.shadow.autoUpdate=!1,e.shadow.radius=1.2,e.shadow.bias=-6e-4,e.shadow.normalBias=.16,o.left=o.bottom=-p,o.right=o.top=p,o.near=1,o.far=230,this.at=new l.Vector3(1e6,0,0),this.dir=new l.Vector3,this.zone=null,this.wait=0,t.add(e),t.add(e.target)}update(t,s,e,o,i){const d=this.light;this.wait-=i,d.shadow.intensity=o,!(this.wait>0||e===this.zone&&this.dir.dot(s)>.99995&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<24)&&(this.wait=.35,this.zone=e,this.dir.copy(s),this.at.copy(t),d.target.position.copy(t),d.position.copy(t).addScaledVector(s,120),d.updateMatrixWorld(),d.target.updateMatrixWorld(),d.shadow.needsUpdate=!0)}cast(t,s,e,o){const i=this.light;if(!i.shadow.needsUpdate||!s[0].includes(i))return;const d=w.ready,r=e.map(a=>a.root||a.model).filter(a=>a&&a.visible);for(const a of r)a.visible=!1;o&&o.release(),w.ready=!1;try{t([[i],s[1],s[2]])}finally{w.ready=d;for(const a of r)a.visible=!0}}}export{g as FarShade,S as softShadows};
