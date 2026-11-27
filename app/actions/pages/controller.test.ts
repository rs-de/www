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
		assert.match(html, new RegExp(`${yearsOfJavaScript}\\+ years`))
		assert.match(html, /19 years/)
		assert.match(html, /1 year\)/)
		assert.match(html, /Theses&nbsp;\(6 months\)|Theses \(6 months\)/)
		assert.match(
			html,
			/href="https:\/\/en\.wikipedia\.org\/wiki\/Mercedes-Benz_Group"/,
		)
	})

	it("renders the German content", async () => {
		const html = await (await get("/de")).text()
		assert.match(html, /<h1>Ich kann Ihnen helfen!<\/h1>/)
		assert.match(html, /<b>TypeScript und React<\/b>/)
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
		assert.equal(html.match(/class="blog-card"/g)?.length, 6)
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

	it("returns 404 for unknown posts", async () => {
		assert.equal((await get("/blog/nope")).status, 404)
		assert.equal((await get("/de/blog/nope")).status, 404)
	})
})

describe("projects", () => {
	it("renders the four projects with the static QR code", async () => {
		const html = await (await get("/projects")).text()
		assert.match(html, /<h1>Projects<\/h1>/)
		for (const anchor of ["2023-3", "2023-2", "2023-1", "2021"]) {
			assert.match(
				html,
				new RegExp(`<a href="#${anchor}" id="${anchor}">#</a>`),
			)
		}
		assert.match(html, /<h2>Shopping-list App \(2023\)<\/h2>/)
		assert.match(
			html,
			/<img src="\/img\/projects\/shopping-list-qr\.svg" alt="QR code linking to the shopping-list app" width="128" height="128" class="project__qr" \/>/,
		)
		assert.match(
			html,
			/<a href="https:\/\/nextjs\.org\/" target="_blank" rel="noopener noreferrer">Next\.js<\/a>/,
		)
		assert.match(html, /<a href="\/blog\/web-app-quality-assurance">blog<\/a>/)
	})

	it("keeps the language prefix on internal links and translates headings", async () => {
		const html = await (await get("/de/projects")).text()
		assert.match(html, /<h1>Projekte<\/h1>/)
		assert.match(html, /<h2>Entwicklung dieser Seite \(2023\)<\/h2>/)
		assert.match(html, /<h2>B2B-Plattform 2022\/23 \(nicht öffentlich\)<\/h2>/)
		assert.match(html, /href="\/de\/blog\/web-app-quality-assurance"/)
		assert.match(
			await (await get("/en/projects")).text(),
			/href="\/en\/blog\/web-app-quality-assurance"/,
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
