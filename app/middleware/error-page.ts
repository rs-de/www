import type { Middleware } from "remix/router"

import { errorResponse } from "../ui/error-page.tsx"

/**
 * Turns uncaught errors from actions and rendering into the 500 page. Must
 * run before render(): render() rethrows render failures, and only
 * middleware outside it can catch them. Aborted requests are rethrown —
 * nobody is listening for a response.
 */
export function errorPage(): Middleware {
	return async (context, next) => {
		try {
			return await next()
		} catch (error) {
			if (context.request.signal.aborted) throw error
			console.error("Unhandled error for", context.request.url, error)
			return errorResponse(context.request, 500)
		}
	}
}
