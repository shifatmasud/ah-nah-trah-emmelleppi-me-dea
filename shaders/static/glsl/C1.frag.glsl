// extracted from https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js at byte 1546958
#version 300 es
precision mediump float;
#define SAT 0.8
in vec2 vUv;
uniform sampler2D uTex;
uniform int uMode;          // 0 texture, 1 ombra della texture, 2 colore pieno (ombre dei bastoncini)
uniform vec4 uColor;
uniform float uBias, uLight;
uniform vec2 uPx;           // dimensioni del canvas in px del device
uniform vec2 uSpot;
out vec4 o;
void main() {
	if ( uMode == 1 ) {
		float a = texture( uTex, vUv, uBias ).a * uColor.a * uLight;
		o = vec4( uColor.rgb * a, a );
		return;
	}
	vec4 c = uMode == 0 ? texture( uTex, vUv ) : vec4( uColor.rgb * uColor.a, uColor.a );
	// colori un po' smorzati (SAT): i pastelli puri erano troppo sgargianti; la luminanza resta
	c.rgb = mix( vec3( dot( c.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), c.rgb, SAT );
	// faro: pieno al centro alto, i lati più scuri; luce calda
	vec2 q = vec2( gl_FragCoord.x / uPx.x, 1.0 - gl_FragCoord.y / uPx.y );
	float d = length( ( q - uSpot ) * vec2( uPx.x / uPx.y, 1.0 ) );
	float light = uLight * mix( 0.62, 1.1, 1.0 - smoothstep( 0.2, 1.25, d ) );
	// da foto (2026-10-12 sera): un po' di contrasto (curva a S), la grana della pellicola fissa (rumore per
	// pixel dello schermo), i colori un filo più caldi e meno saturi. Sui valori senza l'alfa premoltiplicata
	vec3 col = c.rgb * light * vec3( 1.0, 0.97, 0.91 );
	if ( c.a > 0.002 ) {
		vec3 u = col / c.a;
		u = mix( u, u * u * ( 3.0 - 2.0 * u ), 0.22 );
		float grain = fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - 0.5;
		u += grain * 0.045;
		col = u * c.a;
	}
	o = vec4( col, c.a );
}