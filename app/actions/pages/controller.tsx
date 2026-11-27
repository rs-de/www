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

// Each page passes its unprefixed `path` (canonical, hreflang, current nav
// entry) and its own title and description.
export default createController(routes.pages, {
	middleware: [i18n()],
	actions: {
		home(context) {
			const { lang, prefix } = context.i18n
			return context.render(
				<Document lang={lang} prefix={prefix} path="/">
					<HomePage lang={lang} />
				</Document>,
			)
		},
		blog(context) {
			const { lang, prefix, t } = context.i18n
			return context.render(
				<Document
					lang={lang}
					prefix={prefix}
					path="/blog"
					title={t("Blogposts - Jochen Probst")}
					description={t(
						"Blog posts by Jochen Probst about web development, quality and working with AI.",
					)}
				>
					<BlogIndexPage lang={lang} prefix={prefix} />
				</Document>,
			)
		},
		post(context) {
			const { lang, prefix } = context.i18n
			const post = findPost(lang, context.params.id)
			if (!post) return errorResponse(context.request, 404)
			return context.render(
				<Document
					lang={lang}
					prefix={prefix}
					path={`/blog/${post.id}`}
					title={post.title}
					description={post.description}
				>
					<BlogPostPage lang={lang} post={post} />
				</Document>,
			)
		},
		projects(context) {
			const { lang, prefix, t } = context.i18n
			return context.render(
				<Document
					lang={lang}
					prefix={prefix}
					path="/projects"
					title={t("Projects - Jochen Probst")}
					description={t(
						"Selected projects by Jochen Probst: progressive web apps, B2B shops and system updates.",
					)}
				>
					<ProjectsPage lang={lang} prefix={prefix} />
				</Document>,
			)
		},
		imprint(context) {
			const { lang, prefix, t } = context.i18n
			return context.render(
				<Document
					lang={lang}
					prefix={prefix}
					path="/imprint"
					title={t("Imprint - Jochen Probst")}
					description={t("Legal information about this website")}
				>
					<ImprintPage lang={lang} />
				</Document>,
			)
		},
		privacy(context) {
			const { lang, prefix, t } = context.i18n
			return context.render(
				<Document
					lang={lang}
					prefix={prefix}
					path="/privacy"
					title={t("Privacy policy - Jochen Probst")}
					description={t("How this website processes personal data")}
				>
					<PrivacyPage lang={lang} />
				</Document>,
			)
		},
	},
})
