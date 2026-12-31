export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the Ai server',
			width: 8,
			default: '',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'universe',
			label: 'Universe (0 - 63)',
			width: 4,
			default: 0,
			min: 0,
			max: 63,
		},
	]
}
