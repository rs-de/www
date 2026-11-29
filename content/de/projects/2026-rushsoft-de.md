### Diese Website, neu gebaut von Next.js auf Remix 3

**Motivation:** Als großer Fan von Webstandards wollte ich auch diese Seite auf Remix 3 haben, nachdem im Oktober 2026 die stabile Version erschienen war. Mit dem Neubau habe ich meine KI-Agenten beauftragt.

- **Serverseitig gerendert, ohne JavaScript:** Die Seite liefert kein JavaScript an den Browser. Das mobile Menü ist ein natives Popover.
- **Inhalte:** Blog-Markdown und Code-Hervorhebung werden einmal beim Start auf dem Server gerendert.
- **Qualität:** Lighthouse 100 in allen vier Kategorien auf den vier getesteten Seiten. Die CI prüft die Werte vor jedem Deploy gegen Mindestwerte.
- **Stack:** Remix 3, TypeScript, Node, Docker auf Fly.io

#### Links

[Quellcode auf GitHub](https://github.com/rs-de/www)
