import { get, route } from "remix/routes"

export const routes = route({
	assets: get("/assets/*path"),
	sitemap: get("/sitemap.xml"),
	// Every page takes an optional language prefix: `/blog`, `/en/blog` and
	// `/de/blog` match the same route (app/middleware/i18n.ts handles it).
	// Spell it out per pattern — "/(:lang)" for the root, "/(:lang/)<path>"
	// below it: a shared route("(/:lang)", …) prefix doesn't work, because
	// joining it with a child inserts a slash ("/(/:lang)/blog" needs "//blog").
	pages: {
		home: get("/(:lang)"),
		blog: get("/(:lang/)blog"),
		post: get("/(:lang/)blog/:id"),
		projects: get("/(:lang/)projects"),
		imprint: get("/(:lang/)imprint"),
		privacy: get("/(:lang/)privacy"),
	},
})
