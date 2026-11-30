import type { Handle } from "remix/component"

import type { Lang } from "../../utils/i18n.ts"

// The legal pages exist in German only (the legally relevant version); on
// /en they keep lang="de" so screen readers pronounce them correctly.

export interface LegalPageProps {
	lang: Lang
}

export function ImprintPage(handle: Handle<LegalPageProps>) {
	return () => (
		<div
			class="prose legal"
			lang={handle.props.lang === "de" ? undefined : "de"}
		>
			<h1>Impressum</h1>
			<p>
				Jochen Probst
				<br />
				Rushsoft
				<br />
				Hölderlinstr. 38
				<br />
				72108 Ergenzingen
			</p>
			<p>
				Tel.: +49 151 20783455
				<br />
				E-Mail: contact@rushsoft.de
				<br />
			</p>
			<p>Umsatzsteuer-Identifikationsnummer: DE361183565</p>
			<p>
				Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer
				Verbraucherschlichtungsstelle weder verpflichtet noch bereit.
			</p>
		</div>
	)
}

export function PrivacyPage(handle: Handle<LegalPageProps>) {
	return () => (
		<div
			class="prose legal"
			lang={handle.props.lang === "de" ? undefined : "de"}
		>
			<h1>Datenschutzerklärung</h1>

			<h2>1) Verantwortlicher und Geltungsbereich</h2>

			<p>
				<b>1.1</b>&nbsp;Verantwortlicher für die Datenverarbeitung im Sinne der
				Datenschutz-Grundverordnung (DSGVO) ist Jochen Probst, Rushsoft,
				Hölderlinstr. 38, 72108 Ergenzingen, Deutschland, Tel.: +49 151
				20783455, E-Mail: contact@rushsoft.de.
			</p>

			<p>
				<b>1.2</b>&nbsp;Diese Erklärung gilt für die Website www.rushsoft.de und
				für die Web-Apps „ClockOut“ (rs-de-clockout.fly.dev) und „Einkaufsliste“
				(rs-de-shopping-list.fly.dev). Personenbezogene Daten sind alle Daten,
				mit denen Sie persönlich identifiziert werden können.
			</p>

			<p>
				<b>1.3</b>&nbsp;Website und Apps verwenden keine Cookies, keine Analyse-
				oder Werbedienste und binden keine Inhalte von Drittanbietern ein. Es
				gibt keine Benutzerkonten.
			</p>

			<h2>2) Aufruf der Website und der Apps (Hosting)</h2>

			<p>
				<b>2.1</b>&nbsp;Website und Apps werden auf Servern der Fly.io, Inc.,
				2261 Market Street #4990, San Francisco, CA 94114, USA betrieben. Die
				Server, auf denen die Anwendungen laufen, stehen in Paris (Website) und
				Frankfurt am Main (Apps). Ihr Aufruf kann zunächst einen anderen, Ihnen
				näheren Standort von Fly.io erreichen und wird von dort weitergeleitet.
			</p>

			<p>
				<b>2.2</b>&nbsp;Beim Aufruf übermittelt Ihr Browser technisch notwendige
				Daten: IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, Browser
				und Betriebssystem, bevorzugte Sprache sowie gegebenenfalls die Seite,
				von der Sie kommen. Ohne diese Daten kann die Seite nicht ausgeliefert
				werden. Die bevorzugte Sprache wird verwendet, um die Seite auf Deutsch
				oder Englisch anzuzeigen.
			</p>

			<p>
				<b>2.3</b>&nbsp;Unsere Anwendungen führen keine Zugriffsprotokolle. Nur
				bei technischen Fehlern wird eine Fehlermeldung protokolliert, bei der
				Website zusammen mit der aufgerufenen Adresse. Ausgaben unserer
				Anwendungen hält Fly.io nach eigenen Angaben 7 Tage durchsuchbar vor.
				Fly.io kann beim Betrieb darüber hinaus Verbindungsdaten verarbeiten;
				Einzelheiten stehen in der Datenschutzerklärung von Fly.io (siehe 2.6).
			</p>

			<p>
				<b>2.4</b>&nbsp;Die Verbindung zwischen Ihrem Browser und Fly.io ist mit
				TLS verschlüsselt. Fly.io beendet diese Verschlüsselung auf seinen
				Servern und leitet die Anfrage über sein internes, verschlüsseltes Netz
				an die Anwendung weiter. Fly.io kann die übertragenen Inhalte daher
				technisch verarbeiten.
			</p>

			<p>
				<b>2.5</b>&nbsp;Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser
				berechtigtes Interesse ist der sichere und zuverlässige Betrieb der
				Website und der Apps.
			</p>

			<p>
				<b>2.6</b>&nbsp;Fly.io verarbeitet die Daten in unserem Auftrag (Art. 28
				DSGVO). Dabei kann eine Übermittlung in die USA stattfinden. Fly.io ist
				nach dem EU-U.S. Data Privacy Framework zertifiziert (
				<a
					href="https://www.dataprivacyframework.gov/list"
					target="_blank"
					rel="noopener noreferrer"
				>
					https://www.dataprivacyframework.gov/list
				</a>
				); Grundlage der Übermittlung ist der zugehörige
				Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). Zusätzlich
				sind mit Fly.io die Standardvertragsklauseln der EU-Kommission
				vereinbart (Art. 46 Abs. 2 lit. c DSGVO). Informationen:{" "}
				<a
					href="https://fly.io/legal/privacy-policy/"
					target="_blank"
					rel="noopener noreferrer"
				>
					https://fly.io/legal/privacy-policy/
				</a>
				, Unterauftragnehmer:{" "}
				<a
					href="https://fly.io/legal/sub-processors/"
					target="_blank"
					rel="noopener noreferrer"
				>
					https://fly.io/legal/sub-processors/
				</a>
				.
			</p>

			<h2>3) App „ClockOut“</h2>

			<p>
				<b>3.1</b>&nbsp;Ihre Arbeitszeiten, Buchungen und Einstellungen werden
				in Ihrem Browser gespeichert (IndexedDB). Damit Sie sie auf einem
				anderen Gerät oder nach dem Löschen des Browserspeichers
				wiederherstellen können, wird zusätzlich eine verschlüsselte Kopie auf
				dem Server gespeichert.
			</p>

			<p>
				<b>3.2</b>&nbsp;Die Verschlüsselung findet in Ihrem Browser statt, mit
				einem aus Ihrem Passwort abgeleiteten Schlüssel. Passwort und Schlüssel
				werden nicht an den Server übertragen. Auf dem Server liegen eine
				zufällige Kennung, die verschlüsselten Daten und die zum Entschlüsseln
				nötigen technischen Werte (Salt und Initialisierungsvektor) sowie der
				Zeitpunkt der letzten Nutzung.
			</p>

			<p>
				<b>3.3</b>&nbsp;Die Kopie auf dem Server wird gelöscht, wenn sie 12
				Monate lang weder gespeichert noch entsperrt wurde. Die Löschung erfolgt
				beim nächsten Aufräumlauf. Automatische Sicherungen des Servers bei
				Fly.io, die täglich entstehen, können gelöschte Daten noch bis zu 5 Tage
				enthalten. Die Daten in Ihrem Browser bleiben, bis Sie sie dort löschen.
			</p>

			<p>
				<b>3.4</b>&nbsp;Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser
				berechtigtes Interesse ist, Ihnen die von Ihnen genutzten Funktionen
				bereitzustellen und Daten nicht länger als nötig vorzuhalten.
			</p>

			<h2>4) App „Einkaufsliste“</h2>

			<p>
				<b>4.1</b>&nbsp;Eine Liste wird mit einer zufälligen Kennung, den
				Artikeln sowie Erstellungs- und Änderungszeitpunkt unverschlüsselt auf
				dem Server gespeichert und zusätzlich in Ihrem Browser (IndexedDB). Wer
				den Link kennt, kann die Liste lesen und ändern. Tragen Sie deshalb
				keine vertraulichen Angaben ein.
			</p>

			<p>
				<b>4.2</b>&nbsp;Listen, die 90 Tage lang nicht geändert wurden, werden
				beim nächsten Aufräumlauf gelöscht. Vor Änderungen an der Datenbank wird
				eine Sicherung angelegt, die nach 90 Tagen ebenfalls beim nächsten
				Aufräumlauf gelöscht wird; bis dahin kann sie bereits gelöschte Listen
				enthalten. Für die automatischen Sicherungen bei Fly.io gilt 3.3
				entsprechend.
			</p>

			<p>
				<b>4.3</b>&nbsp;Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser
				berechtigtes Interesse ist, Ihnen die von Ihnen genutzten Funktionen
				bereitzustellen und Daten nicht länger als nötig vorzuhalten.
			</p>

			<h2>5) Speicherung auf Ihrem Gerät (Apps)</h2>

			<p>
				Die Apps speichern auf Ihrem Gerät nur, was für ihre Funktion nötig ist:
				die Daten aus 3) und 4), bei ClockOut außerdem den nicht exportierbaren
				Schlüssel, Programmdateien für die Offline-Nutzung (Service Worker) und
				einzelne Einstellungen, etwa die zuletzt geöffnete Liste oder dass Sie
				den Hinweis zur Installation geschlossen oder „Installieren“ angetippt
				haben. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG. ClockOut kann Ihrem
				Browser anbieten, das Passwort in dessen Passwortspeicher abzulegen. Sie
				können alles über die Einstellungen Ihres Browsers löschen. Die Website
				www.rushsoft.de speichert nichts auf Ihrem Gerät, abgesehen vom üblichen
				Zwischenspeicher des Browsers.
			</p>

			<h2>6) Kontakt per E-Mail</h2>

			<p>
				Wenn Sie uns eine E-Mail schreiben, verarbeiten wir Ihre Angaben, um Ihr
				Anliegen zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO,
				bei Anfragen zu einem Vertrag auch Art. 6 Abs. 1 lit. b DSGVO. Wir
				löschen die Daten, wenn Ihr Anliegen abschließend geklärt ist und keine
				gesetzlichen Aufbewahrungspflichten bestehen. Unsere E-Mails verarbeitet
				die STRATO GmbH, Otto-Ostrowski-Straße 7, 10249 Berlin, in unserem
				Auftrag (Art. 28 DSGVO).
			</p>

			<h2>7) Freiwillige Unterstützung mit Wero</h2>

			<p>
				In den Apps gibt es einen Link und einen QR-Code, um uns freiwillig
				einen Betrag mit Wero zu senden. Der QR-Code liegt auf unserem Server.
				Erst wenn Sie den Link öffnen oder den Code scannen, überträgt Ihr Gerät
				Daten an den Anbieter von Wero, die EPI Company SE, De Lignestraat 13,
				1000 Brüssel, Belgien, und an dort eingebundene Dienstleister, zum
				Beispiel für die Cookie-Einwilligung; für die Verarbeitung dort gilt die
				Datenschutzerklärung des Anbieters (
				<a
					href="https://wero-wallet.eu/privacy-center"
					target="_blank"
					rel="noopener noreferrer"
				>
					https://wero-wallet.eu/privacy-center
				</a>
				). Die Zahlung führen Ihre Bank und unsere Bank aus. Unterlagen zu
				Zahlungseingängen bewahren wir so lange auf, wie es das Steuerrecht
				verlangt (Art. 6 Abs. 1 lit. c DSGVO, § 147 AO).
			</p>

			<h2>8) Links</h2>

			<p>
				Unsere Seiten verlinken auf andere Websites, zum Beispiel GitHub. Daten
				werden dorthin erst übertragen, wenn Sie einen Link anklicken.
			</p>

			<h2>9) Ihre Rechte</h2>

			<p>
				Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art.
				16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18),
				Unterrichtung (Art. 19) und Datenübertragbarkeit (Art. 20) sowie das
				Recht auf Beschwerde bei einer Aufsichtsbehörde (Art. 77), zum Beispiel
				beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit
				Baden-Württemberg.
			</p>

			<p>
				Da es keine Konten gibt, können wir gespeicherte Daten in den Apps nur
				anhand der Kennung in der Adresse Ihres Dokuments oder Ihrer Liste
				finden.
			</p>

			<p>
				<b>Widerspruchsrecht (Art. 21 DSGVO):</b> Wenn wir Ihre Daten aufgrund
				eines berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten,
				können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
				jederzeit widersprechen. Wir verarbeiten die Daten dann nicht mehr, es
				sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre
				Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung
				dient der Geltendmachung, Ausübung oder Verteidigung von
				Rechtsansprüchen.
			</p>

			<p>
				Sie sind nicht verpflichtet, Daten bereitzustellen. Ohne die Daten aus
				2.2 kann die Seite jedoch nicht angezeigt werden. Eine automatisierte
				Entscheidungsfindung findet nicht statt.
			</p>
		</div>
	)
}
