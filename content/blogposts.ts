// Blog post metadata, newest first. Each post's text lives in
// content/<lang>/blogposts/<id>.md; its first "## " heading is the post's
// <h1>. The German texts up to 2023 are DeepL translations (`deepl`), published
// as such.
export const BLOGPOSTS: Array<{
	id: string
	created: string
	title: { en: string; de: string }
	description: { en: string; de: string }
	/** The German text is an unedited DeepL translation; the page says so. */
	deepl?: boolean
}> = [
	{
		id: "remix-3-with-ai-agents",
		created: "2026-12-01",
		title: {
			en: "Three apps, one framework, and AI agents that had to ask first",
			de: "Drei Apps, ein Framework und KI-Agenten, die erst fragen mussten",
		},
		description: {
			en: "How I moved three web apps to Remix 3 with AI agents, what went well and what did not",
			de: "Wie ich drei Web-Apps mit KI-Agenten auf Remix 3 umgestellt habe, was gut lief und was nicht",
		},
	},
	{
		id: "2023-04-why-no-dark-light-theme-switch",
		created: "2023-08-17",
		deepl: true,
		title: {
			en: "Darkmode and it's toggle button",
			de: "Darkmode und sein Umschalter",
		},
		description: {
			en: "Why I decided to remove the dark/light theme switch from my web apps",
			de: "Warum ich den Hell/Dunkel-Umschalter aus meinen Web-Apps entfernt habe",
		},
	},
	{
		id: "artificial-intelligence-developer-support",
		created: "2023-07-19",
		deepl: true,
		title: {
			en: "Artificial intelligence developer support",
			de: "KI-Unterstützung für Entwickler",
		},
		description: {
			en: "Example how AI supports developers in 2023",
			de: "Ein Beispiel, wie KI Entwickler im Jahr 2023 unterstützt",
		},
	},
	{
		id: "web-app-quality-assurance",
		created: "2023-07-11",
		deepl: true,
		title: {
			en: "Web application quality assurance",
			de: "Qualitätssicherung von Webanwendungen",
		},
		description: {
			en: "Quick and lightweight quality checking of a web application",
			de: "Schnelle und leichtgewichtige Qualitätsprüfung einer Webanwendung",
		},
	},
	{
		id: "javascript-the-web-language",
		created: "2023-06-26",
		deepl: true,
		title: { en: "PHP or JavaScript?", de: "PHP oder JavaScript?" },
		description: {
			en: "Why we should consider to use more JavaScript for web development",
			de: "Warum wir für die Webentwicklung mehr JavaScript in Betracht ziehen sollten",
		},
	},
	{
		id: "thank-you-open-source",
		created: "2020-06-20",
		deepl: true,
		title: {
			en: "Thank you open source! And how do we support it?",
			de: "Danke, Open Source! Und wie unterstützen wir es?",
		},
		description: {
			en: "How to support open source projects",
			de: "Wie man Open-Source-Projekte unterstützt",
		},
	},
	{
		id: "gut-feeling-estimates",
		created: "2018-10-05",
		deepl: true,
		title: {
			en: "Gut feeling estimates",
			de: "Schätzungen aus dem Bauch heraus",
		},
		description: {
			en: "Do not risk to waste time asking development for estimates. Ask for gut feeling estimates instead!",
			de: "Riskieren Sie nicht, Zeit mit Aufwandsschätzungen der Entwicklung zu verschwenden. Fragen Sie stattdessen nach Schätzungen aus dem Bauch heraus!",
		},
	},
]
