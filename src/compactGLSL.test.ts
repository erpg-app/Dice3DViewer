import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { compactGLSL } from '../scripts/compact-glsl.mjs'

const SHADER = `
precision highp float;
#define HASHP highp
uniform vec3 uColor;
uniform vec3 uGlow;
varying vec2 vUv;
// A helper with its own names.
vec3 shade(vec3 color, float amount) {
	HASHP float level = amount * 0.5;
	return color * level + 1.0;
}
void main() {
	vec3 result = shade(uColor, vUv.x);
	float minus = 2.0 - -vUv.y;
	gl_FragColor = vec4(result + uGlow - minus, 1.0);
}`

describe('compactGLSL', () => {
	const out = compactGLSL(SHADER)

	it('keeps interface names, macros, builtins and fields', () => {
		for(const name of ['uColor', 'uGlow', 'vUv', 'HASHP', 'main', 'gl_FragColor', 'vUv.x', 'vUv.y', 'precision highp float;']) {
			assert.ok(out.includes(name), `${name} is kept`)
		}
		assert.match(out, /^uniform vec3 uColor,uGlow;$/m, 'same-type uniforms are merged')
	})

	it('shortens the names the shader declares itself', () => {
		for(const name of ['shade', 'color', 'amount', 'level', 'result', 'minus']) {
			assert.doesNotMatch(out, new RegExp(`\\b${name}\\b`), `${name} is renamed`)
		}
		assert.doesNotMatch(out, /\/\//, 'comments are dropped')
	})

	it('never forms a decrement and trims float literals', () => {
		assert.match(out, /2\.- -vUv\.y/)
		assert.doesNotMatch(out, /--|\+\+/)
		assert.doesNotMatch(out, /\b0\.5\b|\b1\.0\b/)
		assert.match(out, /\.5/)
	})
})
