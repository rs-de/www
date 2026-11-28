import { csp } from "remix/middleware/csp"
import { render } from "remix/middleware/render"
import { staticFiles } from "remix/middleware/static"
import { createRouter, type RouterContext } from "remix/router"

import controller from "./actions/controller.tsx"
import pagesController from "./actions/pages/controller.tsx"
import { assets, isHmr } from "./assets.ts"
import { errorPage } from "./middleware/error-page.ts"
import { noTrailingSlash, securityHeaders } from "./middleware/security.ts"
import { routes } from "./routes.ts"
import { errorResponse } from "./ui/error-page.tsx"

export const router = createRouter({
	middleware: [
		securityHeaders(),
		noTrailingSlash(),
		// Pages ship no scripts, so script-src only matters for `pnpm hmr`,
		// whose live-reload channel CSP would block — it runs without one.
		...(isHmr
			? []
			: [
					csp({
						policy: ({ nonce }) => ({
							defaultSrc: ["'self'"],
							scriptSrc: ["'self'", `'nonce-${nonce}'`],
							objectSrc: ["'none'"],
							baseUri: ["'self'"],
							formAction: ["'self'"],
							frameAncestors: ["'none'"],
						}),
					}),
				]),
		// public/ files aren't fingerprinted: cache a week, then revalidate by
		// ETag. Fingerprinted /assets/* are immutable (asset server).
		staticFiles("./public", {
			index: false,
			cacheControl: "public, max-age=604800",
		}),
		// errorPage() must wrap render(): only middleware outside it sees
		// render failures.
		errorPage(),
		render({ assets }),
	],
	defaultHandler: (context) => errorResponse(context.request, 404),
})

export type AppContext = RouterContext<typeof router>

declare module "remix" {
	interface RouterTypes {
		context: AppContext
	}
}

router.map(routes, controller)
router.map(routes.pages, pagesController)
