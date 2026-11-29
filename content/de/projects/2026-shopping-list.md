### Einkaufsliste, neu gebaut als Offline-first-App

Ein Neubau der Einkaufsliste von 2023 als Offline-first-PWA, diesmal mit Remix 3. Sie soll auch in einem Geschäft mit schwacher Verbindung funktionieren.

- **Kein Login:** Listen werden über eine zufällige ID in der URL identifiziert.
- **Optimistische Updates:** Änderungen erscheinen sofort. Ist der Server nicht erreichbar, bleiben sie in IndexedDB und werden später gesendet. So funktioniert eine Liste, die schon einmal geöffnet war, auch offline.
- **Skripte zuerst aus dem Cache:** Der Service Worker liefert Skripte und Styles aus seinem Cache. Wenn jede Modulanfrage 8 Sekunden hing, brauchte eine vollständig gecachte Liste vor dieser Änderung etwa 40 Sekunden zum Öffnen. Jetzt warten Skripte und Styles nicht mehr auf das Netz, und ein End-to-End-Test prüft, dass eine gecachte Liste in unter 2 Sekunden öffnet, während diese Anfragen hängen.
- **Kleiner Stack:** In Node eingebautes SQLite (`remix/data-table`, kein ORM), kein Build-Schritt und 2 Laufzeit-Abhängigkeiten.
- **Stack:** Remix 3, TypeScript, Node, gehostet auf Fly.io

#### Links

[Live-App](https://rs-de-shopping-list.fly.dev) · [Quellcode auf GitHub](https://github.com/rs-de/shopping-list2)
