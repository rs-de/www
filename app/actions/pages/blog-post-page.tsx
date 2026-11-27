import { type Handle, unsafeHTML } from "remix/component"

import type { BlogPost } from "../../data/blog.ts"
import { routes } from "../../routes.ts"
import { rich } from "../../ui/rich-text.tsx"
import { createTranslator, DEFAULT_LANG, type Lang } from "../../utils/i18n.ts"

export interface BlogPostPageProps {
	lang: Lang
	post: BlogPost
}

export function BlogPostPage(handle: Handle<BlogPostPageProps>) {
	return () => {
		const { lang, post } = handle.props
		const t = createTranslator(lang)

		return (
			<article class="prose blog-post">
				<h1>{post.heading}</h1>
				{lang !== DEFAULT_LANG && (
					<div class="blog-post__translation-notice">
						{rich(
							t(
								"The text on this page was translated automatically by DeepL. The result is unchanged for documentation purposes. Here is the link to the original (I find it easier to write IT blogs in English): <a>English version</a>. Amazing: comments in code blocks were translated too, (mostly) without changing the code.",
							),
							{
								// Explicitly /en: prefixed URLs are never redirected
								// back to the browser's language.
								a: (text) => (
									<a href={routes.pages.post.href({ lang: "en", id: post.id })}>
										<b>{text}</b>
									</a>
								),
							},
						)}
					</div>
				)}
				<div class="blog-post__body" innerHTML={unsafeHTML(post.html)} />
			</article>
		)
	}
}
