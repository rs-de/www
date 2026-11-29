import { readFileSync } from "node:fs"

import { type Lang, SUPPORTED_LANGUAGES } from "../utils/i18n.ts"
import { renderMarkdown } from "../utils/markdown.ts"

/** Project descriptions in content/<lang>/projects/<name>.md. */
export type ProjectName =
	| "2026-rushsoft-de"
	| "2026-clockout"
	| "2026-shopping-list"
	| "2023-shopping-list-pwa"
	| "2023-rushsoft-de"
	| "2022-shop-relaunch"
	| "2021-containerize-and-update"

const NAMES: ProjectName[] = [
	"2026-rushsoft-de",
	"2026-clockout",
	"2026-shopping-list",
	"2023-shopping-list-pwa",
	"2023-rushsoft-de",
	"2022-shop-relaunch",
	"2021-containerize-and-update",
]

const CONTENT_DIR = new URL("../../content/", import.meta.url)

// Rendered once at startup for every language and URL prefix (none, en, de),
// since internal links in the descriptions keep the visitor's prefix.
const PREFIXES: Array<Lang | undefined> = [undefined, ...SUPPORTED_LANGUAGES]
const RENDERED = new Map<string, string>()
for (const lang of SUPPORTED_LANGUAGES) {
	for (const name of NAMES) {
		const markdown = readFileSync(
			new URL(`${lang}/projects/${name}.md`, CONTENT_DIR),
			"utf8",
		)
		for (const prefix of PREFIXES) {
			RENDERED.set(
				`${lang}/${prefix}/${name}`,
				renderMarkdown(markdown, { prefix }),
			)
		}
	}
}

/** Rendered description HTML. Trusted: the repo's own markdown. */
export function projectDescription(
	lang: Lang,
	prefix: Lang | undefined,
	name: ProjectName,
): string {
	const html = RENDERED.get(`${lang}/${prefix}/${name}`)
	if (html === undefined) throw new Error(`Unknown project ${name}`)
	return html
}
