/**
 * Build-time GLSL shrinker for the shaders kept in template literals.
 *
 * Only lexical changes that cannot alter what a shader computes:
 * - comments, indentation and spaces around punctuation go (around + and -
 *   only where `a - -b` cannot become a decrement); preprocessor lines stay as
 *   written;
 * - names the shader declares itself (locals, parameters, helper functions)
 *   get short names. Uniforms, attributes and varyings are looked up from
 *   JavaScript or linked between stages, so they keep theirs, as do `main`,
 *   anything a preprocessor line mentions and every field after a dot;
 * - float literals lose redundant zeros (`0.5` → `.5`, `1.0` → `1.`);
 * - consecutive declarations of one qualifier and type are merged
 *   (`uniform float a,b;`).
 */

const TYPES = 'void|bool|int|uint|float|[biu]?vec[234]|mat[234](?:x[234])?|sampler2D|samplerCube|sampler3D|sampler2DArray'
const DECLARATION = new RegExp(`\\b(?:${TYPES})\\s+([A-Za-z_]\\w*)`, 'g')
const INTERFACE = /^\s*(?:uniform|attribute|varying|in|out)\b/
/** Never produced as a short name: GLSL keywords of two letters. */
const RESERVED = new Set(['do', 'if', 'in'])

const shortNames = function*(taken) {
	const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
	for(const a of letters) if(!taken.has(a)) yield a
	for(const a of letters) for(const b of letters + '0123456789_') {
		const name = a + b
		if(!taken.has(name) && !RESERVED.has(name)) yield name
	}
}

/** Short names for what the shader declares itself. */
const renameMap = source => {
	const lines = source.split('\n')
	const keep = new Set(['main'])
	for(const line of lines) {
		if(line.trimStart().startsWith('#') || INTERFACE.test(line)) {
			for(const name of line.replace(/\/\/.*$/, '').match(/[A-Za-z_]\w*/g) ?? []) keep.add(name)
		}
	}
	const code = lines.filter(line => !line.trimStart().startsWith('#')).join('\n').replace(/\/\/.*$/gm, '')
	const declared = new Set()
	for(const match of code.matchAll(DECLARATION)) {
		const name = match[1]
		if(!keep.has(name) && !name.startsWith('gl_')) declared.add(name)
	}
	const taken = new Set(source.match(/[A-Za-z_]\w*/g) ?? [])
	// Most used first, so the commonest names get one letter.
	const uses = name => (code.match(new RegExp(`(?<![\\w.])${name}\\b`, 'g')) ?? []).length
	const names = shortNames(taken)
	const map = new Map()
	for(const name of [...declared].sort((a, b) => uses(b) - uses(a) || (a < b ? -1 : 1))) {
		const short = names.next().value
		if(short && short.length < name.length) map.set(name, short)
	}
	return map
}

export const compactGLSL = source => {
	const map = renameMap(source)
	const lines = source.split('\n').map(line => line.replace(/\/\/.*$/, '').trim()).filter(Boolean)
	const out = []
	let group = ''
	for(const line of lines) {
		if(line.startsWith('#')) {
			out.push(line)
			group = ''
			continue
		}
		const tight = line
			.replace(/(?<![\w.])[A-Za-z_]\w*/g, name => map.get(name) ?? name)
			.replace(/(?<![\w.])0\.(\d)/g, '.$1')
			.replace(/(?<![\w.])(\d+)\.0+(?![\w.])/g, '$1.')
			.replace(/\s*([=,;(){}*/<>?:&|!])\s*/g, '$1')
			// Around + and -, only where no ++ or -- could form.
			.replace(/([^+\-\s])\s+(?=[+-])/g, '$1')
			.replace(/([+-])\s+(?=[^+\-\s])/g, '$1')
		const declaration = /^((?:uniform|varying|attribute) \w+) (\w+(?:\[\d+\])?);$/.exec(tight)
		if(declaration && declaration[1] === group) {
			out[out.length - 1] = `${out[out.length - 1].slice(0, -1)},${declaration[2]};`
			continue
		}
		group = declaration ? declaration[1] : ''
		out.push(tight)
	}
	return out.join('\n')
}
