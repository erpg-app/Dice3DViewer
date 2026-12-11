import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { getPolyhedralModelCacheKey } from './render/assets'
import { assertThemeConfig, ThemeRepository } from './themeRepository'
import {
	createUpdatedViewerOptions,
	createViewerOptions,
	validateViewerOptions
} from './timelineOptions'
import type { ResolvedThemeConfig, ViewerOptions } from './types'

describe('viewer and theme configuration boundaries', () => {
	it('rejects invalid numeric viewer options before they reach Babylon or Havok', () => {
		const invalid: readonly ViewerOptions[] = [
			{ scale: 0 },
			{ mass: Number.NaN },
			{ startingHeight: -1 },
			{ colliderScale: 0 },
			{ shadowResolution: 0 },
			{ shadowTransparency: 1.1 },
			{ friction: -0.1 },
			{ settleTimeout: 0 }
		]
		for(const options of invalid) {
			assert.throws(() => validateViewerOptions(createViewerOptions(options)))
		}
	})

	it('follows the system for reduced motion unless told otherwise', () => {
		assert.equal(createViewerOptions({}).reducedMotion, 'auto')
		for(const reducedMotion of ['auto', 'always', 'never'] as const) {
			assert.doesNotThrow(() => validateViewerOptions(createViewerOptions({ reducedMotion })))
		}
		assert.throws(() => validateViewerOptions(createViewerOptions({ reducedMotion: 'sometimes' as 'auto' })), /reducedMotion/)
	})

	it('keeps the last valid options when a merged update is rejected', () => {
		const current = createViewerOptions({ scale: 5, gravity: 1.3 })
		validateViewerOptions(current)
		assert.throws(() => createUpdatedViewerOptions(current, { scale: -2 }))
		assert.equal(current.scale, 5)
		assert.equal(current.gravity, 1.3)
		const updated = createUpdatedViewerOptions(current, { gravity: 0 })
		assert.equal(updated.gravity, 0)
	})

	it('validates material and coin structures at the fetch boundary', () => {
		assert.doesNotThrow(() => assertThemeConfig({
			material: { type: 'color', diffuseTexture: { light: 'light.webp', dark: 'dark.webp' } },
			diceAvailable: ['d6'],
			coin: {
				front: { value: 1, texture: 'front.svg' },
				back: { value: 2, texture: 'back.svg' },
				diameter: 1,
				thickness: 0.12
			}
		}, 'valid'))
		assert.throws(() => assertThemeConfig({
			material: { type: 'unknown' },
			diceAvailable: ['d6']
		}, 'invalid'), /material\.type/)
		assert.throws(() => assertThemeConfig({
			material: { type: 'color' },
			diceAvailable: ['d6'],
			coin: {
				front: { value: 2, texture: 'front.svg' },
				back: { value: 1, texture: 'back.svg' }
			}
		}, 'invalid-coin'), /coin\.front/)
	})

	it('separates external models with identical file names by their full URL', () => {
		const first = {
			meshName: 'default',
			meshFilePath: 'https://themes.example/first/default.json'
		} as ResolvedThemeConfig
		const second = {
			meshName: 'default',
			meshFilePath: 'https://themes.example/second/default.json'
		} as ResolvedThemeConfig
		assert.notEqual(getPolyhedralModelCacheKey(first), getPolyhedralModelCacheKey(second))
	})
})

describe('theme configuration cache', () => {
	const response = () => Response.json({ material: { type: 'color' }, diceAvailable: ['d6'] })

	it('shares requests across look updates and refreshes only changed external paths', async t => {
		const fetch = t.mock.method(globalThis, 'fetch', async () => response())
		const options = createViewerOptions({ externalThemes: { a: '/first', b: '/stable' } })
		const themes = new ThemeRepository(options)
		const a = themes.load('a')
		const b = themes.load('b')
		themes.updateOptions(createUpdatedViewerOptions(options, { themeColor: '#006699' }))
		assert.equal(themes.load('a'), a)
		await Promise.all([a, b])
		themes.updateOptions(createUpdatedViewerOptions(options, { externalThemes: { a: '/next', b: '/stable' } }))
		assert.equal(themes.load('b'), b)
		assert.equal((await themes.load('a')).basePath, '/next')
		assert.equal(fetch.mock.callCount(), 3)
	})

	it('uses one asset root throughout a pending request and respects later origin changes', async t => {
		t.mock.method(globalThis, 'fetch', async () => response())
		const options = createViewerOptions({ assetPath: '/first/' })
		const themes = new ThemeRepository(options)
		const pending = themes.load('a')
		const updated = createUpdatedViewerOptions(options, { assetPath: '/next/' })
		themes.updateOptions(updated)
		assert.equal((await pending).meshFilePath, '/first/themes/default/default.json')
		assert.equal((await themes.load('a')).basePath, '/next/themes/a')
		themes.updateOptions(createUpdatedViewerOptions(updated, { origin: 'https://themes.example' }))
		assert.equal((await themes.load('a')).basePath, 'https://themes.example/next/themes/a')
	})

	it('retries a failed request without letting a late failure evict its replacement', async t => {
		let fail!: (reason: Error) => void
		const pending = new Promise<Response>((_, reject) => { fail = reject })
		const fetch = t.mock.method(globalThis, 'fetch', async () => response())
		fetch.mock.mockImplementationOnce(() => pending)
		const options = createViewerOptions({})
		const themes = new ThemeRepository(options)
		const original = themes.load('a')
		themes.updateOptions(createUpdatedViewerOptions(options, { externalThemes: { a: '/new' } }))
		const replacement = themes.load('a')
		fail(new Error('offline'))
		await assert.rejects(original, /offline/)
		assert.equal(themes.load('a'), replacement)
		await replacement
		fetch.mock.mockImplementationOnce(async () => new Response(null, { status: 503 }))
		await assert.rejects(themes.load('b'), /503/)
		await themes.load('b')
		assert.equal(fetch.mock.callCount(), 4)
	})
})
