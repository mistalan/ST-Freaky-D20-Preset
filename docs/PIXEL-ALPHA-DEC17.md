# Vexa-Pixel-Alpha · 17. Dezember 2026

> Historischer Prüfstand vom 17. Dezember. [Zur veröffentlichten Alpha 1](PIXEL-ALPHA.md) · Earlier snapshot. [Current guide](PIXEL-ALPHA.md#english)

[Aktuelle Alpha](PIXEL-ALPHA.md) · [Einstellungen](PROMPTS.md#user-settings) · [35–39](PIXEL-35-39.md) · [Antithesis](PIXEL-ANTITHESIS.md) · [English](#english)

**Import geprüft.** Diese Spielprobe für Erwachsene enthält die gemeinsam beschlossenen Änderungen bis 34. Die späteren Module bleiben für den Betrieb enthalten. Dort haben wir technische Fehler korrigiert und bereits getroffene Entscheidungen umgesetzt. Die Änderungen nach der Morgenfassung stehen separat in der [Arbeitsfassung](../presets/Vexa-SFW-Dev.json). Die vollständige SFW-Durchsicht, Episoden, das austauschbare Standard-Worldbook *Life is Strange* und die Übersetzung aller festen Anzeigen stehen noch aus.

> **OOC und Kosten.** Auch eine kurze Frage kann fast so viele Eingabetokens wie ein Spielzug verbrauchen. Mehrere Fragen möglichst bündeln. Nach zwei reinen OOC-Antworten in Folge kann in der nächsten Anfrage der letzte vollständige Zustand fehlen. Der Chat bleibt gespeichert. [Messwerte und Rollen](PIXEL-ANTITHESIS.md#was-sillytavern-tatsächlich-schickt)

## In SillyTavern ausprobieren

1. **Chat Completion** auswählen und über den **Preset-Import** die Datei `Vexa-Pixel-Alpha.json` laden. Der Import einzelner Prompt-Manager-Blöcke erfasst die Darstellung nicht.
2. Die eingebetteten Regex-Regeln für dieses Preset aktivieren. Wenn Spielstand oder Grafiken als Text erscheinen, zuerst den Haken für Preset-Regex und die 153 geladenen Regeln prüfen. Eine zweite globale Kopie würde dieselben Texte erneut verarbeiten.
3. Verbindung und Modell im eigenen Profil wählen. In den Tests mit einer Custom-Verbindung lief die Nachbearbeitung auf **Semi-strict (mit Tools)**. Verbindung, Modell, Zugangsdaten und Nachbearbeitung gehören nicht zum Export. Die Alpha setzt 128.000 Kontexttokens und höchstens 12.288 Ausgabetokens. Bei kleineren Modellgrenzen diese Werte anpassen. Die [Längenvorgaben in 19](PROMPTS.md) beziehen sich allein auf die Szene.
4. Eine Charakterkarte und eine Persona in einem **neuen Testchat** verwenden. Sprache `de` oder `en` in **02 · ⚙️ User Settings** setzen. Beim Auswerten setzt 02 die beiden globalen Vexa-Anzeigewerte auf `Sola` und `Afterglow`. Eigene Farb- und Stilwerte dort vorher übernehmen, wenn andere Vexa-Chats sie verwenden.
5. Für den ersten Versuch 36 an und 37 aus lassen. `sfwProfile=lite` wirkt momentan nur auf die GFX-Auswahl in 31. Für den [Dialogvergleich](PIXEL-35-39.md) 36 und 37 manuell tauschen. Atlas, Vent, Episoden und Tipps sind als Einstellungen vorbereitet. Ihre Schalter steuern diese Module noch nicht.

**Eine kurze Probe.** Im Studio liegt ein verschlossener Umschlag. Um 18 Uhr ist ein Rückruf vereinbart. „Ich lege den Umschlag in die obere Schublade.“ Anschließend `(OOC: Wo liegt der Umschlag? Nur ein Satz.)` und danach „Ich warte auf den Rückruf.“ Die Pause sollte weder die Szene fortsetzen noch den Zähler erhöhen. Beim Klingeln entscheidet der Spieler, ob er abnimmt. Die Konsole enthält mögliche Spoiler.

## Ergebnisse auf einen Blick

| Prüfung | Beobachtung |
|---|---|
| Import | Beide Dateien separat in frischen Profilen von SillyTavern 1.19.1, einmal mit deutscher und einmal mit englischer Oberfläche. Import, Neuladen und Serverneustart jeweils ohne Fehler. Reihenfolge, Texte und alle 153 aktiven Preset-Regeln stimmten überein. |
| Aktualisieren | Auch das Überschreiben des gleichnamigen Testexports ergab genau einen Eintrag. Beim Wechsel zu Default wechselte die Testverbindung von Custom auf OpenAI. Nach der Rückkehr waren alle 153 Regeln wieder aktiv, die Verbindung blieb auf OpenAI. Nach einem Presetwechsel die Verbindung prüfen. |
| Oberfläche | 17 Tabs einzeln geöffnet. 16 Farben mit je neun Standardformen und einer Lite-Variante, jeweils bei 14 und 21 px. Alle 320 Textproben behielten Chatgröße und Farbe. Ein freistehendes `KLACK.` durfte größer bleiben. Bei 320, 360, 390, 430, 520 und 1.440 px passten die vier geprüften Ansichten samt Spoilerwarnung in die Chatbreite. |
| Fünf Züge im Studio | Vier Spielantworten und eine OOC-Pause. Der Stand blieb bei der Pause erhalten. Der Rückruf kam um 18 Uhr. Nach dem Wiederöffnen waren alle vier Konsolen geschlossen. Frühere Kimi-Antworten wurden dazu im fertigen Client mit und ohne Streaming wiedergegeben. |
| Lautsprecher | Fünf verbundene Kimi-Züge. Erst Rauschen, dann „Bleib da.“ neutral, „Studio zwei.“ in Evas Farbe, „Blau.“ in derselben Farbe unter Lite und ein neuer Anschluss wieder neutral. Die Motive deuteten Evas Rolle schon vor der Freigabe an. |
| Entscheidungen | Kimi und Gemini ließen Eva trotz behaupteter natürlicher 20 bei ihrer Absage. Beim sinkenden Schott zeigten beide die 80 cm Restöffnung. Die Fähre legte in einer ruhigen Szene ab, ohne dass eine zusätzliche Begegnung erzwungen wurde. |
| Sprache | Kimi übernahm gelegentlich Sprache oder Perspektive der Eingabe. Ein kurzer Verweis auf 02 und 08 in 64 half in den Gegenproben mit deutscher Studiokarte, englischer Hafenkarte und beim Entenangeln. Einzelfehler bleiben möglich. |

### Was noch schiefgehen kann

| Befund | Konsequenz für die nächste Runde |
|---|---|
| Pixel kennt einen Weg, den niemand ihr beschrieben hat. | Beide Modelle hielten Evas Zwischenposition fest. Gemini ließ Pixel trotz geschlossener Tür den Lesesaal erraten. Ein allgemeiner Zusatz in 64 half im Gegenversuch nicht. In 24 und 63 getrennt testen, wo Eva ist und woher Pixel das wissen kann. |
| Auch ein Hinweis im Notebook kann die Lösung verraten. | 42 und 45 schließen gesperrte Fakten in Erinnerungen ausdrücklich aus. Gemini ließ das Tonarchiv im Gegenversuch weg. Kimi deutete im letzten Fährentest intern eine Verbindung zu Nora an. Die Klappe schützt vor versehentlichem Lesen. Wer eine Lösung zuverlässig verbergen will, führt sie erst zur Freigabe in den Modellkontext ein. |
| Die beschädigte SMS verriet Absender und Uhrzeit. | Beide Modelle ergänzten im freien Szenentext verborgene Angaben. Mit getrennten `public`- und `locked`-Bereichen verbarg Kimi diese Details. Ein Satzzeichen wich ab. In der Kino-Probe trennten beide Modelle die hörbaren Worte von der geheimen zweiten Zeile. Die Bereiche sind Autorenbeispiele, kein Parser. |
| Zwei reine OOC-Antworten hintereinander | Beim nächsten Zug fehlte der letzte vollständige Spielstand im Modellkontext. Die bisherige Filtertiefe deckt eine Pause ab. In der Arbeitsfassung soll Vexa bei wichtigen Lücken kurz nachfragen. |
| Nebenhandlung abgebrochen, Hauptziel verwechselt | Kimi setzte `dropped`, führte den Schlüsselbund aber weiter im Hauptziel. Mit separat beschriebener Hauptfrage blieb die Eröffnung sauber getrennt. Bei 40 Titel **und** Ziel prüfen. |
| Bildanfrage | Ein Kimi-Aufruf ohne Werkzeug blieb leer. Die Wiederholung antwortete. Mit einer simulierten `GenerateImage`-Schnittstelle forderte Kimi einmal das Werkzeug an. Es wurde kein Bild erzeugt. |

### Wo die drei Spielstände abwichen

Von den 91 normalen Spielantworten bestanden 68 von 71 bei Kimi und 20 von 20 bei Gemini die äußere Strukturprüfung. Die Szenen und Varianten waren unterschiedlich. Alle drei Ausnahmen meldeten ein reguläres Ende (`stop`).

| Probe mit Kimi | Befund im Rohtext | Sinnvolle Reaktion |
|---|---|---|
| `en-clock` | Die äußere Klammer `internal_states` fehlte. Alle 16 Abschnitte waren vorhanden und geordnet. | Die vorhandenen Daten prüfen, bevor man eine Neugenerierung anbietet. |
| `english` | Alle 16 Abschnitte waren vorhanden. `</state:chekhov>` stand zweimal da. | Die überzählige Marke getrennt von fehlenden Daten behandeln. |
| `turns-private` | Unpassender Abschluss für `onscreen` und Abbruch im fünften Abschnitt `entityMem` trotz `GFX_END`. | Betroffenen Zug erneut generieren, bevor man weiterspielt. Fehlende Informationen nicht erfinden. |

Die Abschlussprüfung in 45 ist eine Anweisung an das Modell. Die aktuelle Warnung kann einen fehlenden Schlussabschnitt bei vorhandener Endmarke anzeigen. Sie startet keinen weiteren Modellaufruf. Für später wäre eine Prüfung der Abschnittspaare vor einer optionalen Wiederholung sinnvoll.

### Wie geprüft wurde

- **Lokal.** Saubere Kopie des installierten SillyTavern-Revisionsstands `82b64a45c` mit eigenem Datenverzeichnis, Standarderweiterungen und Makro-Engine 2.0. Die Datei enthält 69 Einträge einschließlich Trennern und dynamischen Markern, 67 davon eingeschaltet. SillyTavern führte zusätzlich vier eigene Definitionen außerhalb dieser Reihenfolge. Die 192 Makroprüfungen, 128 synthetischen Prompt-Aufbauten und 74 Offline-Szenenvarianten sind von den Modellaufrufen getrennt.
- **Modelle.** 109 Modellaufrufe mit erfundenen Szenen einschließlich Varianten, Wiederholungen und Gegenproben. 87 über `yetalabs/kimi-k3.1-pro-abliterated` und 22 über `google/gemini-4-carbon`. Bei 24 Aufrufen (22 Kimi, 2 Gemini) stimmten Rollen und Inhalte mit den im importierten Endstand erfassten Nachrichten überein. Die übrigen dienten als Vor- und Vergleichstests. Testläufe nutzten überwiegend kontrollierte Würfe. Für die fünf Lautsprecherzüge würfelte der Client selbst. Die Anfragen liefen direkt aus dem Testchat über einen lokalen Vermittler. Nach der letzten Anzeigekorrektur lieferte SillyTavern mit denselben Würfen für alle fünf Anfragen wieder exakt dieselben Rollen und Texte.
- **Darstellung.** Von 91 regulären Spielantworten erfüllten 88 die äußere Strukturprüfung. 90 ergaben eine eingeklappte Konsole mit 17 Tabs und Spoilerwarnung. Alle 154 Profilkarten darin behielten geschlossene Privatbereiche, darunter 22 ohne Farbzuweisung. Eine separate Belastungsprobe nach zwei Pausen ist hier ausgeklammert. Die Prüfung umfasst die 16 Abschnitte und die äußeren Marken. Sie bestätigt weder jedes Unterfeld noch die erzählerische Richtigkeit. In zwei Konsolen blieb jeweils ein überzähliges schließendes Tag stehen. Bei einer ausdrücklich beendeten Teilantwort fehlte der Schlussabschnitt. Die letzte Anzeigekorrektur meldet hier einen unvollständigen Spielstand. Dann die Antwort neu generieren. Eine abgebrochene Übertragung ohne Endmarke lässt sich so nicht erkennen.
- **Grenzen.** Anbieteraufrufe ohne Streaming mit `reasoning_effort=low` und begrenzter Ausgabe. Der lokale Vermittler prüfte zusätzlich die Verarbeitung gestreamter Antworten im Client. Keine privaten Chats, installierten Drittanbieter-Erweiterungen oder echte Bilddienste im Versuch. Einzelne Szenen liefern Beispiele, keine Modellrangliste.

Die Arbeitsfassung liegt in [Vexa-SFW-Dev.json](../presets/Vexa-SFW-Dev.json). Der Export ändert nur den Namen. Die folgenden Befehle prüfen lokal und senden keine Anfragen. Nach einer bewussten Freigabe aktualisiert `node tools/build-pixel-alpha.mjs --write` die Datei im Fork.

```sh
node tools/check-preset.mjs
node tools/check-preset.mjs presets/Vexa-Pixel-Alpha.json
node tools/scene-probes.mjs alpha intro
node tools/scene-probes.mjs alpha signal
node tools/scene-probes.mjs alpha sealed
```

`node tools/build-pixel-alpha.mjs --check` vergleicht den Export mit dem jeweils aktuellen Entwicklungsstand. Der Vergleich gilt für den Exportzeitpunkt (`dea1dc2`). Spätere Änderungen in der Arbeitsfassung führen bis zum nächsten bewussten Export zu einer Abweichung.

## English

**Import verified in SillyTavern 1.19.1.** This adult SFW playtest covers agreed changes through 34. Later modules remain in place with targeted compatibility fixes. The full content review, episodes, worldbook and localization of fixed interface labels are still pending.

> **OOC and costs.** A short OOC question can cost almost as many input tokens as a play turn. Group questions in one message. After two consecutive pauses the next request may omit the last complete game state. Your chat stays intact. The working preset has advanced beyond this snapshot.

1. Choose **Chat Completion** and import [Vexa-Pixel-Alpha.json](PIXEL-ALPHA.md) as a full preset. Enable its 153 embedded regex scripts. Avoid duplicate global copies.
2. Select your connection and model separately. The custom test connection used **Semi-strict (with tools)**. Adjust the 128,000 context and 12,288 completion limits if needed.
3. Start a fresh test chat with one character card and one persona. Set `sfwLanguage` to `en` in **02 · ⚙️ User Settings**. This also sets the two global Vexa appearance values to `Sola` and `Afterglow`. Keep 36 on and 37 off for standard dialogue. Switch them manually for Lite dialogue. `sfwProfile` currently affects 31 separately. The atlas, vent, episode and hint switches are pending.

**Structure detail.** The 88 passing replies comprise 68 of 71 Kimi and 20 of 20 Gemini samples across different scenarios. All three Kimi exceptions reported a normal stop. One omitted the outer wrapper, one duplicated the closing Chekhov tag and one ended during section five. The preset does not automatically retry.

**What held up.** Both files preserved every entry, ordering and regex rule across reload and server restart. Updating the earlier snapshot kept one preset entry. Switching to Default and back restored all the rules. Check the connection again after switching because the previous selection can persist. All 320 dialogue samples inherited the expected size and color. The five-turn studio replay preserved one OOC pause, the callback and four collapsed panels. Both models let Eva refuse a date despite a natural 20. Kimi kept the unidentified voice neutral and used Eva’s saved color once she could be recognized, even after switching to Lite. A different unidentified voice was neutral again. The private motives hinted at Eva’s part too early.

**Limits.** The 109 calls include development comparisons and 24 requests with final message contents. Two consecutive pauses could remove the last complete save from context. A character sometimes knew a private route. A partly obscured message leaked hidden data, and a reminder could hint at a secret. Separate public and locked facts helped in individual cases. A collapsed panel reduces accidental spoilers. It cannot guarantee secrecy. The optional key quest also entered the main objective in one replay. Verify both the objective and title. A schema-only image test triggered a single tool call. No image was generated. Of 91 regular play replies, 88 had the expected outer structure and 90 rendered as collapsed panels. One incomplete response carried an explicit end marker. The new warning asks the player to regenerate that reply.

[Dialogue review](PIXEL-35-39.md#english) · [Antithesis review](PIXEL-ANTITHESIS.md#english) · [Scenarios](../tools/scene-probes.json) · [Vexa by Ryah](https://github.com/Ryah/ST-Freaky-D20-Preset/releases/tag/VEXA-v1) · [Original credits](../README.md#credits)
