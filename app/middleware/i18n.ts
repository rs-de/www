import { createContextKey, type Middleware } from "remix/router"

import { errorResponse } from "../ui/error-page.tsx"
import {
	createTranslator,
	DEFAULT_LANG,
	isLang,
	type Lang,
	localePath,
	resolveLang,
	type Translator,
} from "../utils/i18n.ts"

export type I18n = {
	lang: Lang
	/** The URL's language prefix as given (`/de/…` → "de"), or undefined. */
	prefix: Lang | undefined
	t: Translator
}

export const I18nKey = createContextKey<I18n>()

/**
 * Resolves the page language once per request and exposes it as
 * `context.i18n`. For routes with the optional language segment:
 * - `/en/…`, `/de/…` are served as addressed (an explicit choice);
 * - unprefixed URLs follow the browser: non-English preferences are
 *   redirected (307) to the prefixed URL, everyone else gets English;
 * - any other prefix is a 404.
 */
export function i18n(): Middleware<{
	key: typeof I18nKey
	value: I18n
	property: "i18n"
}> {
	return async (context, next) => {
		const param = (context.params as { lang?: string }).lang

		if (param !== undefined && !isLang(param)) {
			return errorResponse(context.request, 404)
		}

		if (param === undefined) {
			const lang = resolveLang(context.headers.get("accept-language"))
			if (lang !== DEFAULT_LANG) {
				const target = localePath(lang, context.url.pathname)
				return new Response(null, {
					status: 307,
					headers: {
						Location: target + context.url.search,
						Vary: "Accept-Language",
					},
				})
			}
		}

		const lang = param ?? DEFAULT_LANG
		context.set(
			I18nKey,
			{ lang, prefix: param, t: createTranslator(lang) },
			{ property: "i18n" },
		)
		const response = await next()
		// Unprefixed pages depend on Accept-Language (they redirect for some
		// browsers), so caches must key on it.
		if (param === undefined) response.headers.append("Vary", "Accept-Language")
		return response
	}
}
