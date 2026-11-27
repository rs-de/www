import { createController } from "remix/router"

import { findPost } from "../../data/blog.ts"
import { i18n } from "../../middleware/i18n.ts"
import { routes } from "../../routes.ts"
import { Document } from "../../ui/document.tsx"
import { errorResponse } from "../../ui/error-page.tsx"
import { BlogIndexPage } from "./blog-index-page.tsx"
import { BlogPostPage } from "./blog-post-page.tsx"
import { HomePage } from "./home-page.tsx"
import { ImprintPage, PrivacyPage } from "./legal-pages.tsx"
import { ProjectsPage } from "./projects-page.tsx"

export default createController(routes.pages, {
	middleware: [i18n()],
	actions: {
		home(context) {
			const { lang, prefix } = context.i18n
			return context.render(
				<Document lang={lang} prefix={prefix} currentPath="/">
					<HomePage lang={lang} />
				</Document>,
			)
		},
		blog(context) {
			const { lang, prefix } = context.i18n
			return context.render(
				<Document lang={lang} prefix={prefix} currentPath="/blog">
					<BlogIndexPage lang={lang} prefix={prefix} />
				</Document>,
			)
		},
		post(context) {
			const { lang, prefix } = context.i18n
			const post = findPost(lang, context.params.id)
			if (!post) {
				return errorResponse(context.request, 404)
			}
			return context.render(
				<Document lang={lang} prefix={prefix} title={post.title}>
					<BlogPostPage lang={lang} post={post} />
				</Document>,
			)
		},
		projects(context) {
			const { lang, prefix } = context.i18n
			return context.render(
				<Document lang={lang} prefix={prefix} currentPath="/projects">
					<ProjectsPage lang={lang} prefix={prefix} />
				</Document>,
			)
		},
		imprint(context) {
			const { lang, prefix } = context.i18n
			return context.render(
				<Document lang={lang} prefix={prefix}>
					<ImprintPage lang={lang} />
				</Document>,
			)
		},
		privacy(context) {
			const { lang, prefix } = context.i18n
			return context.render(
				<Document lang={lang} prefix={prefix}>
					<PrivacyPage lang={lang} />
				</Document>,
			)
		},
	},
})
