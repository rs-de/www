import { defineConfig } from "@playwright/test"

// Own port, never shared with `pnpm dev` (44300–44302) or Lighthouse
// (44304/44305): a reused or foreign server would make the suite test the
// wrong app.
const PORT = 44303
const URL = `http://localhost:${PORT}`

export default defineConfig({
	testDir: "./tests",
	use: {
		baseURL: URL,
	},
	webServer: {
		command: "node --import remix/node-tsx server.ts",
		url: `${URL}/en`,
		env: { PORT: String(PORT), NODE_ENV: "production" },
		reuseExistingServer: false,
		timeout: 30_000,
	},
})
