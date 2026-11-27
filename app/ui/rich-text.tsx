import type { RemixNode } from "remix/component"

/**
 * Turns `<tag>…</tag>` markers in a translated string into elements, so a
 * sentence can keep inline emphasis or a link in every language without
 * splitting it into fragments or rendering raw HTML:
 *
 *   rich(translated, { b: (text) => <b>{text}</b> })  // "I focus on <b>…</b>"
 *
 * Only tags given in `tags` are replaced; markers don't nest.
 */
export function rich(
	text: string,
	tags: Record<string, (chunk: string) => RemixNode>,
): RemixNode[] {
	const nodes: RemixNode[] = []
	let last = 0
	for (const match of text.matchAll(/<(\w+)>(.*?)<\/\1>/g)) {
		const render = tags[match[1]]
		if (!render) continue
		nodes.push(text.slice(last, match.index), render(match[2]))
		last = match.index + match[0].length
	}
	nodes.push(text.slice(last))
	return nodes
}
