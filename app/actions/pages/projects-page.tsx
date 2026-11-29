import { type Handle, type RemixNode, unsafeHTML } from "remix/component"

import { type ProjectName, projectDescription } from "../../data/projects.ts"
import { createTranslator, type Lang } from "../../utils/i18n.ts"

export interface ProjectsPageProps {
	lang: Lang
	prefix: Lang | undefined
}

export function ProjectsPage(handle: Handle<ProjectsPageProps>) {
	return () => {
		const { lang, prefix } = handle.props
		const t = createTranslator(lang)

		// Each box: a link to itself and an image. On phones the image fills
		// the corner next to the title; above, it is the box's background, the
		// text flows around it (via a floated spacer of the image's size) and
		// a gradient covers it. The id is on the box, not on the link, which
		// phones hide: a hidden element is no jump target.
		const project = (
			anchor: string,
			variant: string,
			title: string,
			name: ProjectName,
			extra?: RemixNode,
		) => (
			<>
				<a class="project-anchor" href={`#${anchor}`}>
					#
				</a>
				<section id={anchor} class={`project project--${variant}`}>
					<div class="project__overlay">
						<div class="project__content">
							<div class="project__image-space" />
							{extra}
							<h2>{title}</h2>
							<div
								class="project__description"
								innerHTML={unsafeHTML(projectDescription(lang, prefix, name))}
							/>
						</div>
					</div>
				</section>
			</>
		)

		// On desktops, a QR code to open an app on a phone. Loads lazily, so
		// the hidden code is never requested.
		const qrCode = (file: string, alt: string) => (
			<figure class="project__qr">
				<img
					src={`/img/projects/${file}`}
					alt={alt}
					width={128}
					height={128}
					loading="lazy"
				/>
				<figcaption>{t("Open on your phone")}</figcaption>
			</figure>
		)

		return (
			<div class="prose projects">
				<h1>{t("Projects")}</h1>
				<div class="projects__list">
					{project(
						"2026-3",
						"plain",
						t("Rebuild of this site (2026)"),
						"2026-rushsoft-de",
					)}
					{project(
						"2026-2",
						"clockout",
						t("ClockOut time tracker (2026)"),
						"2026-clockout",
						qrCode("clockout-qr.svg", t("QR code linking to ClockOut")),
					)}
					{project(
						"2026-1",
						"shopping-list-2026",
						t("Shopping-list App (2026)"),
						"2026-shopping-list",
						qrCode(
							"shopping-list-qr.svg",
							t("QR code linking to the shopping-list app"),
						),
					)}
					{project(
						"2023-3",
						"shopping-list",
						t("Shopping-list App (2023)"),
						"2023-shopping-list-pwa",
					)}
					{project(
						"2023-2",
						"this-site",
						t("First version of this site (2023)"),
						"2023-rushsoft-de",
					)}
					{project(
						"2023-1",
						"b2b",
						t("B2B platform 2022/23 (not public)"),
						"2022-shop-relaunch",
					)}
					{project(
						"2021",
						"system-update",
						t("Security driven System update (2021)"),
						"2021-containerize-and-update",
					)}
				</div>
			</div>
		)
	}
}
