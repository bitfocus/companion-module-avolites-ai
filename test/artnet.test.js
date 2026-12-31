import assert from 'node:assert/strict'
import { test } from 'node:test'
import { dmxPacket } from '../src/artnet.js'
import { Layers } from '../src/layers.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('packets follow the Art-Net standard', () => {
	const layers = new Layers()
	layers.setIntensity(2, 40)
	const packet = dmxPacket(3, layers.data)
	assert.equal(packet.length, 530)
	assert.equal(packet.subarray(0, 18).toString('hex'), '4172742d4e6574000050000e000003000200')
	assert.equal(packet[18 + 122], 102)
})

test('Stop buttons made from the old presets keep their layer', () => {
	const layer = { isExpression: false, value: '3' }
	const { updatedActions } = UpgradeScripts[0](
		{ currentConfig: {} },
		{ config: null, actions: [{ actionId: 'Stop', options: { layers_play: layer } }] },
	)
	assert.deepEqual(updatedActions[0].options, { layers_stop: layer })
})
