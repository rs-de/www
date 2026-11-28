import type { Handle } from "remix/component"

import { listPosts } from "../../data/blog.ts"
import { routes } from "../../routes.ts"
import { createTranslator, type Lang } from "../../utils/i18n.ts"

export interface BlogIndexPageProps {
	lang: Lang
	prefix: Lang | undefined
}

export function BlogIndexPage(handle: Handle<BlogIndexPageProps>) {
	return () => {
		const { lang, prefix } = handle.props
		const t = createTranslator(lang)
		const date = new Intl.DateTimeFormat(lang, {
			year: "numeric",
			month: "short",
			day: "numeric",
			timeZone: "UTC",
		})

		return (
			<div class="prose blog-index">
				<h1>Blogposts</h1>
				<div class="blog-index__list">
					{listPosts(lang).map((post) => (
						<article class="blog-card">
							<h2 class="blog-card__title">{post.title}</h2>
							<p>
								{post.description}
								<br />
								<small class="blog-card__date">
									<time datetime={post.created}>
										{date.format(new Date(post.created))}
									</time>
								</small>
							</p>
							<a
								class="blog-card__more"
								href={routes.pages.post.href({ lang: prefix, id: post.id })}
							>
								{t("Read more")}
								<span class="sr-only">: {post.title}</span>{" "}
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
										d="M4.5 12h15m0 0-6.75-6.75M19.5 12l-6.75 6.75"
									/>
								</svg>
							</a>
						</article>
					))}
				</div>
			</div>
		)
	}
}
