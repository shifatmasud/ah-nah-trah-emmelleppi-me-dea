// extracted from https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js at byte 1548671
#version 300 es
precision mediump float;
uniform vec4 uColor;
uniform float uLight;
uniform vec2 uPx, uSpot;
out vec4 o;
void main() {
	vec2 q = vec2( gl_FragCoord.x / uPx.x, 1.0 - gl_FragCoord.y / uPx.y );
	float d = length( ( q - uSpot ) * vec2( uPx.x / uPx.y, 1.0 ) );
	float light = uLight * mix( 0.7, 1.08, 1.0 - smoothstep( 0.25, 1.3, d ) );
	o = vec4( uColor.rgb * uColor.a * light, uColor.a );
}