import type { Handle } from "remix/component"

import { routes } from "../routes.ts"
import { createTranslator, type Lang, localePath } from "../utils/i18n.ts"

export interface FooterProps {
	lang: Lang
	prefix: Lang | undefined
}

export function Footer(handle: Handle<FooterProps>) {
	// Rendered per request, so the year is never frozen at build time.
	return () => {
		const { lang, prefix } = handle.props
		const t = createTranslator(lang)
		return (
			<footer class="app-footer">
				<div class="app-footer__copyright">
					&copy;{new Date().getFullYear()} Dipl.-Math. (FH) Jochen Probst
				</div>
				<nav class="app-footer__links" aria-label={t("Footer")}>
					<a href={routes.pages.blog.href({ lang: prefix })}>Blog</a>
					<a href={localePath(prefix, "/imprint")}>{t("Imprint")}</a>
					<a href={localePath(prefix, "/privacy")}>{t("Privacy")}</a>
					<a href="mailto:contact@rushsoft.de">{t("Contact")}</a>
				</nav>
			</footer>
		)
	}
}
