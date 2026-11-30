### ClockOut, ein privater Zeiterfasser

Ein kleiner Zeiterfasser: einstempeln, ausstempeln und sehen, wann Feierabend ist. Gearbeitete, aber nicht gebuchte Zeit kommt in ein Depot, aus dem man schöpfen kann, wenn man früher geht.

**Motivation:** Ich bin ein großer Fan von Webstandards. Diese App begann mit einer Beta von [Remix 3](https://remix.run). Als im Oktober 2026 die stabile Version erschien, habe ich meine KI-Agenten beauftragt, die App darauf zu aktualisieren.

- **Kein Konto:** Ein Dokument wird über eine zufällige ID in der URL identifiziert.
- **Speicherung:** Die Daten sind ein Datensatz im Browser (IndexedDB) und eine JSON-Datei mit dem Chiffretext auf dem Server. Kein Datenbankserver.
- **Verschlüsselte Synchronisation:** Der Browser schickt eine Kopie an den Server, verschlüsselt mit einem aus dem Passwort abgeleiteten Schlüssel (AES-GCM, Web Crypto). Der Schlüssel wird mit 250.000 PBKDF2-Runden abgeleitet und bleibt als nicht exportierbarer Schlüssel im Browser, damit man das Passwort nicht jedes Mal eingeben muss. Der Server bekommt weder das Passwort noch den Schlüssel und kann die Daten deshalb nicht lesen. Wird der Speicher des Browsers gelöscht, lässt sich der zuletzt synchronisierte Stand mit Link und Passwort wiederherstellen.
- **Buchungsliste:** Jeder Tagesabschluss fügt eine Buchung mit dem neuen Stand des Depots hinzu. Der aktuelle Stand ist immer der aus der letzten Buchung.
- **Installierbare PWA:** Einmal geöffnet, funktioniert sie auch offline.
- **Mit KI-Agenten gebaut:** Schritte werden vorgeschlagen, besprochen und erst dann committet. Die wichtigsten bis November 2026 stehen im [Diary](https://github.com/rs-de/clockout/blob/main/diary.md).
- **Stack:** Remix 3, TypeScript, Node, gehostet auf Fly.io

#### Links

[Live-App](https://rs-de-clockout.fly.dev) · [Quellcode auf GitHub](https://github.com/rs-de/clockout)
