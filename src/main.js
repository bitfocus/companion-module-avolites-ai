import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { ArtNetSender } from './artnet.js'
import { getConfigFields } from './config.js'
import { Layers } from './layers.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class AiInstance extends InstanceBase {
	/** @type {ArtNetSender | undefined} */
	device
	/** Kept when the settings change, so running layers are not reset */
	layers = new Layers()

	async init(config) {
		this.setActionDefinitions(getActions(this))
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new ArtNetSender(
			{ host: config.host, universe: config.universe || 0, data: this.layers.data },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
