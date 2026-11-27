import { AcceptLanguage } from "remix/headers/accept-language"

import { de } from "../i18n/de.ts"

export type Lang = "en" | "de"

export const DEFAULT_LANG: Lang = "en"

/** Languages with a generated translation file under app/i18n/. */
export const CONFIGURED_LANGUAGES: Lang[] = ["de"]

export const SUPPORTED_LANGUAGES: Lang[] = [
	DEFAULT_LANG,
	...CONFIGURED_LANGUAGES,
]

const TRANSLATIONS: Partial<Record<Lang, Record<string, string>>> = {
	de,
}

export function isLang(value: string): value is Lang {
	return (SUPPORTED_LANGUAGES as string[]).includes(value)
}

/** Parses an `Accept-Language` header and picks the best-quality supported language, defaulting to `en`. */
export function resolveLang(acceptLanguage: string | null): Lang {
	return (
		AcceptLanguage.from(acceptLanguage).getPreferred(SUPPORTED_LANGUAGES) ??
		DEFAULT_LANG
	)
}

/**
 * Language for a response outside the page routes (error pages): the URL's
 * prefix when it has a valid one, else the browser's language — never a
 * redirect.
 */
export function langForRequest(request: Request): {
	lang: Lang
	prefix: Lang | undefined
} {
	const segment = new URL(request.url).pathname.split("/")[1] ?? ""
	if (isLang(segment)) return { lang: segment, prefix: segment }
	return {
		lang: resolveLang(request.headers.get("accept-language")),
		prefix: undefined,
	}
}

/**
 * Prepends the URL language prefix the visitor came in with (none, `en` or
 * `de`) to an app path, so links keep an explicit language choice while
 * unprefixed browsing stays negotiated: `localePath("de", "/blog")` is
 * `/de/blog`, `localePath(undefined, "/")` is `/`.
 */
export function localePath(prefix: Lang | undefined, path: string): string {
	if (!prefix) return path
	return path === "/" ? `/${prefix}` : `/${prefix}${path}`
}

function interpolate(
	text: string,
	params?: Record<string, string | number>,
): string {
	if (!params) return text
	return text.replace(/\{(\w+)\}/g, (match, key: string) =>
		key in params ? String(params[key]) : match,
	)
}

export type Translator = (
	template: string,
	params?: Record<string, string | number>,
) => string

/**
 * Builds a `t()` bound to `lang`, one per component render — never a shared
 * module-level "current language", so concurrent server requests for
 * different languages can't cross-contaminate each other.
 */
export function createTranslator(lang: Lang): Translator {
	const table = TRANSLATIONS[lang]
	return function t(
		template: string,
		params?: Record<string, string | number>,
	): string {
		const text =
			lang === DEFAULT_LANG ? template : (table?.[template] ?? template)
		return interpolate(text, params)
	}
}
