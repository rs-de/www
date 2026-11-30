### Einkaufsliste, neu gebaut als Offline-first-App

Ein Neubau der Einkaufsliste von 2023 als Offline-first-PWA, diesmal mit [Remix 3](https://remix.run). Sie soll auch in einem Geschäft mit schwacher Verbindung funktionieren.

**Motivation:** Remix 3 baut auf Webstandards auf, und davon bin ich ein großer Fan. Der Neubau begann mit einer Beta von Remix 3. Nachdem im Oktober 2026 die stabile Version erschienen war, habe ich meine KI-Agenten beauftragt, auch diese App zu aktualisieren.

- **Kein Login:** Listen werden über eine zufällige ID in der URL identifiziert.
- **Optimistische Updates:** Änderungen erscheinen sofort. Ist der Server nicht erreichbar, bleiben sie in IndexedDB und werden später gesendet. So funktioniert eine Liste, die schon einmal geöffnet war, auch offline.
- **Skripte zuerst aus dem Cache:** Der Service Worker liefert Skripte und Styles aus seinem Cache. Wenn jede Modulanfrage 8 Sekunden hing, brauchte eine vollständig gecachte Liste vor dieser Änderung etwa 40 Sekunden zum Öffnen. Jetzt warten Skripte und Styles nicht mehr auf das Netz, und ein End-to-End-Test prüft, dass eine gecachte Liste in unter 2 Sekunden öffnet, während diese Anfragen hängen.
- **Kleiner Stack:** In Node eingebautes SQLite (`remix/data-table`, kein ORM), kein Build-Schritt und 2 Laufzeit-Abhängigkeiten (die alte Version hatte 34).
- **Mit KI-Agenten gebaut:** Schritte werden vorgeschlagen, besprochen und erst dann committet. Die wichtigsten bis November 2026 stehen im [Diary](https://github.com/rs-de/shopping-list2/blob/main/diary.md).
- **Stack:** Remix 3, TypeScript, Node, gehostet auf Fly.io

#### Links

[Live-App](https://rs-de-shopping-list.fly.dev) · [Quellcode auf GitHub](https://github.com/rs-de/shopping-list2)
