import { BLOGPOSTS } from "../../content/blogposts.ts"
import { localePath, SUPPORTED_LANGUAGES } from "../utils/i18n.ts"
import { SITE_ORIGIN } from "../utils/site.ts"

const PAGES: Array<{ path: string; lastmod?: string }> = [
	{ path: "/" },
	{ path: "/projects" },
	{ path: "/blog" },
	...BLOGPOSTS.map((post) => ({
		path: `/blog/${post.id}`,
		lastmod: post.created,
	})),
	{ path: "/imprint" },
	{ path: "/privacy" },
]

/**
 * sitemap.xml with every page in every language (the canonical /en and /de
 * URLs), each listing its language alternates.
 */
export function sitemap(): Response {
	const urls = PAGES.flatMap(({ path, lastmod }) =>
		SUPPORTED_LANGUAGES.map((lang) => {
			const alternates = SUPPORTED_LANGUAGES.map(
				(alternate) =>
					`    <xhtml:link rel="alternate" hreflang="${alternate}" href="${SITE_ORIGIN}${localePath(alternate, path)}"/>`,
			).join("\n")
			return [
				"  <url>",
				`    <loc>${SITE_ORIGIN}${localePath(lang, path)}</loc>`,
				...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
				alternates,
				"  </url>",
			].join("\n")
		}),
	)
	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...urls,
		"</urlset>",
		"",
	].join("\n")
	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	})
}
