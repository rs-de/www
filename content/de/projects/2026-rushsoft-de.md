### Diese Website, neu gebaut von Next.js auf Remix 3

**Motivation:** Als großer Fan von Webstandards wollte ich auch diese Seite auf [Remix 3](https://remix.run) haben, nachdem im Oktober 2026 die stabile Version erschienen war. Mit dem Neubau habe ich meine KI-Agenten beauftragt.

- **Serverseitig gerendert, ohne JavaScript:** Die Seite liefert kein JavaScript an den Browser. Das mobile Menü ist ein natives Popover.
- **Klein:** Die Startseite braucht weniger als 4 KB HTML und etwa 5 KB CSS (Brotli, ohne Bilder). Drei Laufzeit-Abhängigkeiten: `remix`, `marked` und `highlight.js`.
- **Kein Build-Schritt:** Node führt das TypeScript über den Loader von Remix aus, auch in Produktion.
- **Inhalte:** Blog-Markdown und Code-Hervorhebung werden einmal beim Start auf dem Server gerendert.
- **Qualität:** Lighthouse 100 in allen vier Kategorien auf den vier getesteten Seiten. Die CI prüft die Werte vor jedem Deploy gegen Mindestwerte.
- **Mit KI-Agenten gebaut:** Schritte werden vorgeschlagen, besprochen und erst dann committet. Die wichtigsten bis November 2026 stehen im [Diary](https://github.com/rs-de/www/blob/main/diary.md).
- **Stack:** Remix 3, TypeScript, Node, Docker auf Fly.io

#### Links

[Quellcode auf GitHub](https://github.com/rs-de/www)
