import type { Handle } from "remix/component"
import { renderToString } from "remix/component/server"

import { createTranslator, type Lang, langForRequest } from "../utils/i18n.ts"
import { Document } from "./document.tsx"

export type ErrorStatus = 404 | 500

function ErrorPage(handle: Handle<{ lang: Lang; status: ErrorStatus }>) {
	return () => {
		const { lang, status } = handle.props
		const t = createTranslator(lang)
		return (
			<div class="prose error-page">
				<h1>
					{status === 404
						? t("404 - Page not found")
						: t("500 - Server-side error occurred")}
				</h1>
			</div>
		)
	}
}

/**
 * The error page for a request as a complete response, in the request's
 * language (URL prefix, else browser language). Rendered with
 * renderToString rather than context.render: a 500 can come from before the
 * render middleware or from rendering itself. (Controller middleware does
 * have context.render at runtime, but Middleware's type hides it:
 * https://github.com/remix-run/remix/issues/12389.)
 */
export async function errorResponse(
	request: Request,
	status: ErrorStatus,
): Promise<Response> {
	const { lang, prefix } = langForRequest(request)
	const html = await renderToString(
		<Document lang={lang} prefix={prefix}>
			<ErrorPage lang={lang} status={status} />
		</Document>,
	)
	return new Response(`<!DOCTYPE html>${html}`, {
		status,
		headers: { "Content-Type": "text/html; charset=utf-8" },
	})
}
