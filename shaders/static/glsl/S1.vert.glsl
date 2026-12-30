// extracted from https://ah-nah-trah.emmelleppi.me/assets/index-BcxRKVxj.js at byte 1546358
#version 300 es
in vec2 aCorner;
uniform vec2 uRes, uRectMin, uRectMax, uAnchor, uPos, uPivot, uShift;
uniform vec4 uUv;           // origine e misura (px del pezzo) di una ripetizione della texture
uniform float uRot, uScaleX;
out vec2 vUv;
void main() {
	vec2 local = mix( uRectMin, uRectMax, aCorner );
	vUv = ( local - uUv.xy ) / uUv.zw;
	vec2 p = local - uAnchor - uPivot;
	p.x *= uScaleX;
	float c = cos( uRot ), s = sin( uRot );
	p = vec2( c * p.x - s * p.y, s * p.x + c * p.y ) + uPivot;
	vec2 q = ( uPos + p + uShift ) / uRes * 2.0 - 1.0;
	gl_Position = vec4( q.x, - q.y, 0.0, 1.0 );
}