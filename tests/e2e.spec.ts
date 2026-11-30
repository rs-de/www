import { type ConsoleMessage, expect, type Page, test } from "@playwright/test"

// Collects anything a page should never produce: console errors/warnings
// (CSP violations land here), uncaught exceptions, and script requests —
// the site ships no JavaScript.
function watch(page: Page) {
	const problems: string[] = []
	page.on("console", (message: ConsoleMessage) => {
		if (message.type() === "error" || message.type() === "warning") {
			problems.push(`console ${message.type()}: ${message.text()}`)
		}
	})
	page.on("pageerror", (error) => problems.push(`pageerror: ${error}`))
	page.on("request", (request) => {
		if (request.resourceType() === "script") {
			problems.push(`script request: ${request.url()}`)
		}
	})
	return problems
}

test.describe("language", () => {
	test.use({ locale: "de-DE" })

	test("a German browser lands on /de and stays German while browsing", async ({
		page,
	}) => {
		await page.goto("/")
		await expect(page).toHaveURL(/\/de$/)
		await expect(page.locator("html")).toHaveAttribute("lang", "de")
		await page.getByRole("link", { name: "Projekte" }).click()
		await expect(page).toHaveURL(/\/de\/projects$/)
		await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projekte")
	})

	test("an explicit /en stays English for a German browser", async ({
		page,
	}) => {
		await page.goto("/en")
		await expect(page.locator("html")).toHaveAttribute("lang", "en")
		await page.getByRole("link", { name: "Blog", exact: true }).first().click()
		await expect(page).toHaveURL(/\/en\/blog$/)
		await expect(page.locator("html")).toHaveAttribute("lang", "en")
	})

	test("the blog notice leads from the translation to the English original", async ({
		page,
	}) => {
		await page.goto("/de/blog")
		// The newest posts aren't DeepL translations, the oldest one is.
		await page
			.getByRole("link", { name: /Weiterlesen/ })
			.last()
			.click()
		await expect(page).toHaveURL(/\/de\/blog\/[\w-]+$/)
		const id = new URL(page.url()).pathname.split("/").pop()
		await page.getByRole("link", { name: "englische Version" }).click()
		await expect(page).toHaveURL(new RegExp(`/en/blog/${id}$`))
		await expect(page.locator("html")).toHaveAttribute("lang", "en")
	})
})

test("every page linked from nav and footer works, without errors or scripts", async ({
	page,
}) => {
	const problems = watch(page)
	for (const start of ["/en", "/de"]) {
		await page.goto(start)
		const hrefs = await page
			.locator("nav a[href^='/'], footer a[href^='/']")
			.evaluateAll((links) => [
				...new Set(links.map((a) => a.getAttribute("href") ?? "")),
			])
		expect(hrefs.length).toBeGreaterThanOrEqual(5)
		for (const href of hrefs) {
			const response = await page.goto(href)
			expect(response?.status(), href).toBe(200)
			await expect(
				page.getByRole("heading", { level: 1 }).first(),
			).toBeVisible()
		}
	}
	expect(problems).toEqual([])
})

test("the 404 page renders in the site layout", async ({ page }) => {
	const response = await page.goto("/no/such/page")
	expect(response?.status()).toBe(404)
	await expect(page.getByRole("heading", { level: 1 })).toHaveText(
		"404 - Page not found",
	)
	await expect(page.locator("nav.app-nav")).toBeVisible()
})

test("a trailing slash redirects to the canonical URL", async ({ page }) => {
	await page.goto("/de/")
	await expect(page).toHaveURL(/\/de$/)
})

test.describe("mobile menu", () => {
	test.use({ viewport: { width: 390, height: 800 } })

	test("opens, closes with Escape and outside clicks, and is keyboard usable", async ({
		page,
	}) => {
		const problems = watch(page)
		await page.goto("/en")
		const button = page.getByRole("button", { name: "Menu" })
		const menu = page.locator("#app-nav-menu")
		await expect(menu).toBeHidden()

		await button.click()
		await expect(menu).toBeVisible()
		await page.keyboard.press("Escape")
		await expect(menu).toBeHidden()

		await button.click()
		await expect(menu).toBeVisible()
		await page.mouse.click(200, 700)
		await expect(menu).toBeHidden()

		// Keyboard: focus the button, open with Enter, tab into the menu — the
		// focused link must show a visible outline.
		await button.focus()
		await page.keyboard.press("Enter")
		await expect(menu).toBeVisible()
		await page.keyboard.press("Tab")
		const outline = await page.evaluate(() => {
			const active = document.activeElement
			return active ? getComputedStyle(active).outlineStyle : "none"
		})
		expect(outline).not.toBe("none")

		await menu.getByRole("link", { name: "Projects" }).click()
		await expect(page).toHaveURL(/\/en\/projects$/)
		expect(problems).toEqual([])
	})
})

test.describe("project links", () => {
	for (const [device, width, linkVisible] of [
		["phone", 390, false],
		["desktop", 1280, true],
	] as const) {
		test.describe(device, () => {
			test.use({ viewport: { width, height: 800 } })

			test("jump to the box, below the navbar", async ({ page }) => {
				await page.goto("/en/projects")
				const ids = await page
					.locator(".project")
					.evaluateAll((boxes) => boxes.map((box) => box.id))
				expect(ids.length).toBeGreaterThan(0)

				for (const id of ids) {
					await page.goto("/en")
					await page.goto(`/en/projects#${id}`)
					const link = page.locator(`a[href="#${id}"]`)
					await expect(link).toBeVisible({ visible: linkVisible })
					const title = page.locator(`[id="${id}"] h2`)
					await expect(title).toBeInViewport({ ratio: 1 })
					const nav = await page.locator(".app-nav").boundingBox()
					const box = await page.locator(`[id="${id}"]`).boundingBox()
					expect(box?.y).toBeGreaterThanOrEqual(nav?.height ?? 0)
				}
			})
		})
	}
})

test.describe("dark mode", () => {
	test.use({ colorScheme: "dark" })

	test("applies the dark palette", async ({ page }) => {
		await page.goto("/en/blog")
		await expect(page.locator(".app-root")).toHaveCSS(
			"background-color",
			"rgb(13, 21, 32)",
		)
		await expect(page.locator("main h1")).toHaveCSS("color", "rgb(0, 144, 255)")
	})
})
