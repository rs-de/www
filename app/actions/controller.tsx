import { createController } from "remix/router"

import { assets } from "../assets.ts"
import { routes } from "../routes.ts"
import { Document } from "./document.tsx"

export default createController(routes, {
	actions: {
		async assets(context) {
			return (
				(await assets.fetch(context.request)) ??
				new Response("Not Found", { status: 404 })
			)
		},
		home(context) {
			return context.render(
				<Document>
					<main>
						<h1>Jochen Probst</h1>
						<p>Web application development</p>
					</main>
				</Document>,
			)
		},
	},
})
