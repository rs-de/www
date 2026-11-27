import * as assert from "remix/assert"
import { describe, it } from "remix/test"

import { stylesheetHref } from "../../assets.ts"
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
