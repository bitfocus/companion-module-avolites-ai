import { combineRgb } from '@companion-module/base'
import { LAYERS } from './layers.js'

const YELLOW = combineRgb(255, 255, 0)
const RED = combineRgb(255, 0, 0)

const BUTTONS = [
	{ text: 'Play', bgcolor: YELLOW, actionId: 'Play', options: { playmodes: '0' }, layerId: 'layers_play' },
	{ text: 'Loop', bgcolor: YELLOW, actionId: 'Play', options: { playmodes: '1' }, layerId: 'layers_play' },
	{ text: 'Bounce', bgcolor: YELLOW, actionId: 'Play', options: { playmodes: '2' }, layerId: 'layers_play' },
	{ text: 'Stop', bgcolor: RED, actionId: 'Stop', layerId: 'layers_stop' },
	{ text: 'Pause', bgcolor: RED, actionId: 'Pause', layerId: 'layers_pause' },
]

export function getPresets() {
	const presets = {}
	const structure = LAYERS.map((layer) => ({
		id: `layer${layer}`,
		name: `Layer ${layer}`,
		definitions: BUTTONS.map(({ text, bgcolor, actionId, options, layerId }) => {
			const id = `${text.toLowerCase()}${layer}`
			presets[id] = {
				type: 'simple',
				name: `${text} layer ${layer}`,
				style: { text, size: 18, color: 0, bgcolor },
				steps: [{ down: [{ actionId, options: { ...options, [layerId]: String(layer) } }], up: [] }],
				feedbacks: [],
			}
			return id
		}),
	}))
	return { structure, presets }
}
