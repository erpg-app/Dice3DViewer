import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { getDisplayBodyCount, normalizeDisplayRequest, normalizeDisplaySides, normalizeDisplayValue } from './displayRequest'
import type { RequiredViewerOptions } from './types'

const defaults = {
	mode: 'kinematic',
	theme: 'default',
	themeColor: '#2e8555'
} as Pick<RequiredViewerOptions, 'mode' | 'theme' | 'themeColor'>

describe('display-only request contract', () => {
	it('keeps invertSkin only on the dice that ask for it', () => {
		const request = normalizeDisplayRequest({
			id: 'duality',
			dice: [
				{ id: 'hope', sides: 12, value: 6 },
				{ id: 'fear', sides: 12, value: 1, invertSkin: true }
			]
		}, defaults)
		assert.equal('invertSkin' in request.dice[0]!, false)
		assert.equal(request.dice[1]?.invertSkin, true)
	})

	it('accepts d2 values 1 and 2', () => {
		assert.equal(normalizeDisplaySides(2), 2)
		assert.equal(normalizeDisplayValue(1, 2), 1)
		assert.equal(normalizeDisplayValue(2, 2), 2)
	})

	it('rejects invalid d2 values', () => {
		for(const value of [0, 3, 1.5, undefined]) {
			assert.throws(() => normalizeDisplayValue(value, 2), /outside 1-2|missing an integer value/)
		}
	})

	it('normalizes immutable resolved values without recalculating them', () => {
		const request = normalizeDisplayRequest({
			id: 'resolved-1',
			seed: 'visual-seed',
			dice: [
				{ id: 'coin', sides: 2, value: 2 },
				{ id: 'd20', sides: 20, value: 17, discarded: true }
			]
		}, defaults)
		assert.equal(request.mode, 'physics')
		assert.equal(request.seed, 'visual-seed')
		assert.deepEqual(request.dice.map(die => die.value), [2, 17])
		assert.equal(request.dice[1]?.discarded, true)
		assert.equal(Object.isFrozen(request), true)
		assert.equal(Object.isFrozen(request.dice), true)
	})

	it('presents the removed v2 kinematic mode physically', () => {
		for(const mode of ['physics', 'kinematic'] as const) {
			const request = normalizeDisplayRequest({
				id: `${mode}-1`,
				mode,
				dice: [{ id: 'coin', sides: 2, value: 1 }]
			}, defaults)
			assert.equal(request.mode, 'physics')
		}
		assert.throws(() => normalizeDisplayRequest({
			id: 'bad-mode',
			mode: 'teleport' as 'physics',
			dice: [{ id: 'coin', sides: 2, value: 1 }]
		}, defaults), /Invalid display mode/)
	})

	it('counts a semantic d100 as two visual bodies', () => {
		assert.equal(getDisplayBodyCount([
			{ sides: 2 },
			{ sides: 20 },
			{ sides: 100 }
		]), 4)
	})
})
