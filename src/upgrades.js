const LAYER_IDS = { Stop: 'layers_stop', Pause: 'layers_pause' }

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: servers could be picked from a list, the universe was text, and the Stop and Pause presets used the
	// layer option of Play
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (config) {
			if (config.host_dd) config.host = config.host_dd
			delete config.host_dd
			config.universe = Number(config.universe) || 0
			result.updatedConfig = config
		}
		for (const action of actions) {
			const layerId = LAYER_IDS[action.actionId]
			if (!layerId || !action.options.layers_play) continue
			action.options = { [layerId]: action.options[layerId] ?? action.options.layers_play }
			result.updatedActions.push(action)
		}
		return result
	},
]
