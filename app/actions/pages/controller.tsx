import { createController } from "remix/router"

import { i18n } from "../../middleware/i18n.ts"
import { routes } from "../../routes.ts"
import { Document } from "../../ui/document.tsx"

export default createController(routes.pages, {
	middleware: [i18n()],
	actions: {
		home(context) {
			const { lang, prefix } = context.i18n
			return context.render(
				<Document lang={lang} prefix={prefix} currentPath="/">
					<h1>Jochen Probst</h1>
					<p>Web application development</p>
				</Document>,
			)
		},
	},
})
