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
					<h2>{t("Programming languages")}</h2>
					<p>
						{PROGRAMMING_LANGUAGES.map(({ from, to, technology }) =>
							experienceLine(from, to, technology),
						)}
					</p>
					<h2>{t("Frontend frameworks")}</h2>
					<p>
						{FRONTEND_FRAMEWORKS.map(({ from, to, technology }) =>
							experienceLine(from, to, technology),
						)}
					</p>
					<h2>{t("Tools and libraries")}</h2>
					<p>
						{TOOLS.map(({ name, href, mainUseCase, stillInUse }) => (
							<>
								<span>
									<span>{mainUseCase}</span>:&nbsp;
									<a
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										class={stillInUse ? undefined : "home-tool--retired"}
									>
										<b>{name}</b>
									</a>
								</span>
								<br />
							</>
						))}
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
								{role === "thesis" ? t("Theses") : role}&nbsp;(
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

const FRONTEND_FRAMEWORKS = [
	{ from: 2015, technology: "React" },
	{ from: 2023, technology: "Remix" },
	{ from: 2023, technology: "Next.js" },
	{ from: 2023, technology: "tailwindcss" },
	{ from: 2016, technology: "Redux" },
	{ from: 2018, technology: "Redux Toolkit" },
	{ from: 2019, technology: "Material UI (MUI)" },
	{ from: 2019, technology: "storybook" },
	{ from: 2009, to: 2014, technology: "Zend Framework" },
]

// Tools still in use first.
const TOOLS = [
	{
		name: "Docker",
		href: "https://www.docker.com",
		mainUseCase: "Deployment",
		stillInUse: true,
	},
	{
		name: "Visual Studio Code",
		href: "https://code.visualstudio.com/",
		mainUseCase: "IDE",
		stillInUse: true,
	},
	{
		name: "Github Copilot X",
		href: "https://copilot.github.com/",
		mainUseCase: "Code Completion",
		stillInUse: true,
	},
	{
		name: "Jira",
		href: "https://www.atlassian.com/software/jira",
		mainUseCase: "Issue Tracking",
		stillInUse: true,
	},
	{
		name: "Express",
		href: "https://expressjs.com/",
		mainUseCase: "Backend Framework",
		stillInUse: true,
	},
	{
		name: "Node.js",
		href: "https://nodejs.org/",
		mainUseCase: "Backend Runtime",
		stillInUse: true,
	},
	{
		name: "Prettier",
		href: "https://prettier.io/",
		mainUseCase: "Code Formatting",
		stillInUse: true,
	},
	{
		name: "ESLint",
		href: "https://eslint.org/",
		mainUseCase: "Code Linting",
		stillInUse: true,
	},
	{
		name: "Vite",
		href: "https://vitejs.dev/",
		mainUseCase: "Bundler",
		stillInUse: true,
	},
	{
		name: "git",
		href: "https://git-scm.com/",
		mainUseCase: "Version Control",
		stillInUse: true,
	},
	{
		name: "github",
		href: "https://github.com",
		mainUseCase: "Version Control",
		stillInUse: true,
	},
	{
		name: "gitlab",
		href: "https://gitlab.com/",
		mainUseCase: "Version Control",
		stillInUse: true,
	},
	{
		name: "npm",
		href: "https://www.npmjs.com/",
		mainUseCase: "Package Manager",
		stillInUse: true,
	},
	{
		name: "Cypress",
		href: "https://www.cypress.io/",
		mainUseCase: "End-to-End Testing",
		stillInUse: true,
	},
	{
		name: "knex.js",
		href: "https://knexjs.org/",
		mainUseCase: "RDMS Query Builder",
		stillInUse: true,
	},
	{
		name: "Mongoose",
		href: "https://mongoosejs.com/",
		mainUseCase: "ODM",
		stillInUse: true,
	},
	{
		name: "SonarQube",
		href: "https://www.sonarqube.org/",
		mainUseCase: "Code Quality",
		stillInUse: true,
	},
	{
		name: "OWASP",
		href: "https://owasp.org/",
		mainUseCase: "Security",
		stillInUse: true,
	},
	{
		name: "composer",
		href: "https://getcomposer.org/",
		mainUseCase: "Package Manager",
		stillInUse: false,
	},
	{
		name: "Atom",
		href: "https://atom.io/",
		mainUseCase: "IDE",
		stillInUse: false,
	},
	{
		name: "nginx",
		href: "https://nginx.org/",
		mainUseCase: "Webserver",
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
