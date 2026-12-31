// Channels are counted from 0, so channel 1 of the Ai manual is 0 here
const CHANNELS_PER_LAYER = 100
const UNIVERSE_SIZE = 512

const Channel = {
	Folder: 0,
	File: 1,
	PlayMode: 6,
	Speed: 7,
	Intensity: 22,
	Red: 23,
	Green: 24,
	Blue: 25,
	Strobe: 26,
	Volume: 88,
}

export const PlayMode = { Loop: 2, Once: 4, Stop: 6, Pause: 7, Bounce: 8 }
export const LAYERS = [1, 2, 3, 4]

/** What a layer needs to show its picture unchanged: full intensity and white, everything else centred */
const DEFAULTS = {
	4: 255,
	5: 255,
	7: 128,
	8: 128,
	10: 128,
	12: 128,
	14: 128,
	16: 128,
	18: 128,
	22: 255,
	23: 255,
	24: 255,
	25: 255,
	81: 127,
	82: 127,
}

export class Layers {
	data = Buffer.alloc(UNIVERSE_SIZE)

	constructor() {
		for (const layer of LAYERS)
			for (const [channel, value] of Object.entries(DEFAULTS)) this.#set(layer, Number(channel), value)
	}

	setFile(layer, folder, file) {
		this.#set(layer, Channel.Folder, folder)
		this.#set(layer, Channel.File, file)
	}

	setPlayMode(layer, mode) {
		this.#set(layer, Channel.PlayMode, mode)
	}

	/** @param {number} percent; the upper half of the channel plays backwards */
	setSpeed(layer, percent) {
		this.#set(layer, Channel.Speed, percent * 1.27)
	}

	setIntensity(layer, percent) {
		this.#set(layer, Channel.Intensity, percent * 2.55)
	}

	setStrobe(layer, percent) {
		this.#set(layer, Channel.Strobe, percent * 2.55)
	}

	setVolume(layer, percent) {
		this.#set(layer, Channel.Volume, percent * 2.55)
	}

	setColour(layer, { r, g, b }) {
		this.#set(layer, Channel.Red, r)
		this.#set(layer, Channel.Green, g)
		this.#set(layer, Channel.Blue, b)
	}

	#set(layer, channel, value) {
		this.data[(layer - 1) * CHANNELS_PER_LAYER + channel] = Math.round(value)
	}
}
