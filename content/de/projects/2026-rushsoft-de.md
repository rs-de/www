### Diese Website, neu gebaut von Next.js auf Remix 3

Diese Seite wurde mit Remix 3 neu gebaut und ersetzt die Next.js-Version.

**Motivation:** Als großer Fan von Webstandards wollte ich auch diese Seite auf Remix 3 haben, nachdem im Oktober 2026 die stabile Version erschienen war. Mit dem Neubau habe ich meine KI-Agenten beauftragt.

- **Serverseitig gerendert, ohne JavaScript:** Die Seite liefert kein JavaScript an den Browser. Das mobile Menü ist ein natives Popover.
- **Strikte Content Security Policy**
- **Sprachen:** Die Sprache folgt dem Browser, mit den URLs `/de` und `/en`.
- **Inhalte:** Blog-Markdown und Code-Hervorhebung werden einmal beim Start auf dem Server gerendert.
- **Qualität:** Lighthouse 100 in allen vier Kategorien auf den vier getesteten Seiten. Die CI prüft die Werte vor jedem Deploy gegen Mindestwerte.
- **Hosting:** Docker auf Fly.io

#### Links

[Quellcode auf GitHub](https://github.com/rs-de/www)
