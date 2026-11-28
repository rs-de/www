import { readFileSync } from "node:fs"

/**
 * Pixel size of a PNG or WebP file, read from its header, so content images
 * can carry width/height (no layout shift while they load). Throws for other
 * formats: add support here rather than shipping an image without a size.
 */
export function imageSize(path: string | URL): {
	width: number
	height: number
} {
	const b = readFileSync(path)
	const ascii = (start: number, end: number) => b.toString("latin1", start, end)
	if (ascii(1, 4) === "PNG") {
		return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
	}
	if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") {
		const chunk = ascii(12, 16)
		if (chunk === "VP8 ") {
			return {
				width: b.readUInt16LE(26) & 0x3fff,
				height: b.readUInt16LE(28) & 0x3fff,
			}
		}
		if (chunk === "VP8L") {
			const bits = b.readUInt32LE(21)
			return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }
		}
		if (chunk === "VP8X") {
			return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 }
		}
	}
	throw new Error(`imageSize: unsupported image format: ${path}`)
}
