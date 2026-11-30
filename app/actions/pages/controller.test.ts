import * as assert from "remix/assert"
import { describe, it } from "remix/test"

import { stylesheetHref } from "../../assets.ts"
import { errorPage } from "../../middleware/error-page.ts"
import { router } from "../../router.ts"

function get(path: string, acceptLanguage?: string) {
	return router.fetch(
		new Request(new URL(path, "http://localhost"), {
			headers: acceptLanguage ? { "Accept-Language": acceptLanguage } : {},
		}),
	)
}

describe("language routing", () => {
	it("serves English at / when the browser sends no language", async () => {
		const response = await get("/")
		assert.equal(response.status, 200)
		const html = await response.text()
		assert.match(html, /<html lang="en"/)
		assert.match(html, /href="\/projects"/)
		assert.match(response.headers.get("Vary") ?? "", /Accept-Language/)
	})

	it("serves English at / for unsupported browser languages", async () => {
		const response = await get("/", "fr-FR,fr;q=0.9")
		assert.equal(response.status, 200)
		assert.match(await response.text(), /<html lang="en"/)
	})

	it("redirects German browsers from / to /de, keeping the query", async () => {
		const response = await get("/?ref=x", "de-DE,de;q=0.9,en;q=0.8")
		assert.equal(response.status, 307)
		assert.equal(response.headers.get("Location"), "/de?ref=x")
		assert.match(response.headers.get("Vary") ?? "", /Accept-Language/)
	})

	it("prefers English when the browser ranks it above German", async () => {
		const response = await get("/", "en-US,en;q=0.9,de;q=0.8")
		assert.equal(response.status, 200)
	})

	it("serves /de in German with /de links", async () => {
		const response = await get("/de", "en")
		assert.equal(response.status, 200)
		const html = await response.text()
		assert.match(html, /<html lang="de"/)
		assert.match(html, /href="\/de\/projects"[^>]*>Projekte</)
		assert.match(html, /href="\/de\/imprint"[^>]*>Impressum</)
	})

	it("serves /en in English to German browsers and keeps the /en prefix", async () => {
		const response = await get("/en", "de")
		assert.equal(response.status, 200)
		const html = await response.text()
		assert.match(html, /<html lang="en"/)
		assert.match(html, /href="\/en\/projects"[^>]*>Projects</)
	})

	it("returns 404 for unknown language prefixes", async () => {
		const response = await get("/fr")
		assert.equal(response.status, 404)
	})

	it("never redirects assets", async () => {
		const response = await get(stylesheetHref, "de")
		assert.equal(response.status, 200)
		assert.match(response.headers.get("Content-Type") ?? "", /text\/css/)
	})
})

describe("home page", () => {
	const yearsOfJavaScript = new Date().getFullYear() - 2001

	it("renders the English content with years computed per request", async () => {
		const html = await (await get("/en")).text()
		assert.match(html, /<h1>I can help you!<\/h1>/)
		assert.match(html, /<b>TypeScript and React<\/b>/)
		assert.match(html, /I like working with <b>AI agents<\/b>/)
		assert.match(html, new RegExp(`${yearsOfJavaScript}\\+ years`))
		assert.match(html, /19 years/)
		assert.match(html, /1 year\)/)
		assert.match(html, /Thesis(&nbsp;|\s)\(6 months\)/)
		assert.match(
			html,
			/href="https:\/\/en\.wikipedia\.org\/wiki\/Mercedes-Benz_Group"/,
		)
	})

	it("renders the German content", async () => {
		const html = await (await get("/de")).text()
		assert.match(html, /<h1>Ich kann Ihnen helfen!<\/h1>/)
		assert.match(html, /<b>TypeScript und React<\/b>/)
		assert.match(html, /Ich arbeite gern mit <b>KI-Agenten<\/b>/)
		assert.match(html, /Versionsverwaltung/)
		assert.match(html, new RegExp(`${yearsOfJavaScript}\\+ Jahre`))
		assert.match(html, /seit 2001/)
		assert.match(html, /1 Jahr\)/)
		assert.match(html, /Diplomarbeit(&nbsp;| )\(6 Monate\)/)
		assert.match(
			html,
			/<a href="mailto:contact@rushsoft\.de"><b>Kontaktieren<\/b><\/a> Sie mich!/,
		)
		assert.match(
			html,
			/href="https:\/\/de\.wikipedia\.org\/wiki\/Mercedes-Benz_Group"/,
		)
	})
})

describe("blog", () => {
	it("lists every post with date and link, in English", async () => {
		const html = await (await get("/blog")).text()
		assert.match(html, /<h1>Blogposts<\/h1>/)
		assert.equal(html.match(/class="blog-card"/g)?.length, 7)
		assert.match(html, /Darkmode and it's toggle button/)
		assert.match(html, /<time datetime="2023-08-17">Aug 17, 2023<\/time>/)
		assert.match(html, /href="\/blog\/2023-04-why-no-dark-light-theme-switch"/)
	})

	it("lists German titles, dates and /de links under /de", async () => {
		const html = await (await get("/de/blog")).text()
		assert.match(html, /KI-Unterstützung für Entwickler/)
		assert.match(html, /<time datetime="2023-08-17">17\. Aug\. 2023<\/time>/)
		assert.match(
			html,
			/href="\/de\/blog\/thank-you-open-source"[^>]*>Weiterlesen/,
		)
	})

	it("redirects German browsers from an unprefixed post to /de", async () => {
		const response = await get("/blog/thank-you-open-source", "de")
		assert.equal(response.status, 307)
		assert.equal(
			response.headers.get("Location"),
			"/de/blog/thank-you-open-source",
		)
	})

	it("renders a post with its heading as h1 and highlighted code", async () => {
		const html = await (
			await get("/en/blog/artificial-intelligence-developer-support")
		).text()
		assert.match(
			html,
			/<title>Artificial intelligence developer support<\/title>/,
		)
		assert.match(
			html,
			/<h1>Artificial Intelligence developer support: An example in 2023<\/h1>/,
		)
		assert.doesNotMatch(html, /<h1>Blogpost<\/h1>/)
		assert.match(
			html,
			/<pre class="code-highlighted"><code class="hljs language-typescript">/,
		)
		assert.match(html, /<pre><code>import fs from &quot;fs&quot;;/)
		assert.doesNotMatch(html, /DeepL übersetzt/)
	})

	it("shows German posts with the translation notice linking to /en", async () => {
		const html = await (await get("/de/blog/thank-you-open-source")).text()
		assert.match(html, /<h1>Danke, Open Source!<\/h1>/)
		assert.match(
			html,
			/von DeepL übersetzt[\s\S]*<a href="\/en\/blog\/thank-you-open-source"><b>englische Version<\/b><\/a>/,
		)
	})

	it("shows no translation notice on posts DeepL didn't translate", async () => {
		const german = await (await get("/de/blog/remix-3-with-ai-agents")).text()
		assert.match(german, /<h1>Drei Apps, ein Framework/)
		assert.doesNotMatch(german, /von DeepL übersetzt/)
		const english = await (await get("/en/blog/thank-you-open-source")).text()
		assert.doesNotMatch(english, /DeepL/)
	})

	it("returns 404 for unknown posts", async () => {
		assert.equal((await get("/blog/nope")).status, 404)
		assert.equal((await get("/de/blog/nope")).status, 404)
	})
})

describe("projects", () => {
	it("renders all projects", async () => {
		const html = await (await get("/projects")).text()
		assert.match(html, /<h1>Projects<\/h1>/)
		for (const anchor of [
			"2026-3",
			"2026-2",
			"2026-1",
			"2023-3",
			"2023-2",
			"2023-1",
			"2021",
		]) {
			assert.match(
				html,
				new RegExp(
					`<a href="#${anchor}" class="project-anchor">#</a><section id="${anchor}"`,
				),
			)
		}
		assert.match(html, /<h2>Shopping-list App \(2023\)<\/h2>/)
		// The legacy app is archived: nothing may link to it.
		assert.doesNotMatch(html, /shopping-list-eta\.vercel\.app/)
		assert.match(
			html,
			/<a href="https:\/\/nextjs\.org\/" target="_blank" rel="noopener noreferrer">Next\.js<\/a>/,
		)
		assert.match(html, /<a href="\/blog\/web-app-quality-assurance">blog<\/a>/)
	})

	it("keeps the language prefix on internal links and translates headings", async () => {
		const html = await (await get("/de/projects")).text()
		assert.match(html, /<h1>Projekte<\/h1>/)
		assert.match(html, /<h2>Erste Version dieser Seite \(2023\)<\/h2>/)
		assert.match(html, /<h2>B2B-Plattform 2022\/23 \(nicht öffentlich\)<\/h2>/)
		assert.match(html, /href="\/de\/blog\/web-app-quality-assurance"/)
		assert.match(
			await (await get("/en/projects")).text(),
			/href="\/en\/blog\/web-app-quality-assurance"/,
		)
	})

	it("links the live apps and shows lazy QR codes for them", async () => {
		const html = await (await get("/en/projects")).text()
		for (const app of ["shopping-list", "clockout"]) {
			assert.match(html, new RegExp(`href="https://rs-de-${app}\\.fly\\.dev"`))
			assert.match(
				html,
				new RegExp(
					`<img src="/img/projects/${app}-qr\\.svg"[^>]*loading="lazy"`,
				),
			)
		}
	})

	it("links the archived source of the old shopping-list app", async () => {
		const html = await (await get("/en/projects")).text()
		assert.match(
			html,
			/<a href="https:\/\/github\.com\/rs-de\/shopping-list\/tree\/remix-v1-final" target="_blank" rel="noopener noreferrer">browse on GitHub<\/a>/,
		)
		assert.match(
			html,
			/href="https:\/\/github\.com\/rs-de\/shopping-list\/archive\/refs\/tags\/remix-v1-final\.zip"/,
		)
	})

	it("links the archived Next.js source of the old site", async () => {
		const html = await (await get("/de/projects")).text()
		assert.match(
			html,
			/<a href="https:\/\/github\.com\/rs-de\/www\/tree\/nextjs-final" target="_blank" rel="noopener noreferrer">auf GitHub ansehen<\/a>/,
		)
		assert.match(
			html,
			/href="https:\/\/github\.com\/rs-de\/www\/archive\/refs\/tags\/nextjs-final\.zip"/,
		)
	})

	it("marks the projects menu entry as the current page", async () => {
		const html = await (await get("/projects")).text()
		assert.match(html, /href="\/projects" aria-current="page"/)
	})
})

describe("legal pages", () => {
	it("serves the imprint without the obsolete EU ODR platform notice", async () => {
		const html = await (await get("/imprint")).text()
		assert.match(html, /<h1>Impressum<\/h1>/)
		assert.match(html, /DE361183565/)
		assert.match(
			html,
			/Verbraucherschlichtungsstelle weder verpflichtet noch bereit/,
		)
		assert.doesNotMatch(html, /ec\.europa\.eu\/odr|Online-Streitbeilegung/)
	})

	it("names the processors and the apps in the privacy policy", async () => {
		const html = await (await get("/privacy")).text()
		assert.match(html, /<h1>Datenschutzerklärung<\/h1>/)
		for (const name of ["Fly.io, Inc.", "STRATO GmbH", "EPI Company SE"]) {
			assert.ok(html.includes(name), name)
		}
		assert.match(html, /„ClockOut“/)
		assert.match(html, /„Einkaufsliste“/)
		// No boilerplate about things that don't exist here.
		assert.doesNotMatch(html, /Kontaktformular|Spende|Direktwerbung/)
	})

	it("marks the German legal text on English pages, not on German ones", async () => {
		assert.match(
			await (await get("/en/privacy")).text(),
			/<div lang="de" class="prose legal">/,
		)
		assert.match(
			await (await get("/de/privacy")).text(),
			/<div class="prose legal">/,
		)
	})

	it("links imprint and privacy in the footer with the visitor's prefix", async () => {
		const html = await (await get("/de")).text()
		assert.match(html, /href="\/de\/imprint"/)
		assert.match(html, /href="\/de\/privacy"/)
	})
})

describe("error pages", () => {
	it("renders a 404 page for unmatched URLs, in the browser's language", async () => {
		const response = await get("/no/such/page", "de")
		assert.equal(response.status, 404)
		const html = await response.text()
		assert.match(html, /<html lang="de"/)
		assert.match(html, /<h1>404 - Seite nicht gefunden<\/h1>/)
		assert.match(html, /class="app-nav"/)
	})

	it("uses the URL's language for unknown posts and prefixes", async () => {
		const post = await get("/de/blog/nope", "en")
		assert.equal(post.status, 404)
		assert.match(await post.text(), /404 - Seite nicht gefunden/)
		const prefix = await get("/fr")
		assert.equal(prefix.status, 404)
		assert.match(await prefix.text(), /<h1>404 - Page not found<\/h1>/)
	})

	it("turns uncaught errors into the 500 page", async () => {
		const middleware = errorPage()
		const request = new Request("http://localhost/de/projects")
		const originalError = console.error
		console.error = () => {}
		try {
			const response = await middleware({ request } as never, () => {
				throw new Error("boom")
			})
			assert.equal(response?.status, 500)
			const html = await response?.text()
			assert.match(
				html ?? "",
				/<h1>500 - Ein Serverfehler ist aufgetreten<\/h1>/,
			)
			assert.doesNotMatch(html ?? "", /boom/)
		} finally {
			console.error = originalError
		}
	})
})

describe("security", () => {
	it("ships pages without any JavaScript", async () => {
		const html = await (await get("/en")).text()
		assert.doesNotMatch(html, /<script/)
		assert.doesNotMatch(html, /modulepreload/)
	})

	it("sends a strict CSP and the security headers on pages", async () => {
		const response = await get("/en")
		const csp = response.headers.get("Content-Security-Policy") ?? ""
		assert.match(csp, /default-src 'self'/)
		assert.match(csp, /script-src 'self' 'nonce-[^']+'/)
		assert.match(csp, /frame-ancestors 'none'/)
		assert.match(csp, /object-src 'none'/)
		assert.doesNotMatch(csp, /unsafe-inline/)
		assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff")
		assert.equal(response.headers.get("X-Frame-Options"), "DENY")
		assert.equal(
			response.headers.get("Referrer-Policy"),
			"strict-origin-when-cross-origin",
		)
		assert.match(
			response.headers.get("Permissions-Policy") ?? "",
			/camera=\(\)/,
		)
		assert.equal(response.headers.get("X-XSS-Protection"), null)
	})

	it("adds the security headers to static files and error pages too", async () => {
		const favicon = await get("/favicon.ico")
		assert.equal(favicon.status, 200)
		assert.equal(favicon.headers.get("X-Content-Type-Options"), "nosniff")
		const notFound = await get("/no/such/page")
		assert.equal(notFound.headers.get("X-Frame-Options"), "DENY")
		assert.match(
			notFound.headers.get("Content-Security-Policy") ?? "",
			/default-src/,
		)
	})

	it("redirects trailing slashes permanently, never to another host", async () => {
		const de = await get("/de/")
		assert.equal(de.status, 301)
		assert.equal(de.headers.get("Location"), "/de")
		assert.equal((await get("/blog/?x=1")).headers.get("Location"), "/blog?x=1")
		// The path //evil.com/ (get("//evil.com/") would parse as a host) must
		// not turn into a protocol-relative Location: //evil.com.
		const evil = await get("http://localhost//evil.com/")
		assert.equal(evil.headers.get("Location"), "/evil.com")
	})
})

describe("seo", () => {
	it("gives each page its title, description, canonical and hreflang links", async () => {
		const html = await (await get("/de/blog/thank-you-open-source")).text()
		assert.match(
			html,
			/<title>Danke, Open Source! Und wie unterstützen wir es\?<\/title>/,
		)
		assert.match(
			html,
			/<meta name="description" content="Wie man Open-Source-Projekte unterstützt"/,
		)
		assert.match(
			html,
			/<link rel="canonical" href="https:\/\/www\.rushsoft\.de\/de\/blog\/thank-you-open-source"/,
		)
		assert.match(
			html,
			/hreflang="en" href="https:\/\/www\.rushsoft\.de\/en\/blog\/thank-you-open-source"/,
		)
		assert.match(
			html,
			/hreflang="de" href="https:\/\/www\.rushsoft\.de\/de\/blog\/thank-you-open-source"/,
		)
		assert.match(
			html,
			/hreflang="x-default" href="https:\/\/www\.rushsoft\.de\/blog\/thank-you-open-source"/,
		)
	})

	it("uses the /en canonical for unprefixed English pages", async () => {
		const html = await (await get("/")).text()
		assert.match(
			html,
			/<link rel="canonical" href="https:\/\/www\.rushsoft\.de\/en"/,
		)
		assert.match(
			html,
			/<meta name="description" content="Jochen Probst, senior software engineer/,
		)
	})

	it("keeps error pages out of the index", async () => {
		const html = await (await get("/no/such/page")).text()
		assert.match(html, /<meta name="robots" content="noindex"/)
		assert.doesNotMatch(html, /rel="canonical"/)
	})

	it("serves a generated sitemap with every page in both languages", async () => {
		const response = await get("/sitemap.xml")
		assert.equal(response.status, 200)
		assert.match(response.headers.get("Content-Type") ?? "", /application\/xml/)
		const xml = await response.text()
		assert.equal(xml.match(/<url>/g)?.length, (5 + 7) * 2)
		assert.match(
			xml,
			/<loc>https:\/\/www\.rushsoft\.de\/de\/blog\/thank-you-open-source<\/loc>\n\s*<lastmod>2020-06-20<\/lastmod>/,
		)
		assert.match(xml, /<loc>https:\/\/www\.rushsoft\.de\/en<\/loc>/)
		assert.match(
			xml,
			/hreflang="de" href="https:\/\/www\.rushsoft\.de\/de\/imprint"/,
		)
	})

	it("points crawlers to the sitemap", async () => {
		assert.match(
			await (await get("/robots.txt")).text(),
			/Sitemap: https:\/\/www\.rushsoft\.de\/sitemap\.xml/,
		)
	})
})

describe("caching", () => {
	it("keeps nonce-bearing HTML out of shared caches", async () => {
		assert.equal(
			(await get("/en")).headers.get("Cache-Control"),
			"private, no-cache",
		)
		assert.equal(
			(await get("/no/such/page")).headers.get("Cache-Control"),
			"private, no-cache",
		)
	})

	// Fingerprinted /assets/* get "immutable" from the asset server, but
	// only in production (tests run unfingerprinted), so that part is
	// covered by the production checks, not here.
	it("caches public files for a week", async () => {
		assert.equal(
			(await get("/img/projects/padlock.png")).headers.get("Cache-Control"),
			"public, max-age=604800",
		)
	})
})
