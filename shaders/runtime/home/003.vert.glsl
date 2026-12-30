#version 300 es
in vec2 aPos;
uniform vec2 uRes;
void main() {
	vec2 q = aPos / uRes * 2.0 - 1.0;
	gl_Position = vec4( q.x, - q.y, 0.0, 1.0 );
}