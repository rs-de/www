### ClockOut, ein privater Zeiterfasser

Ein kleiner Zeiterfasser: einstempeln, ausstempeln und sehen, wann Feierabend ist. Gearbeitete, aber nicht gebuchte Zeit kommt in ein Depot, aus dem man schöpfen kann, wenn man früher geht.

**Motivation:** Ich bin ein großer Fan von Webstandards. Diese App begann mit einer Beta von Remix 3. Als im Oktober 2026 die stabile Version erschien, habe ich meine KI-Agenten beauftragt, die App darauf zu aktualisieren.

- **Kein Konto:** Ein Dokument wird über eine zufällige ID in der URL identifiziert. Die App arbeitet mit einer Kopie im Browser (IndexedDB).
- **Verschlüsselte Synchronisation:** Der Browser schickt außerdem eine Kopie an den Server, verschlüsselt mit einem aus dem Passwort abgeleiteten Schlüssel (PBKDF2, AES-GCM, Web Crypto). Der Server bekommt weder das Passwort noch den Schlüssel und kann die Daten deshalb nicht lesen. Wird der Speicher des Browsers gelöscht, lässt sich der zuletzt synchronisierte Stand mit Link und Passwort wiederherstellen.
- **Buchungsliste:** Jeder Tagesabschluss fügt eine Buchung mit dem neuen Stand des Depots hinzu. Der aktuelle Stand ist immer der aus der letzten Buchung.
- **Installierbare PWA:** Einmal geöffnet, funktioniert sie auch offline.
- **Sprachen:** Englisch und Deutsch, gewählt anhand der Browsersprache.
- **Stack:** Remix 3, TypeScript, Node, gehostet auf Fly.io

#### Links

[Live-App](https://rs-de-clockout.fly.dev) · [Quellcode auf GitHub](https://github.com/rs-de/clockout)
