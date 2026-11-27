import type { Handle, RemixNode } from "remix/component"
import { ImportMap } from "remix/component/server"

import { scriptEntry, stylesheetHref } from "../assets.ts"
import {
	createTranslator,
	type Lang,
	localePath,
	SUPPORTED_LANGUAGES,
} from "../utils/i18n.ts"
import { SITE_ORIGIN } from "../utils/site.ts"
import { Footer } from "./footer.tsx"
import { Navbar } from "./navbar.tsx"

export interface DocumentProps {
	children?: RemixNode
	title?: string
	description?: string
	lang: Lang
	/** The URL's language prefix, kept on every link (see localePath). */
	prefix: Lang | undefined
	/**
	 * App path of the page without language prefix, e.g. "/blog". Drives the
	 * canonical and hreflang links and the navbar's current entry. Omitted
	 * for error pages, which get `noindex` instead.
	 */
	path?: string
}

const AUTHOR = "Jochen Probst - Web Application Development"

export function Document(handle: Handle<DocumentProps>) {
	return () => {
		const { children, title, description, lang, prefix, path } = handle.props
		const t = createTranslator(lang)

		return (
			<html lang={lang}>
				<head>
					<meta charSet="utf-8" />
					<meta name="viewport" content="width=device-width, initial-scale=1" />
					<meta name="color-scheme" content="light dark" />
					<title>
						{title ?? "Jochen Probst - Web application development"}
					</title>
					<meta
						name="description"
						content={
							description ??
							t(
								"Jochen Probst, senior software engineer working as freelancer for Web Application Development with JavaScript/TypeScript, React, Node.js and express.",
							)
						}
					/>
					<meta name="author" content={AUTHOR} />
					<meta name="publisher" content={AUTHOR} />
					{path === undefined ? (
						<meta name="robots" content="noindex" />
					) : (
						<>
							{/* Canonical: the explicit /en or /de URL, as on the old site. */}
							<link
								rel="canonical"
								href={SITE_ORIGIN + localePath(lang, path)}
							/>
							{SUPPORTED_LANGUAGES.map((alternate) => (
								<link
									rel="alternate"
									hreflang={alternate}
									href={SITE_ORIGIN + localePath(alternate, path)}
								/>
							))}
							{/* The unprefixed URL follows the browser's language. */}
							<link
								rel="alternate"
								hreflang="x-default"
								href={SITE_ORIGIN + path}
							/>
						</>
					)}
					<link rel="icon" href="/favicon.ico" sizes="any" />
					<link rel="stylesheet" href={stylesheetHref} />
					{scriptEntry && (
						<>
							<ImportMap value={scriptEntry.importMap} />
							{scriptEntry.preloads.map((href) => (
								<link rel="modulepreload" href={href} />
							))}
							<script type="module" src={scriptEntry.href}></script>
						</>
					)}
				</head>
				<body>
					<div class="app-root">
						<Navbar lang={lang} prefix={prefix} currentPath={path} />
						<main class="app-main">{children}</main>
						<Footer lang={lang} prefix={prefix} />
					</div>
				</body>
			</html>
		)
	}
}
