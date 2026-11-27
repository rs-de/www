// Blog post metadata, newest first. Each post's text lives in
// content/<lang>/blogposts/<id>.md; its first "## " heading is the post's
// <h1>. The German texts are DeepL translations, published as such.
export const BLOGPOSTS: Array<{
	id: string
	created: string
	title: { en: string; de: string }
	description: { en: string; de: string }
}> = [
	{
		id: "2023-04-why-no-dark-light-theme-switch",
		created: "2023-08-17",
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
		title: { en: "PHP or JavaScript?", de: "PHP oder JavaScript?" },
		description: {
			en: "Why we should consider to use more JavaScript for web development",
			de: "Warum wir für die Webentwicklung mehr JavaScript in Betracht ziehen sollten",
		},
	},
	{
		id: "thank-you-open-source",
		created: "2020-06-20",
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
