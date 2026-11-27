import { readFileSync } from "node:fs"

import hljs from "highlight.js/lib/core"
import bash from "highlight.js/lib/languages/bash"
import css from "highlight.js/lib/languages/css"
import typescript from "highlight.js/lib/languages/typescript"
import { Marked } from "marked"

import { BLOGPOSTS } from "../../content/blogposts.ts"
import type { Lang } from "../utils/i18n.ts"

// Only the languages the posts use; a fenced block naming another language
// falls back to a plain block, like a block without a language.
hljs.registerLanguage("bash", bash)
hljs.registerLanguage("css", css)
hljs.registerLanguage("typescript", typescript)

const escapeHtml = (text: string) =>
	text.replace(
		/[&<>"]/g,
		(c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c,
	)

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
	},
})

export interface BlogPost {
	id: string
	created: string
	/** Listing / <title> text. */
	title: string
	description: string
	/** The post's own first heading, shown as its <h1>. */
	heading: string
	/** Rendered body after the heading. Trusted: the repo's own markdown. */
	html: string
}

const CONTENT_DIR = new URL("../../content/", import.meta.url)

/** Rendered once at startup: the posts only change with a deploy. */
const POSTS: Record<Lang, BlogPost[]> = {
	en: BLOGPOSTS.map((meta) => render(meta, "en")),
	de: BLOGPOSTS.map((meta) => render(meta, "de")),
}

function render(meta: (typeof BLOGPOSTS)[number], lang: Lang): BlogPost {
	const markdown = readFileSync(
		new URL(`${lang}/blogposts/${meta.id}.md`, CONTENT_DIR),
		"utf8",
	)
	const [, heading, body] = markdown.match(/^#+ (.*)\n([\s\S]*)$/) ?? []
	if (heading === undefined) {
		throw new Error(`${lang}/blogposts/${meta.id}.md must start with a heading`)
	}
	return {
		id: meta.id,
		created: meta.created,
		title: meta.title[lang],
		description: meta.description[lang],
		heading,
		html: marked.parse(body, { async: false }),
	}
}

export function listPosts(lang: Lang): BlogPost[] {
	return POSTS[lang]
}

export function findPost(lang: Lang, id: string): BlogPost | undefined {
	return POSTS[lang].find((post) => post.id === id)
}
