import { createAssetServer } from "remix/assets"
import { componentHmr } from "remix/component-hmr/assets"

const rootDir = process.cwd()
const nodeEnv = process.env.NODE_ENV ?? "development"
const isDevelopment = nodeEnv === "development"
const isProduction = nodeEnv === "production"
/** `pnpm hmr`: the only mode that loads JavaScript in the browser. */
export const isHmr = Boolean(isDevelopment && process.env.REMIX_NODE_HMR)

export const assets = createAssetServer({
	basePath: "/assets",
	rootDir,

	// Browser-reachable source lives in app/assets/ (as in shopping-list2 and
	// clockout); everything else stays server-only.
	allowFiles: ["app/routes.ts", "app/assets/**"],
	allowPackages: ["remix"],
	denyFiles: ["app/**/*.test.*"],
	sourceMaps: isDevelopment ? "external" : undefined,
	minify: !isDevelopment,
	fingerprint: isProduction,
	watch: isDevelopment,
	// Oldest browsers supported, same as the sibling apps: newer syntax is
	// lowered and CSS is vendor-prefixed for them, so write unprefixed CSS.
	target: { safari: "16", ios: "16", chrome: "109", firefox: "115" },
	hmr: isHmr
		? {
				channel: async () =>
					(await import("remix/node-hmr/runtime")).createBrowserHmrChannel(),
				moduleImporter: "remix/multiple-import-maps-polyfill",
			}
		: undefined,
	scripts: { loaders: isHmr ? [componentHmr()] : undefined },
})

// The site ships no JavaScript: every page is server-rendered HTML and the
// mobile menu is a native popover. Only `pnpm hmr` loads the Remix browser
// runtime, for live reloading.
export const scriptEntry = isHmr
	? await assets.getScriptEntry("app/assets/entry.ts")
	: undefined

export const stylesheetHref = await assets.getHref("app/assets/main.css")
