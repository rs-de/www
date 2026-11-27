import type { Handle } from "remix/component"

import { routes } from "../routes.ts"
import { createTranslator, type Lang } from "../utils/i18n.ts"

export interface NavbarProps {
	lang: Lang
	prefix: Lang | undefined
	/** App path of the current page, to mark its menu link with aria-current. */
	currentPath?: string
}

const MENU_ID = "app-nav-menu"

export function Navbar(handle: Handle<NavbarProps>) {
	return () => {
		const { lang, prefix, currentPath } = handle.props
		const t = createTranslator(lang)
		const current = (path: string) =>
			path === currentPath ? ("page" as const) : undefined

		return (
			<nav class="app-nav">
				<a href={routes.pages.home.href({ lang: prefix })}>
					<div class="app-nav__brand-row">
						<img
							class="app-nav__logo"
							src="/logo.svg"
							alt=""
							width={80}
							height={40}
						/>
						<b>Jochen Probst</b>
					</div>
					<div class="app-nav__brand-sub">
						<small>Web application development</small>
					</div>
				</a>
				<button
					type="button"
					class="app-nav__menu-button"
					popovertarget={MENU_ID}
					aria-label={t("Menu")}
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
						/>
					</svg>
				</button>
				<div id={MENU_ID} class="app-nav__menu" popover="auto">
					<a
						href={routes.pages.blog.href({ lang: prefix })}
						aria-current={current("/blog")}
					>
						Blog
					</a>
					<a
						href={routes.pages.projects.href({ lang: prefix })}
						aria-current={current("/projects")}
					>
						{t("Projects")}
					</a>
					<a href="mailto:contact@rushsoft.de">{t("Contact")}</a>
					<a
						class="app-nav__github"
						href="https://github.com/rs-de/www"
						title={t("View on GitHub")}
					>
						<span class="sr-only">{t("View on GitHub")}</span>
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M12 2C6.477 2 2 6.463 2 11.97c0 4.404 2.865 8.14 6.839 9.458.5.092.682-.216.682-.48 0-.236-.008-.864-.013-1.695-2.782.602-3.369-1.337-3.369-1.337-.454-1.151-1.11-1.458-1.11-1.458-.908-.618.069-.606.069-.606 1.003.07 1.531 1.027 1.531 1.027.892 1.524 2.341 1.084 2.91.828.092-.643.35-1.083.636-1.332-2.22-.251-4.555-1.107-4.555-4.927 0-1.088.39-1.979 1.029-2.675-.103-.252-.446-1.266.098-2.638 0 0 .84-.268 2.75 1.022A9.607 9.607 0 0 1 12 6.82c.85.004 1.705.114 2.504.336 1.909-1.29 2.747-1.022 2.747-1.022.546 1.372.202 2.386.1 2.638.64.696 1.028 1.587 1.028 2.675 0 3.83-2.339 4.673-4.566 4.92.359.307.678.915.678 1.846 0 1.332-.012 2.407-.012 2.734 0 .267.18.577.688.48 3.97-1.32 6.833-5.054 6.833-9.458C22 6.463 17.522 2 12 2Z"
							/>
						</svg>
					</a>
				</div>
			</nav>
		)
	}
}
