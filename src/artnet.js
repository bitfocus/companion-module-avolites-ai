import { InstanceStatus, UDPHelper } from '@companion-module/base'

const ARTNET_PORT = 6454
const OP_DMX = 0x5000
const PROTOCOL_VERSION = 14
const HEADER_LENGTH = 18
const RESEND_INTERVAL = 1000

/** Sends a DMX universe over Art-Net, and repeats it so the receiver keeps using it */
export class ArtNetSender {
	#udp
	#events
	#data
	#universe
	#timer

	/**
	 * @param {{ host: string, universe: number, data: Buffer }} options data is read again for every packet
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, universe, data }, events) {
		this.#events = events
		this.#data = data
		this.#universe = universe
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the Ai server')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#udp = new UDPHelper(host, ARTNET_PORT)
		this.#udp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#udp.on('error', (err) => events.onLog('debug', `Network error: ${err.message}`))
		this.#timer = setInterval(() => this.send(), RESEND_INTERVAL)
	}

	destroy() {
		clearInterval(this.#timer)
		this.#udp?.destroy()
	}

	send() {
		this.#udp
			?.sendAsync(dmxPacket(this.#universe, this.#data))
			.catch((err) => this.#events.onLog('debug', `Sending failed: ${err.message}`))
	}
}

export function dmxPacket(universe, data) {
	const header = Buffer.alloc(HEADER_LENGTH)
	header.write('Art-Net\0', 'latin1')
	header.writeUInt16LE(OP_DMX, 8)
	header.writeUInt16BE(PROTOCOL_VERSION, 10)
	// Bytes 12 and 13 are the sequence and the physical port, which are not used
	header.writeUInt16LE(universe, 14)
	header.writeUInt16BE(data.length, 16)
	return Buffer.concat([header, data])
}
