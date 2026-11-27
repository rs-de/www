import { createController } from "remix/router"

import { assets } from "../assets.ts"
import { routes } from "../routes.ts"
import { sitemap } from "./sitemap.ts"

export default createController(routes, {
	actions: {
		sitemap,
		async assets(context) {
			return (
				(await assets.fetch(context.request)) ??
				new Response("Not Found", { status: 404 })
			)
		},
	},
})
