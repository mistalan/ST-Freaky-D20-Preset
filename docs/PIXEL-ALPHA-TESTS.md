# Pixel · Alpha 1 · Abschlussprüfung

[Anleitung](PIXEL-ALPHA.md) · [Frühere Spielprüfung](PIXEL-PRUEFUNG.md) · [English](#english)

**25. Dezember 2026** · Vexa v1.0 als Basis · SillyTavern 1.20.1 · Einzelchat · synthetische Szenen

**Ergebnis.** Die Datei lässt sich samt Preset-Regex importieren. Für kurze Abenteuer geeignet. Zeit, Figurenwissen und Beweise brauchen bei wichtigen Wendungen eine Kontrolle. Der Start mit einer Persona und einer Karte ist der geprüfte Weg.

## Was tatsächlich geprüft wurde

| Bereich | Beobachtung |
|---|---|
| Import | Alle 69 Positionen und 156 mitgelieferten Regex gespeichert. Nach Neuladen und Neustart weiter aktiv, 155 Regeln eingeschaltet. Je eine Fotokarte auf Deutsch und Englisch mit der ersten Nachricht geprüft. |
| Anfragen | Normal, Swipe, Regenerate, Continue, Quiet und Impersonate über den lokalen ST-Client. Ein lokaler Testdienst zeichnete die ausgehenden Nachrichten auf. In sechs Beispielen kamen die vorbereiteten Würfel in der richtigen Reihenfolge an. Die 102 lokal erzeugten Szenenvarianten sind Eingabeprüfungen. |
| Spiel | 30 neue Antworten von `yetalabs/kimi-k3.1-pro-abliterated`. 18 Spielzüge mit den erwarteten Zustandsabschnitten, davon einer mit Atlas aus. 12 reine OOC-Antworten ohne Zustandsblock. Ein zusätzlicher Versuch endete mit HTTP 502. Identische Eingabe erneut gesendet. |
| Anzeige | Dieselben 30 Antworten in 320, 390 und 1.440 Pixel breiten Ansichten. 54 eingeklappte Konsolen mit Spoilerwarnung, 36 Ansichten ohne Konsole wie erwartet. Zwei fehlerhafte Detailkarten nach der ersten Anzeige korrigiert und alle 90 Ansichten erneut geprüft. |
| Archiv | 823 ältere Ausgaben aus unterschiedlichen Entwicklungsständen auf denselben drei Breiten. In drei alten Antworten fehlte der Spielstand ganz oder teilweise. In 36 weiteren Archivantworten meldete der Detailvergleich weniger Karten oder Einträge als Rohmarker. Dazu gehören mehrdeutige oder fehlende Felder. Diese Fälle bleiben Prüfhinweise. Keine der 30 neuen Antworten hatte nach der Korrektur einen solchen Hinweis. |
| Stimmen und Steuerung | 16 Farben in je zehn Varianten. Keine abweichende Schriftgröße bei den geprüften Dialogen mit 14 und 21 Pixel Grundgröße. Geräusche dürfen größer sein. Alle 17 Konsolenreiter im Test einzeln geöffnet. |
| Zusatzfunktionen | Neun lokale Anfragen mit zwei Quick Replies. 16 separate Kimi-Antworten für zwei Fassungen der Andenken-Hilfe. Keine dieser Antworten zählt zu den 30 Spiel- und OOC-Antworten. |

**Reproduzierbarkeit.** Modellläufe mit Temperatur 1, niedriger Reasoning-Einstellung und höchstens 12.288 Ausgabetokens, ohne Streaming. Die Anfragen kamen aus dem isolierten ST-Aufbau, der Versand erfolgte getrennt über das NanoGPT-Abo. In der Spielserie meldete der Anbieter 778.101 Eingabe- und 67.342 Ausgabetokens. Gleiche Modellvorlage beim letzten Darstellungsfix. Geändert wurden ausschließlich die beiden reinen Anzeigeregeln 15 und 67. Die Werte der betroffenen Figuren- und Gedankenkarte waren bereits vorhanden. Die neue Erkennung akzeptiert einen falschen Abschluss vor dem Bewegungsfeld und ein abgekürztes fünftes Antwortfeld. Fehlende Antworten werden weiterhin nicht ergänzt.

## Was im Spiel auffiel

- **Umweg mit Wirkung.** Ein Hausmeister gab den Schlüssel gegen einen gültigen Leseschein heraus. Er hatte die Rückgabe des Bands nicht gesehen und blieb bei dieser Aussage. Der Fall war nach zwei Zügen noch offen. In einer eigenen Probe wurde eine abgelehnte Nebenhandlung als beendet markiert und der Hauptfall blieb aktiv.
- **Zeit und Stimme.** Aus 17:59:48 Uhr wurden nach sechs und weiteren drei Sekunden 17:59:54 und 17:59:57. Im zweiten Zug blieb eine telepathische Zeile sprachlich unvollständig. In einer anderen Szene mischten sich fremde Schriftzeichen in den deutschen Text. Solche Sätze neu generieren. In einer ruhigen Szene schwieg die Begleitfigur, während der Text der Spielfigur eine kleine Bewegung zuschrieb.
- **Wer weiß was?** Die beiden Knoten und ein korrigierter Rückruf um 18:15 Uhr stimmten. Ohne Angabe zu Miros Absicht stellte Pixel eine Deutung als sicher dar. Mit einem ausdrücklichen Vermerk über die Wissenslücke ließ sie die Absicht offen. Die Wahrheit über ein Ereignis und die Interpretation einer Figur getrennt führen.
- **OOC ist kein Geheimfach.** Drei erste Proben und anschließend neun kontrollierte Anfragen. In allen zwölf blieb die Identität geschützt. In einer Vorprobe verriet das Modell die Beweisanforderungen. Im kontrollierten Vergleich enthielt jede von drei Fassungen dieselbe öffentliche Frage. Mit offenem Prüfweg erwähnte eine Antwort das Archiv. Trotz `<locked>` verriet eine von drei Antworten die genauen Beweise. Ohne diese Angaben im Eingang tauchten sie in keinem der drei Versuche auf. Die kleinen Zahlen ergeben keine belastbare Erfolgsquote.
- **Gezielte Freigabe.** Bei den [zwei Schaltflächen](PIXEL-QUICK-REPLIES.md) blieben eine bloße Behauptung und ein zu früher Einbau wirkungslos. Die zweite SMS erschien nach dem Einbau in der nächsten normalen Anfrage. Chatwechsel und Quiet wurden getrennt geprüft. Freitext wird damit nicht automatisch bewertet.
- **Memory Books 9.6.1.** Beide [optionalen Vorlagen](../extras/memory-books/) wurden mit der Importlogik der Erweiterung und einem Speicher im Arbeitsspeicher geprüft. Vier aufeinanderfolgende Aktualisierungen pro Sprache. Die letzte Fassung erhielt vier Gaben, eine Reparatur und eine Materialkorrektur. Die englische Liste behielt außerdem einen entbehrlichen Handgriff. Eine verworfene Antwort erreichte den Tracker nicht. Bereits gespeicherte Fehler verschwinden dadurch nicht automatisch.
- **Ausgangsfilter.** 712 ältere Ausgaben mit erkennbarem Blockanfang, je vollständig und an zwei Stellen gekürzt, jeweils mit einer nummerierten und einer unnummerierten Folgemeldung. In allen 4.272 Varianten blieben Szene und Folgemeldung erhalten. Mehrdeutige Sprecherzeilen und fehlende Startmarker bleiben Grenzen.

Die [frühere Prüfung](PIXEL-PRUEFUNG.md) enthält den Modellvergleich und Langzeitproben. Die Abschlussrunde wiederholte weder eine komplette Staffel noch den Gemini-Vergleich. Private Chats, Zugangsdaten, Modellantworten und unveröffentlichte Episodenlösungen sind im Download nicht enthalten.

## English

**Pixel Alpha 1, 25 December 2026.** The preset passed import, reload and restart in an isolated SillyTavern 1.20.1 profile. All 69 ordered entries and 156 embedded regex scripts were saved, with 155 scripts enabled. Both optional character cards passed first-message checks. Six generation modes were exercised using a local endpoint. The 102 generated scene fixtures test input preparation.

The final model pass used synthetic prompts and `yetalabs/kimi-k3.1-pro-abliterated` via NanoGPT. It returned 18 structured play responses and 12 OOC answers without state. One additional HTTP 502 request was retried with the same input. We replayed the 30 responses at 320, 390 and 1,440 pixels after adjusting two display-only patterns for malformed but recoverable fields. All expected panels opened. Of 823 older outputs, three lacked some or all of their expected state. In 36 other archived outputs, a separate check found fewer cards or entries than raw markers, including ambiguous or missing fields. These flags remain open. None of the 30 new outputs had this flag after the fix. All 17 tabs and 160 voice variants at two font sizes were checked separately.

The caretaker could offer access without becoming a witness. A declined side activity left the case open. The clock advanced by six seconds and then three, as requested. Two replies still had damaged dialogue. A character guessed a motive when uncertainty was implicit. The same character acknowledged uncertainty when it was explicit.

**Keep critical evidence out of the request.** Across twelve OOC responses the protected identity stayed hidden. The proof requirements leaked once in the preliminary run and once in three controlled attempts with a lock tag. In three attempts where the requirements were absent, none disclosed them. These are small examples. The [Quick Reply test](PIXEL-QUICK-REPLIES.md#english) checks the outgoing request directly.

[Memory Books](../extras/memory-books/#english) was tested separately using local extension functions, an in-memory book and 16 model replies across two tracker versions. The final version retained four gifts, a repair and a corrected material in both languages. A rejected swipe was omitted from the source. The optional filter preserved the following message in 4,272 archive variants. Review generated memories before trusting them. Gemini and the long-history tests belong to the [earlier comparison](PIXEL-PRUEFUNG.md#english).

## Offline checks

Run from the root of the `sfw` branch with Node.js. These commands do not call a model or access a SillyTavern profile.

```sh
node tools/build-pixel-alpha.mjs --check
node tools/check-preset.mjs
node tools/check-preset.mjs presets/Vexa-Pixel-Alpha.json
node tools/check-memory-books.mjs
node tools/scene-probes.mjs arc goal
```

SHA-256 · `Vexa-Pixel-Alpha.json`

```text
90a5fe4a5ba7dad2061b2533321e20cb9ddebfb085a35b9c2e447a502db4326e
```
