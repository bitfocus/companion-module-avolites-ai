import { splitRgb } from '@companion-module/base'
import { LAYERS, PlayMode } from './layers.js'

const PLAY_MODES = [PlayMode.Once, PlayMode.Loop, PlayMode.Bounce]

export function getActions(instance) {
	const number = (id, label, initial, min, max) => ({
		type: 'number',
		id,
		label: `${label} (${min} - ${max})`,
		default: initial,
		min,
		max,
	})
	const layerOption = (id) => ({
		type: 'dropdown',
		id,
		label: 'Layer',
		default: '1',
		choices: LAYERS.map((layer) => ({ id: String(layer), label: `Layer ${layer}` })),
	})
	/** Every action has its own id for the layer option */
	const action = (name, layerId, options, run) => ({
		name,
		options: [...options, layerOption(layerId)],
		callback: ({ options }) => {
			run(instance.layers, Number(options[layerId]), options)
			instance.device?.send()
		},
	})
	const intensity = action(
		'Intensity',
		'layers_int',
		[number('Intensityid', 'Intensity', 100, 0, 100)],
		(layers, layer, { Intensityid, choke }) => {
			if (choke === '1') for (const other of LAYERS) layers.setIntensity(other, 0)
			layers.setIntensity(layer, Intensityid)
		},
	)
	intensity.options.push({
		type: 'dropdown',
		id: 'choke',
		label: 'Other layers',
		default: '0',
		choices: [
			{ id: '0', label: 'Keep active' },
			{ id: '1', label: 'All to 0' },
		],
	})

	return {
		File: action(
			'File',
			'layers_file',
			[number('Directoryid', 'Directory', 0, 0, 255), number('Fileid', 'File', 1, 0, 255)],
			(layers, layer, { Directoryid, Fileid }) => layers.setFile(layer, Directoryid, Fileid),
		),
		Play: action(
			'Play',
			'layers_play',
			[
				{
					type: 'dropdown',
					id: 'playmodes',
					label: 'Playmode',
					default: '0',
					choices: [
						{ id: '0', label: 'Play once' },
						{ id: '1', label: 'Loop' },
						{ id: '2', label: 'Bounce' },
					],
				},
			],
			(layers, layer, { playmodes }) => layers.setPlayMode(layer, PLAY_MODES[playmodes]),
		),
		Stop: action('Stop', 'layers_stop', [], (layers, layer) => layers.setPlayMode(layer, PlayMode.Stop)),
		Pause: action('Pause', 'layers_pause', [], (layers, layer) => layers.setPlayMode(layer, PlayMode.Pause)),
		Intensity: intensity,
		Speed: action('Speed', 'layers_spd', [number('Speedid', 'Speed', 100, 1, 100)], (layers, layer, { Speedid }) =>
			layers.setSpeed(layer, Speedid),
		),
		Strobe: action('Strobe', 'layers_str', [number('Strobeid', 'Strobe', 100, 0, 100)], (layers, layer, { Strobeid }) =>
			layers.setStrobe(layer, Strobeid),
		),
		Volume: action('Volume', 'layers_vol', [number('Volumeid', 'Volume', 100, 0, 100)], (layers, layer, { Volumeid }) =>
			layers.setVolume(layer, Volumeid),
		),
		Color: action(
			'Color',
			'layers_col',
			[{ type: 'colorpicker', id: 'colorid', label: 'Color', default: 0xffffff }],
			(layers, layer, { colorid }) => layers.setColour(layer, splitRgb(colorid)),
		),
	}
}
