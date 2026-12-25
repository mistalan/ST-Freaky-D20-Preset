# Pixel · 35–39 · Wer spricht?

[Alpha und Kurztest](PIXEL-ALPHA-DEC17.md) · [IDs und Schalter](PROMPTS.md) · [Antithesis](PIXEL-ANTITHESIS.md) · [English](#english)

**Unsere Wahl** ist 36 als Standard. 37 bleibt manuell wählbar. Entscheidend für die Farbe ist der Moment, in dem die Spielfigur die Stimme erkennt. Vexa kann den Namen längst kennen.

## Ein Lautsprecher, drei Momente

| Moment | Was Alex wahrnimmt | Standard 36 | Vergleich 37 |
|---|---|---|---|
| Alex geht noch | Nur Rauschen | Keine Rede, keine Sprecherfarbe | Ebenso |
| Er bleibt stehen | Deutlich „Bleib da.“ Der Filter verdeckt die Identität. | `„Bleib da.“` | `„Bleib da.“` |
| Später fällt der Filter aus | Eva ist zweifelsfrei zu erkennen und spricht leise weiter. | `<marigold:whisper>„Jetzt.“</marigold:whisper>` | `<font color="#E69F00">„Jetzt.“</font>` |

Eva behält intern ihre Farbe. Die beiden ersten Zeilen dürfen kein visuelles Rätsel vorwegnehmen. Ein hörbarer Nachhall darf separat ausklingen. In einem anderen Kanal gilt die jeweilige Karte. Im Pixel-Test steht ihre gerichtete Nachricht an Alex zwischen einzelnen Backticks, zum Beispiel `` `Das war die Stimme von eben.` ``. Das ist keine universelle Telepathie-Schreibweise.

**Was der Test belegt.** Die Varianten mit und ohne Filter liefen als getrennte Szenen. Beide Modelle gaben Eva im erkannten Fall Marigold. Kimi behielt den Farbwert auch im Lite-Vergleich. Zusätzlich bekam Kimi dieselbe gespeicherte Szene mit der Nachfrage nach dem Raum. Mit 36 folgte „Studio zwei.“ in `marigold:echo`, mit 37 derselbe Satz in `<font color="#E69F00">`. Beide Folgestände bewahrten Evas Hexwert. In der [zusammenhängenden Probe](../tools/scene-probes.json) wechselte das Signal dann tatsächlich während eines Chats.

### Fünf aufeinanderfolgende Antworten

| Zug | Auslöser | Ergebnis in der Oberfläche |
|---|---|---|
| 1 | Alex geht weiter | Nur Rauschen. |
| 2 | Er bleibt stehen | Einmal „Bleib da.“ ohne Sprecherfarbe. |
| 3 | Er drückt die grüne Taste | „Studio zwei.“ in Evas Marigold. Der Filter ist aus. |
| 4 | 36 aus, 37 an, Profil Lite, Frage nach der Tür | „Blau.“ in derselben Farbe. |
| 5 | 36 wieder an, 37 aus, Standard, blauer Taster | „Letzter Aufruf.“ neutral am neuen Anschluss. |

Die Farbe in 3 und 4 ergab im Browser jeweils `rgb(230, 159, 0)`. Der Text blieb bei 15 px. Die fünf Zustände zählten von 1 bis 5. Nach erneutem Laden waren alle fünf Konsolen geschlossen.

**Der Haken steckt in den Motiven.** Schon in Zug 1 verband der Spielstand Eva mit dem gefilterten Anschluss. Ihre Farbe zu kennen ist korrekt. Zu verraten, wer gerade am anderen Ende sitzt, verletzt die Absicht des Locks. Das ist eine Aufgabe für die Wissens- und Zustandsregeln. Die sichtbare Farbe allein kann sie nicht lösen.

## Was in den fünf Einträgen steckt

Verglichen wurde die lokale vollständige VEXA-v1.0-Datei von Ryah nach Prompt-ID mit dem [Alpha-Preset](../presets/Vexa-Pixel-Alpha.json). Die Positionen gelten für Pixel.

| Nr. | Ryah | Pixel in dieser Alpha | Mein Urteil |
|---|---|---|---|
| 35 | „PICK ONE“, leerer Trenner | Unverändert | Als Orientierung behalten. Der Text im Namen erzwingt keine Auswahl. |
| 36 | Aktiv. 16 Farben, Namen als Tags, gespeicherte Zuordnung, Tonvarianten | Weiter aktiv. Wissen und Kommunikationskanal gehen vor. Beispiel und Speicherformat stimmen überein. | Die bestehende Zuordnung ist gut. Identität, Lautstärke und Lesbarkeit getrennt behandeln. |
| 37 | Bereits deaktiviert. Alternative mit HTML-Farbe, ohne Ton-Tags | Gleiche ID, neuer Name **Lite Dialogue · Color Only (Test)**, weiterhin aus. Liest und schreibt dieselbe Palette wie 36. | Als Vergleich nützlich. Der frühere Hinweis auf einen Betrieb ohne Regex konnte für das Gesamtpreset irreführen. |
| 38 | Leerer Abschluss | Unverändert | Markiert das Ende der Auswahl. |
| 39 | Leerer Trenner „Internal States“ | Unverändert | Hier beginnt der Bereich 40–45. Die eigentliche Vorlage ist 45. |

Im Standard gibt es pro Farbe eine neutrale Form, vier Tonfälle und vier akustische Effekte. Eine Zeile wie `<marigold:echo>„Bleib da.“</marigold:echo>` ist nur bei identifizierter Sprecherin sinnvoll. Ein Ton darf hörbar sein, ohne dem Leser eine Lüge oder Absicht zu verraten.

**Eingebaut.** 32 verweist für gesprochene Zeilen auf die gewählte Variante. Das Beispiel mit farbigem Effekt steht allein in 36. In 64 prüft der Abschluss zuerst den Kanal und die erkennbare Identität. Eine neue Anzeigeregel erhält die normale Schriftgröße, wenn das Modell ein vollständiges Zitat versehentlich in ein oder zwei reine Geräusch-Tags packt. Freistehendes `<heavy>KLACK.</heavy>` bleibt betont. Die Regel ändert weder Verlauf noch Spielstand. Freies HTML oder unvollständiges Markup kann sie nicht allgemein reparieren. Steht im Spielstand `∅` statt einer Farbe, zeigt die Konsole die Profilkarte ohne Farbpunkt. Private Angaben bleiben hinter ihrer eigenen Klappe.

## Entscheidungen für die Arbeitsfassung

1. **Wer bekommt eine neue Farbe?** Erkennbare Hauptfiguren und VIPs mit bereits erkennbarer Bedeutung. Eine Nebenfigur darf ein Profil und eine eigene Ausdrucksweise haben und trotzdem neutral sprechen. Bei einer Beförderung kann ihre erste erkennbare Zeile ab diesem Zeitpunkt Farbe bekommen. Eine geheime Rolle allein gibt keinen Farbhinweis. Vorhandene Farbzuordnungen bleiben bestehen.
2. **Volle Palette.** Alle 16 Farben bleiben ihren Figuren zugeordnet. Jede weitere Stimme spricht in normaler Schrift ohne Farbe. Falls die Figur ein Profil bekommt, steht dort `<fontColor>∅</fontColor>`. Anrede, Handlung oder Sprecherangabe machen sie erkennbar.
3. **Umschalten.** 36 aus und 37 an für Lite-Dialog, für den Standard umgekehrt. `sfwProfile` steuert 31 separat. Eine Schaltfläche ist eine Idee für die spätere Oberfläche.
4. **Erkennung.** Erst ab der eindeutig erkannten Zeile gilt die gespeicherte Farbe. Frühere Zeilen bleiben, wie sie waren. Eine Vermutung genügt nicht.
5. **Unerwartete Formatierung.** `<heavy>„Bleib da.“</heavy>` behandelt ein Zitat wie ein Geräusch. Die bestehende Anzeige fängt diesen Fall ab. Von einem Modell erfundene Tags oder freies HTML wie `<span style="font-size:2em">` bleiben außerhalb des unterstützten Formats. Erst bei wiederkehrenden Fehlern nachbessern.

**Prüfstand.** Die Arbeitsfassung berücksichtigt 11, 36, 37 und das Feld in 45. Ein synthetischer Text mit 16 Farben und einer weiteren neutralen Zeile prüft die Anzeige. Eine Spielsitzung mit 17 Sprechern steht dahinter nicht. In der isolierten SillyTavern-Kopie enthielten alle vier Kombinationen aus Standard oder Lite und Merge oder Semi-strict mit Tools genau eine aktive Dialogregel. Der Modelltest oben gilt für die Morgen-Alpha.

## Kleiner Testplan

| Versuch | Erwartung |
|---|---|
| Normal, Flüstern, Biss, Echo, wieder normal | Dieselbe identifizierte Person behält Farbe und Chatgröße. |
| Tonwechsel im Satz | Getrennte, korrekt geschlossene Spannen. Keine ineinander geschachtelten Tonfälle. |
| Nach Erkennen wieder ein unbekanntes Signal | Eine bekannte Figur in der Besetzung allein färbt die Stimme nicht ein. |
| Nachricht oder gerichtete Telepathie | Eigener Kanal. Keine Sprechfarbe, kein akustischer Effekt. |
| 36 → 37 → 36 im selben Testchat | Gespeicherte Hexwerte und IDs bleiben erhalten. Frühere Nachrichten werden weiterhin dargestellt. |
| 16 belegte Farben und eine neue Stimme | Die vorhandenen Zuordnungen bleiben stabil. Die zusätzliche Stimme spricht neutral, ein neues Profil erhält `∅`. |

**Später.** Die untersuchte SillyTavern-Kopie hat eine Themenverwaltung mit Laden, Speichern und Import/Export in `public/scripts/power-user.js`. Die Konsole hat zusätzlich eigene Stil- und Farblisten. Vor einem eigenen Editor lohnt sich der Test, welche Teile davon wir wiederverwenden können. Die globale Gestaltung der Oberfläche und die Farbe einer konkreten Stimme im Spielstand sind zwei verschiedene Aufgaben.

## English

**Working proposal.** Keep 36 as the default. The original 37 was already off. Its new name is **Lite Dialogue · Color Only (Test)**. Select it manually by switching off 36 and switching on 37. Both use the same persistent speaker records and 16-color mapping. The `sfwProfile` switch currently affects 31 independently. Keep the preset regex enabled for panels and props. Entries 35, 38 and 39 are organizational dividers.

**Evidence.** The filter test and the recognized-voice test use separate scenes. Both models assigned the known speaker her saved Marigold when identified. Kimi preserved it in Lite too. In a separate continuation from the same saved state, 36 and 37 both produced “Studio zwei.” in the original color. A missing color marker now keeps the structured profile with private details closed. In the client, the 16 colors retained both tested font sizes across nine standard forms and one Lite form. Quoted lines inside one or two standalone sound effects now keep their ordinary size. An independent sound can still be larger.

**Five-turn continuation.** Kimi produced static, a neutral “Bleib da.”, an identifiable “Studio zwei.”, then “Blau.” in Lite with the same RGB value. A different unknown voice was neutral again in standard mode. The player-facing lines worked. The saved motives linked Eva to the filtered connection too early. Check the hidden state separately.

**Development decisions.** Reserve new colors for recognizable leads and VIPs whose importance is already evident. A hidden role alone leaves the voice neutral. Preserve existing assignments. Keep earlier quotes unchanged. Apply the saved color once the player character recognizes the voice. With all 16 colors taken, use plain quotes and store `∅` for any additional tracked voice. The local renderer test covers all 16 colors followed by a neutral quote. Actual model allocation at capacity remains untested. Keep the two dialogue modes manual for now. Consider a button later. Handle recurring formatting issues only when observed.
