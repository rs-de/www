import hljs from "highlight.js/lib/core"
import bash from "highlight.js/lib/languages/bash"
import css from "highlight.js/lib/languages/css"
import typescript from "highlight.js/lib/languages/typescript"
import { Marked } from "marked"

import { type Lang, localePath } from "./i18n.ts"
import { imageSize } from "./image-size.ts"

const PUBLIC_DIR = new URL("../../public/", import.meta.url)

// Only the languages the content uses; a fenced block naming another
// language falls back to a plain block, like a block without a language.
hljs.registerLanguage("bash", bash)
hljs.registerLanguage("css", css)
hljs.registerLanguage("typescript", typescript)

const escapeHtml = (text: string) =>
	text.replace(
		/[&<>"]/g,
		(c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c,
	)

/**
 * Renders the site's own (trusted) markdown to HTML:
 * - fenced code blocks naming a language are highlighted (highlight.js
 *   classes, colored in main.css);
 * - external links open in a new tab;
 * - internal `/…` links get the visitor's language prefix when `prefix` is
 *   given (see localePath);
 * - local images (`/img/…` in public/) get their width and height.
 */
export function renderMarkdown(
	markdown: string,
	options: { prefix?: Lang } = {},
): string {
	const marked = new Marked({
		renderer: {
			code({ text: source, lang }) {
				// A trailing newline would render as an extra empty line.
				const text = source.replace(/\n$/, "")
				if (lang && hljs.getLanguage(lang)) {
					const { value } = hljs.highlight(text, { language: lang })
					return `<pre class="code-highlighted"><code class="hljs language-${lang}">${value}</code></pre>\n`
				}
				return `<pre><code>${escapeHtml(text)}</code></pre>\n`
			},
			image({ href, title, text }) {
				const size = href.startsWith("/")
					? imageSize(new URL(href.slice(1), PUBLIC_DIR))
					: undefined
				const sizeAttrs = size
					? ` width="${size.width}" height="${size.height}"`
					: ""
				const titleAttr = title ? ` title="${escapeHtml(title)}"` : ""
				return `<img src="${escapeHtml(href)}" alt="${escapeHtml(text)}"${titleAttr}${sizeAttrs}>`
			},
			link({ href, title, tokens }) {
				const text = this.parser.parseInline(tokens)
				const titleAttr = title ? ` title="${escapeHtml(title)}"` : ""
				if (/^https?:/.test(href)) {
					return `<a href="${escapeHtml(href)}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`
				}
				const target = href.startsWith("/")
					? localePath(options.prefix, href)
					: href
				return `<a href="${escapeHtml(target)}"${titleAttr}>${text}</a>`
			},
		},
	})
	return marked.parse(markdown, { async: false })
}
