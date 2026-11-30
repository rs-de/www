## Drei Apps, ein Framework und KI-Agenten, die erst fragen mussten

2023 ließ ich GitHub Copilot Chat [eine leere TypeScript-Datei füllen](/de/blog/artificial-intelligence-developer-support). 2026 lasse ich drei Apps von Agenten bauen, ohne eine Zeile Code zu schreiben! Ein kurzer Einblick, was dabei gut lief und was nicht.

## Warum Remix 3

Ich bin ein großer Fan von Webstandards, und [Remix 3](https://remix.run) baut darauf auf. Wer `Request`, `Response`, `URL` und `FormData` kennt, kennt schon einen guten Teil davon. Dazu kommt:

- **HTML zuerst.** Der Server liefert fertiges HTML. JavaScript kommt nur dorthin, wo eine Seite es braucht.
- **Kein Build-Schritt.** Node führt das TypeScript über Remix direkt aus, auch in Produktion.
- **Vieles ist dabei.** Routing, Content Security Policy, Auslieferung der Assets und Datenbankzugriff stecken in einem Paket. Das spart Abhängigkeiten.

Die [Einkaufsliste](https://rs-de-shopping-list.fly.dev) (Juni 2026) und [ClockOut](https://rs-de-clockout.fly.dev) (Juli 2026) begannen noch mit einer Beta. Als im Oktober die stabile Version erschien, ließ ich meine Agenten beide Apps darauf umstellen und diese Website neu bauen, die vorher mit Next.js lief.

## Die Regeln

Freie Hand bekamen die Agenten nicht. Vier Regeln machten den Unterschied:

1. **Erst besprechen, dann committen.** Ein Agent schlägt einen Schritt vor und zeigt das Ergebnis. Nichts wird committet, bevor ich zustimme, und jedes Release mache ich selbst.
2. **Das Warum aufschreiben.** Der Grund für eine Änderung steht in der Commit-Nachricht, dauerhafte Entscheidungen in der Datei, die die Agenten zuerst lesen. So muss später niemand raten, auch kein Agent.
3. **Die installierte Doku lesen.** Modelle kennen viel Code für React und ältere Remix-Versionen. Das Startprojekt von Remix 3 enthält einen Skill für Agenten, und die Doku wird mit dem Paket installiert. Agenten schlagen in der Version nach, mit der sie arbeiten, statt sich zu erinnern.
4. **Zeigen statt behaupten.** „Fertig“ zählt erst, wenn die Prüfungen grün sind: Typprüfung, Linter, Unit-Tests, Browsertests mit Playwright und Mindestwerte für Lighthouse.

## Was gut lief

- **Der Neubau dieser Website** dauerte vom ersten Commit bis zur Veröffentlichung weniger als einen Tag, als 1:1-Umsetzung mit denselben Adressen. Sie liefert kein JavaScript an den Browser.
- **Weglassen.** Die Einkaufsliste nutzt statt Prisma und libSQL das in Node eingebaute SQLite und kommt jetzt mit 2 Laufzeit-Abhängigkeiten aus. In der alten Version waren es 34.
- **Langweiliges wird erledigt.** Sicherheits-Header, Ratenbegrenzung, alte Daten löschen, Übersetzungen, Kontraste, kleine Bildschirme: alles, was man gern aufschiebt.
- **Ein Fehlerbericht fürs Framework.** Bei den Routen dieser Website sind wir auf einen Fall gestoßen, in dem Remix Adressen erzeugt, die zur eigenen Route nicht passen. Daraus wurden ein kleines Beispiel und ein [Fehlerbericht](https://github.com/remix-run/remix/issues/12476).

## Was schiefging, und was ich daraus mitnehme

- **Überzeugend, aber veraltet.** Eine Projektbeschreibung entstand aus einer alten README statt aus dem Code. Sie las sich gut und war falsch. *Texte gegen den Code prüfen oder jemanden fragen, der die App kennt.*
- **Tests grün, Funktion kaputt.** Beide Apps sollten sich unbemerkt im Hintergrund aktualisieren. Das Neuladen fand aber nie wirklich statt: Remix fing es ab, und der alte Code lief weiter. *Tests prüfen nur, woran jemand denkt. Die eigene App selbst benutzen.*
- **Zu schlau.** Ein Agent fing an, einen Sync-Konflikt in ClockOut mit mehr Logik zu lösen. Ich stoppte ihn: Die nächste Änderung des Nutzers sendet die Daten, und die letzte Speicherung gewinnt. *Fragen, ob das Problem den Code wert ist.*
- **Mehr Zugriff als gedacht.** Ein Browsertest wollte plötzlich an den Schlüsselbund meines Macs. Ich lehnte ab, und der Agent benutzte diesen Browser für die App nicht mehr. *Ohne Sandbox läuft, was ein Agent startet, mit den eigenen Rechten auf dem eigenen Rechner. Abfragen also lesen, bevor man klickt.*

## Wer entscheidet?

Die Agenten waren schnell, und sie waren gründlich, wenn man es verlangte. Sie wussten aber nicht, welches Problem sich zu lösen lohnt, welcher Text stimmt und wann Schluss ist. Das waren meine Entscheidungen, und treffen konnte ich sie nur, weil ich wusste, was gebaut wird und wie es funktioniert.

Es scheint immer unwichtiger zu werden, *wie* etwas genau funktioniert. Wie sieht die Zukunft von Software aus, wenn die meisten das Gefühl bekommen, nicht mehr wissen zu müssen, wie sie wirklich funktioniert? Noch will ich es wissen.

*Mit KI erstellt, von mir geprüft und angepasst.*
