import { readFileSync } from "node:fs"

import { BLOGPOSTS } from "../../content/blogposts.ts"
import { DEFAULT_LANG, type Lang } from "../utils/i18n.ts"
import { renderMarkdown } from "../utils/markdown.ts"

export interface BlogPost {
	id: string
	created: string
	/** Listing / <title> text. */
	title: string
	description: string
	/** The post's own first heading, shown as its <h1>. */
	heading: string
	/** The text is an unedited DeepL translation. */
	deepl: boolean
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
		deepl: lang !== DEFAULT_LANG && meta.deepl === true,
		html: renderMarkdown(body),
	}
}

export function listPosts(lang: Lang): BlogPost[] {
	return POSTS[lang]
}

export function findPost(lang: Lang, id: string): BlogPost | undefined {
	return POSTS[lang].find((post) => post.id === id)
}
