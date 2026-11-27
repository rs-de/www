import type { Handle, RemixNode } from "remix/component"
import { ImportMap } from "remix/component/server"

import { scriptEntry, stylesheetHref } from "../assets.ts"
import type { Lang } from "../utils/i18n.ts"
import { Footer } from "./footer.tsx"
import { Navbar } from "./navbar.tsx"

export interface DocumentProps {
	children?: RemixNode
	head?: RemixNode
	title?: string
	lang: Lang
	/** The URL's language prefix, kept on every link (see localePath). */
	prefix: Lang | undefined
	/** App path of the current page without prefix, e.g. "/blog". */
	currentPath?: string
}

const DEFAULT_TITLE = "Jochen Probst - Web application development"

export function Document(handle: Handle<DocumentProps>) {
	return () => {
		const {
			children,
			head,
			title = DEFAULT_TITLE,
			lang,
			prefix,
			currentPath,
		} = handle.props
		const { href, importMap, preloads } = scriptEntry

		return (
			<html lang={lang}>
				<head>
					<meta charSet="utf-8" />
					<meta name="viewport" content="width=device-width, initial-scale=1" />
					<meta name="color-scheme" content="light dark" />
					<link rel="icon" href="/favicon.ico" sizes="any" />
					<link rel="stylesheet" href={stylesheetHref} />
					<title>{title}</title>
					{head}
					<ImportMap value={importMap} />
					{preloads.map((preloadHref) => (
						<link key={preloadHref} rel="modulepreload" href={preloadHref} />
					))}
					<script type="module" src={href}></script>
				</head>
				<body>
					<div class="app-root">
						<Navbar lang={lang} prefix={prefix} currentPath={currentPath} />
						<main class="app-main">{children}</main>
						<Footer lang={lang} prefix={prefix} />
					</div>
				</body>
			</html>
		)
	}
}
