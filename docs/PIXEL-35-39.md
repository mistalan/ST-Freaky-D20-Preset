# Pixel · 35–39 · Wer spricht?

[Alpha und Kurztest](PIXEL-ALPHA.md) · [IDs und Schalter](PROMPTS.md) · [Antithesis](PIXEL-ANTITHESIS.md) · [English](#english)

**Mein Vorschlag für morgen** ist, 36 als Standard zu behalten. 37 bleibt ein manuell wählbarer Vergleich. Spannend wird die Stelle, an der der Spieler zuerst eine Stimme hört und *erst später* erkennt, wem sie gehört.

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

**Eingebaut.** 32 verweist für gesprochene Zeilen auf die gewählte Variante. Das Beispiel mit farbigem Effekt steht allein in 36. In 64 prüft der Abschluss zuerst den Kanal und die erkennbare Identität. Eine neue Anzeigeregel erhält die normale Schriftgröße, wenn das Modell ein vollständiges Zitat versehentlich in ein oder zwei reine Geräusch-Tags packt. Freistehendes `<heavy>KLACK.</heavy>` bleibt betont. Die Regel ändert weder Verlauf noch Spielstand. Freies HTML oder unvollständiges Markup kann sie nicht allgemein reparieren. Steht im Spielstand `∅` statt einer Farbe, zeigt die Konsole die Profilkarte ohne Farbpunkt. Private Angaben bleiben hinter ihrer eigenen Klappe. Das legt noch keine Regel für die 17. Stimme fest.

## Was wir zusammen entscheiden sollten

1. **Was passiert mit der 17. wiederkehrenden Stimme?** Die Palette hat 16 Plätze. „Immer eindeutig“ ist ab da unerfüllbar. Mein Favorit wäre, bestehende Farben zu schützen, die neue Stimme vorerst neutral zu lassen und sie über Anrede oder Gestik eindeutig zuzuordnen. Eine Doppelbelegung spart Arbeit, kann aber Sprecher verwechselbar machen. Ein Platzhalter müsste auch in 45 und der Profilansicht funktionieren. Wollen wir die neutrale Lösung erst nach einem Test mit voller Palette einführen?
2. **Soll Lite die Dialogwahl automatisch mitnehmen?** In dieser Alpha schaltet `sfwProfile=lite` in 02 nur die Grafikauswahl in 31 um. Für einen direkten Dialogvergleich 36 aus und 37 an, danach wieder umgekehrt. Nur eine Variante gleichzeitig aktiv lassen. Mein Vorschlag für die Alpha ist die manuelle Wahl. Für eine spätere einfache Oberfläche gefällt mir ein gemeinsamer Schalter, sofern man Farben nicht an die übrigen Effekte koppeln muss.
3. **Wann wechselt die sichtbare Farbe?** Mein Vorschlag ist ab dem ersten eindeutig zuordenbaren Wort. Bei späterer Erkenntnis bleiben frühere Zitate neutral. Das macht einen erneuten Blick in den Chat spoilerärmer. Soll eine ausdrücklich gewünschte Rückblende die Stimme dort bereits erkennbar zeigen dürfen?
4. **Welche Freiheit bekommt Vexa bei fremdem Markup?** Mein Vorschlag ist, gezielt wiederholt auftretende Fehler mit kleinen Regeln zu behandeln. Wenn das Modell den Sprecher falsch benennt, kann eine Regex das Wissen der Figur nicht rekonstruieren. Dafür brauchen wir einen überprüfbaren Auslöser in Karte, Spielstand oder Lorebook.

Die Fragen verändern die ausgelieferte Alpha nicht. **Meine Reihenfolge** wäre erst der Wechsel zwischen verdeckter und erkannter Stimme, dann die Bedienung von Lite und zuletzt der Sonderfall mit der vollen Palette.

## Kleiner Testplan

| Versuch | Erwartung |
|---|---|
| Normal, Flüstern, Biss, Echo, wieder normal | Dieselbe identifizierte Person behält Farbe und Chatgröße. |
| Tonwechsel im Satz | Getrennte, korrekt geschlossene Spannen. Keine ineinander geschachtelten Tonfälle. |
| Nach Erkennen wieder ein unbekanntes Signal | Eine bekannte Figur in der Besetzung allein färbt die Stimme nicht ein. |
| Nachricht oder gerichtete Telepathie | Eigener Kanal. Keine Sprechfarbe, kein akustischer Effekt. |
| 36 → 37 → 36 im selben Testchat | Gespeicherte Hexwerte und IDs bleiben erhalten. Frühere Nachrichten werden weiterhin dargestellt. |
| 16 belegte Farben und eine neue Stimme | Keine vorhandene Zuordnung überschreiben. Das Verhalten für die neue Figur ist offen. |

**Später.** Die untersuchte SillyTavern-Kopie hat eine Themenverwaltung mit Laden, Speichern und Import/Export in `public/scripts/power-user.js`. Die Konsole hat zusätzlich eigene Stil- und Farblisten. Vor einem eigenen Editor lohnt sich der Test, welche Teile davon wir wiederverwenden können. Die globale Gestaltung der Oberfläche und die Farbe einer konkreten Stimme im Spielstand sind zwei verschiedene Aufgaben.

## English

**Working proposal.** Keep 36 as the default. The original 37 was already off. Its new name is **Lite Dialogue · Color Only (Test)**. Select it manually by switching off 36 and switching on 37. Both use the same persistent speaker records and 16-color mapping. The `sfwProfile` switch currently affects 31 independently. Keep the preset regex enabled for panels and props. Entries 35, 38 and 39 are organizational dividers.

**Evidence.** The filter test and the recognized-voice test use separate scenes. Both models assigned the known speaker her saved Marigold when identified. Kimi preserved it in Lite too. In a separate continuation from the same saved state, 36 and 37 both produced “Studio zwei.” in the original color. A missing color marker now keeps the structured profile with private details closed. In the client, the 16 colors retained both tested font sizes across nine standard forms and one Lite form. Quoted lines inside one or two standalone sound effects now keep their ordinary size. An independent sound can still be larger.

**Five-turn continuation.** Kimi produced static, a neutral “Bleib da.”, an identifiable “Studio zwei.”, then “Blau.” in Lite with the same RGB value. A different unknown voice was neutral again in standard mode. The player-facing lines worked. The saved motives linked Eva to the filtered connection too early. Check the hidden state separately.

**Open decisions.** Keep prior lines neutral after recognition? Couple Lite graphics and Lite dialogue? What happens when all 16 colors are taken? A neutral newcomer would protect existing colors but needs an explicit storage convention. Test a recognition transition, another unidentified signal, a mid-chat switch between 36 and 37 and a full palette before choosing. Theme controls and per-speaker identity should remain separate concerns. None of these proposals enables a new runtime dependency.
