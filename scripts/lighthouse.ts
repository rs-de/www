import { spawn } from "node:child_process"
import { chromium } from "@playwright/test"
import lighthouse from "lighthouse"

// Dedicated ports, never shared with `pnpm dev` (44300–44302) or e2e
// (44303): with no URL argument, the audit always starts its own production
// server rather than auditing whatever happens to be listening. With one
// (e.g. https://www.rushsoft.de), it audits that site instead.
const SERVER_PORT = 44_304
const DEBUG_PORT = 44_305
const BASE_URL = process.argv[2] ?? `http://localhost:${SERVER_PORT}`

// One representative URL per page type; the AI post is the longest and has
// highlighted code and images.
const PAGES: Array<{ name: string; path: string }> = [
	{ name: "Home", path: "/en" },
	{ name: "Blog", path: "/en/blog" },
	{
		name: "Blog post",
		path: "/en/blog/artificial-intelligence-developer-support",
	},
	{ name: "Projects", path: "/en/projects" },
]

const CATEGORIES = [
	"performance",
	"accessibility",
	"best-practices",
	"seo",
] as const

// The site scores 100 everywhere (static HTML, no JavaScript). Gate the
// deterministic categories at 100 so any regression fails; performance at 95
// because its score varies with machine load (CI runners).
const THRESHOLDS: Record<string, number> = {
	performance: 95,
	accessibility: 100,
	"best-practices": 100,
	seo: 100,
}

async function isServerUp(): Promise<boolean> {
	try {
		await fetch(BASE_URL, { signal: AbortSignal.timeout(1000) })
		return true
	} catch {
		return false
	}
}

async function waitForServer(ms = 10_000): Promise<void> {
	const deadline = Date.now() + ms
	while (Date.now() < deadline) {
		if (await isServerUp()) return
		await new Promise((r) => setTimeout(r, 300))
	}
	throw new Error(`Server not ready at ${BASE_URL} after ${ms}ms`)
}

let serverProcess: ReturnType<typeof spawn> | null = null

if (!process.argv[2]) {
	if (await isServerUp()) {
		throw new Error(`Port ${SERVER_PORT} is already in use`)
	}
	serverProcess = spawn("node", ["--import", "remix/node-tsx", "server.ts"], {
		stdio: "ignore",
		env: {
			...process.env,
			NODE_ENV: "production",
			PORT: String(SERVER_PORT),
		},
	})
}

let anyFailed = false
let browser: Awaited<ReturnType<typeof chromium.launch>> | undefined

try {
	if (serverProcess) await waitForServer()
	browser = await chromium.launch({
		args: [`--remote-debugging-port=${DEBUG_PORT}`, "--headless=new"],
	})
	for (const page of PAGES) {
		const url = `${BASE_URL}${page.path}`
		const result = await lighthouse(url, {
			port: DEBUG_PORT,
			output: "json",
			logLevel: "error",
			onlyCategories: [...CATEGORIES],
		})

		if (!result) {
			console.error(`Lighthouse returned no result for ${url}`)
			anyFailed = true
			continue
		}

		const { categories, audits } = result.lhr

		console.log(`\nLighthouse — ${page.name} (${page.path})\n`)

		const failures: string[] = []
		for (const cat of Object.values(categories)) {
			const score = Math.round((cat.score ?? 0) * 100)
			const threshold = THRESHOLDS[cat.id] ?? 0
			const pass = score >= threshold
			const icon = pass ? "✓" : "✗"
			console.log(
				`  ${icon}  ${cat.title.padEnd(20)} ${score}  (min ${threshold})`,
			)
			if (!pass) failures.push(`${cat.title}: ${score} < ${threshold}`)
		}

		const failed = Object.values(audits)
			.filter((a) => a.score !== null && a.score < 1)
			.sort((a, b) => (a.score ?? 0) - (b.score ?? 0))

		if (failed.length) {
			console.log("\nIssues:\n")
			for (const a of failed) {
				const score = String(Math.round((a.score ?? 0) * 100)).padStart(3)
				console.log(`  [${score}]  ${a.title}`)
				if (a.displayValue) console.log(`         ${a.displayValue}`)
			}
		}

		if (failures.length) {
			console.log(
				`\nFailed thresholds for ${page.name}:\n${failures.map((f) => `  • ${f}`).join("\n")}\n`,
			)
			anyFailed = true
		}
	}
} finally {
	await browser?.close()
	serverProcess?.kill()
}

if (anyFailed) process.exit(1)

console.log()
