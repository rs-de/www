import { render } from "remix/middleware/render"
import { staticFiles } from "remix/middleware/static"
import { createRouter, type RouterContext } from "remix/router"

import controller from "./actions/controller.tsx"
import pagesController from "./actions/pages/controller.tsx"
import { assets } from "./assets.ts"
import { errorPage } from "./middleware/error-page.ts"
import { routes } from "./routes.ts"
import { errorResponse } from "./ui/error-page.tsx"

export const router = createRouter({
	// errorPage() must wrap render(): only middleware outside it sees render
	// failures.
	middleware: [
		staticFiles("./public", { index: false }),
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
