import type { Middleware } from "remix/router"

const IS_PRODUCTION = process.env.NODE_ENV === "production"

/**
 * Security headers on every response (pages, assets, static files, errors).
 * The Content-Security-Policy comes from csp() in router.ts, which owns the
 * per-request nonce. X-XSS-Protection is deliberately absent: deprecated,
 * and harmful in the old browsers that still honour it.
 */
export function securityHeaders(): Middleware {
	return async (_context, next) => {
		const response = await next()
		const headers = new Headers(response.headers)
		headers.set("X-Content-Type-Options", "nosniff")
		headers.set("X-Frame-Options", "DENY")
		headers.set("Referrer-Policy", "strict-origin-when-cross-origin")
		headers.set(
			"Permissions-Policy",
			"camera=(), microphone=(), geolocation=()",
		)
		// HTML carries a per-request CSP nonce: browsers may keep it but must
		// revalidate, and shared caches must never serve one visitor's page
		// (and nonce) to another.
		const isHtml = (headers.get("Content-Type") ?? "").startsWith("text/html")
		if (isHtml && !headers.has("Cache-Control")) {
			headers.set("Cache-Control", "private, no-cache")
		}
		// Production only: the domain is HTTPS-only (and possibly on the
		// browsers' HSTS preload list, as the old site requested `preload`).
		if (IS_PRODUCTION) {
			headers.set(
				"Strict-Transport-Security",
				"max-age=63072000; includeSubDomains; preload",
			)
		}
		return new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers,
		})
	}
}

/**
 * One URL per page: `/de/` → 301 `/de`, keeping the query string. Leading
 * slashes are collapsed too, so `//evil.com/` can't become a protocol-
 * relative redirect to another site.
 */
export function noTrailingSlash(): Middleware {
	return (context, next) => {
		const { pathname, search } = context.url
		if (pathname.length > 1 && pathname.endsWith("/")) {
			const target = `/${pathname.replace(/^\/+|\/+$/g, "")}`
			return new Response(null, {
				status: 301,
				headers: { Location: target + search },
			})
		}
		return next()
	}
}
