import type { Handle } from "remix/component"

import { rich } from "../../ui/rich-text.tsx"
import {
	createTranslator,
	type Lang,
	type Translator,
} from "../../utils/i18n.ts"

export interface HomePageProps {
	lang: Lang
}

export function HomePage(handle: Handle<HomePageProps>) {
	return () => {
		const { lang } = handle.props
		const t = createTranslator(lang)
		// Per request, so "years" never freeze at build or deploy time.
		const currentYear = new Date().getFullYear()
		const duration = durationFormatter(t, lang)

		return (
			<>
				<div class="home-hero">
					<div class="prose home-hero__text">
						<div class="home-hero__title">
							<img
								class="home-hero__photo"
								src="/jp.webp"
								alt="Jochen Probst"
								width={80}
								height={80}
							/>
							<h1>{t("I can help you!")}</h1>
						</div>
						<p class="home-hero__intro">
							{t(
								"If you are looking for an experienced JavaScript / React developer working remote or close to Stuttgart, Germany, I might be the right person for you. I am also available for consulting.",
							)}
						</p>
						<p class="home-hero__intro">
							{rich(
								t(
									"I'm an independent senior software engineer focusing on frontend development in <b>TypeScript and React</b>, however I also have a lot of experience with backend dev. in JavaScript (Node.js, Express) together with common standards like SQL, REST and HTTP. I have been an <b>advocate of agile software development</b> for a long time. In addition I'm a big fan of open source software and I contribute to <b>open source</b> projects.",
								),
								{ b: (text) => <b>{text}</b> },
							)}
						</p>
						<p class="home-hero__intro">
							{rich(
								t(
									"I like working with <b>AI agents</b>. They take work off my hands, but not the understanding: I want to know what is being built and how it works.",
								),
								{ b: (text) => <b>{text}</b> },
							)}
						</p>
						<p class="home-hero__contact">
							{rich(t("<a>Contact</a> me"), {
								a: (text) => (
									<a href="mailto:contact@rushsoft.de">
										<b>{text}</b>
									</a>
								),
							})}
						</p>
					</div>
				</div>
				<section class="prose home-section">
					<h1>{t("My experience in numbers")}</h1>
					<h2>{t("Frontend frameworks")}</h2>
					<p>
						{frontendFrameworks(t).map(({ from, to, technology }) =>
							experienceLine(from, to, technology),
						)}
					</p>
					<h2>{t("Tools and libraries")}</h2>
					<p>
						{tools(t).map(({ name, href, mainUseCase, stillInUse }) => (
							<>
								<span>
									<span>{mainUseCase}</span>:&nbsp;
									{href ? (
										<a
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											class={stillInUse ? undefined : "home-tool--retired"}
										>
											<b>{name}</b>
										</a>
									) : (
										<b class={stillInUse ? undefined : "home-tool--retired"}>
											{name}
										</b>
									)}
								</span>
								<br />
							</>
						))}
					</p>
					<h2>{t("Programming languages")}</h2>
					<p>
						{PROGRAMMING_LANGUAGES.map(({ from, to, technology }) =>
							experienceLine(from, to, technology),
						)}
					</p>
				</section>
				<section class="prose home-section">
					<h1>{t("Companies I worked for")}</h1>
					{COMPANIES.map(({ name, href, role, months }) => (
						<div class="home-company">
							<a
								href={typeof href === "string" ? href : href[lang]}
								target="_blank"
								rel="noopener noreferrer"
							>
								{name}
							</a>
							<br />
							<span>
								{role === "thesis" ? t("Thesis") : role}&nbsp;(
								{duration(months)})
							</span>
						</div>
					))}
				</section>
			</>
		)

		function experienceLine(
			from: number,
			to: number | undefined,
			technology: string,
		) {
			return (
				<>
					<span>
						{duration(((to ?? currentYear) - from) * 12, to ? "" : "+")}
						&nbsp;
						<b>{technology}</b>
						&nbsp; ({to ? `${from}-${to}` : t("since {year}", { year: from })})
					</span>
					<br />
				</>
			)
		}
	}
}

/**
 * "19 years", "25+ years", "6 months", "Since this year" — with the
 * language's own plural rules (Intl.PluralRules) picking the form, so every
 * form stays a plain t() literal the i18n sync can find.
 */
function durationFormatter(t: Translator, lang: Lang) {
	const plural = new Intl.PluralRules(lang)
	return (months: number, plus = "") => {
		if (months === 0) return t("Since this year")
		if (months % 12 !== 0) {
			return plural.select(months) === "one"
				? t("{count} month", { count: months })
				: t("{count} months", { count: months })
		}
		const count = months / 12
		return plural.select(count) === "one"
			? t("{count}{plus} year", { count, plus })
			: t("{count}{plus} years", { count, plus })
	}
}

const PROGRAMMING_LANGUAGES = [
	{ from: 2001, technology: "JavaScript" },
	{ from: 2021, technology: "TypeScript" },
	{ from: 1999, to: 2018, technology: "PHP" },
	{ from: 2003, to: 2006, technology: "Java" },
	{ from: 2001, to: 2003, technology: "Visual Basic" },
	{ from: 1999, to: 2001, technology: "C++" },
]

// The most important one first.
const frontendFrameworks = (t: Translator) => [
	{ from: 2023, technology: t("Remix, now Remix 3") },
	{ from: 2015, technology: "React" },
	{ from: 2016, technology: "Redux" },
	{ from: 2018, technology: "Redux Toolkit" },
	{ from: 2019, technology: "Material UI (MUI)" },
	{ from: 2019, technology: "storybook" },
	{ from: 2023, to: 2026, technology: "Next.js" },
	{ from: 2023, to: 2026, technology: "tailwindcss" },
	{ from: 2009, to: 2014, technology: "Zend Framework" },
]

// The most important one first, retired ones last. Categories without t() read the same in German.
const tools = (t: Translator) => [
	{
		name: "Claude Code",
		href: "https://claude.com/product/claude-code",
		mainUseCase: t("AI agent"),
		stillInUse: true,
	},
	{
		name: "Visual Studio Code",
		href: "https://code.visualstudio.com/",
		mainUseCase: "IDE",
		stillInUse: true,
	},
	{
		name: "Node.js",
		href: "https://nodejs.org/",
		mainUseCase: t("Backend runtime"),
		stillInUse: true,
	},
	{
		name: "Express",
		href: "https://expressjs.com/",
		mainUseCase: t("Backend framework"),
		stillInUse: true,
	},
	{
		name: "SQLite",
		href: "https://www.sqlite.org/",
		mainUseCase: t("Database"),
		stillInUse: true,
	},
	{
		name: "knex.js",
		href: "https://knexjs.org/",
		mainUseCase: t("SQL query builder"),
		stillInUse: true,
	},
	{
		name: "Mongoose",
		href: "https://mongoosejs.com/",
		mainUseCase: "ODM",
		stillInUse: true,
	},
	{
		name: "Docker",
		href: "https://www.docker.com",
		mainUseCase: t("Deployment"),
		stillInUse: true,
	},
	{
		name: "Fly.io",
		href: "https://fly.io/",
		mainUseCase: "Hosting",
		stillInUse: true,
	},
	{
		name: "git",
		href: "https://git-scm.com/",
		mainUseCase: t("Version control"),
		stillInUse: true,
	},
	{
		name: "GitHub",
		href: "https://github.com",
		mainUseCase: t("Version control"),
		stillInUse: true,
	},
	{
		name: "GitLab",
		href: "https://gitlab.com/",
		mainUseCase: t("Version control"),
		stillInUse: true,
	},
	{
		name: "pnpm",
		href: "https://pnpm.io/",
		mainUseCase: t("Package manager"),
		stillInUse: true,
	},
	{
		name: "Vite",
		href: "https://vitejs.dev/",
		mainUseCase: "Bundler",
		stillInUse: true,
	},
	{
		name: "Biome",
		href: "https://biomejs.dev/",
		mainUseCase: t("Code formatting and linting"),
		stillInUse: true,
	},
	{
		name: "Playwright",
		href: "https://playwright.dev/",
		mainUseCase: t("End-to-end testing"),
		stillInUse: true,
	},
	{
		name: "Lighthouse",
		href: "https://developer.chrome.com/docs/lighthouse/overview",
		mainUseCase: t("Website audits"),
		stillInUse: true,
	},
	{
		name: "SonarQube",
		href: "https://www.sonarqube.org/",
		mainUseCase: t("Code quality"),
		stillInUse: true,
	},
	{
		name: "OWASP",
		href: "https://owasp.org/",
		mainUseCase: t("Security"),
		stillInUse: true,
	},
	{
		name: "Jira",
		href: "https://www.atlassian.com/software/jira",
		mainUseCase: t("Issue tracking"),
		stillInUse: true,
	},
	{
		name: "Cypress",
		href: "https://www.cypress.io/",
		mainUseCase: t("End-to-end testing"),
		stillInUse: false,
	},
	{
		name: "ESLint",
		href: "https://eslint.org/",
		mainUseCase: t("Code linting"),
		stillInUse: false,
	},
	{
		name: "Prettier",
		href: "https://prettier.io/",
		mainUseCase: t("Code formatting"),
		stillInUse: false,
	},
	{
		name: "npm",
		href: "https://www.npmjs.com/",
		mainUseCase: t("Package manager"),
		stillInUse: false,
	},
	{
		name: "composer",
		href: "https://getcomposer.org/",
		mainUseCase: t("Package manager"),
		stillInUse: false,
	},
	{
		// Discontinued: no site left to link to.
		name: "Atom",
		mainUseCase: "IDE",
		stillInUse: false,
	},
	{
		name: "nginx",
		href: "https://nginx.org/",
		mainUseCase: t("Web server"),
		stillInUse: false,
	},
]

const COMPANIES: Array<{
	name: string
	href: string | Record<Lang, string>
	/** Shown as is in every language, except the translated "thesis". */
	role: string
	months: number
}> = [
	{
		name: "diconium GmbH",
		href: "https://diconium.com/",
		role: "Consultant IT, Senior Software Engineer, Team Lead Frontend",
		months: 19 * 12,
	},
	{
		name: "PBS Network",
		href: "https://www.pbsnetwork.eu",
		role: "Senior Software Engineer Frontend",
		months: 2 * 12,
	},
	{
		name: "Neckarwerke Stuttgart",
		href: "https://de.wikipedia.org/wiki/Neckarwerke_Stuttgart",
		role: "Web Developer Intranet",
		months: 12,
	},
	{
		name: "DaimlerChrysler AG",
		href: {
			en: "https://en.wikipedia.org/wiki/Mercedes-Benz_Group",
			de: "https://de.wikipedia.org/wiki/Mercedes-Benz_Group",
		},
		role: "thesis",
		months: 6,
	},
]
