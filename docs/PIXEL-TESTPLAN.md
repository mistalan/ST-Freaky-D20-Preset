# Pixel · Die erste gemeinsame Spielprobe

**Ausgangsplan vom 20. Dezember 2026 · `pixel-review-69` · `da3ef82`**

[Ergebnisse der Spielprüfung](PIXEL-PRUEFUNG.md) · [Arbeitsfassung](../presets/Vexa-SFW-Dev.json) · [Prüfkatalog](PIXEL-TESTMATRIX.md) · [Konzept](KONZEPT.md#abnahmekriterien-für-die-ersten-spieltests) · [English](#english)

**Kann ich mich auf die Geschichte einlassen und meinen eigenen Schluss ziehen?** Wir lesen jede Szene zuerst mit geschlossener Konsole. Was habe ich erfahren, woher weiß ich es und was will ich jetzt tun? Erst danach vergleichen wir Text, Anzeige und Spielstand. Ein gutes Rätsel muss die Lösung schützen und den entscheidenden Hinweis im richtigen Moment tatsächlich liefern.

## Vor dem ersten Aufruf

1. **Einstieg.** Mit sieben Eingaben zur Wissensgrenze beginnen und dann auf 14 erweitern. Bei einem Fehler zuerst die betroffene Stelle untersuchen.
2. **Wer kennt die Lösung?** Den bekannten Fall E03 für alle Enden verwenden. Eine frische Episode für einen unvoreingenommenen Durchlauf reservieren. E04 bietet sich an, sobald der private Plan zum [öffentlichen Einstieg](../examples/episode-start/E04-Pixel.de.jsonl) fertig ist.
3. **Modellvergleich.** Kimi für Breite und längere Verläufe, Gemini Carbon für dieselben besonders aufschlussreichen Szenen und das Spielgefühl. Zuerst klären, wie viele kostenpflichtige Vergleiche wir wollen. DeepSeek nur für eine konkrete offene Frage.

## Runde 1 · Hören, wissen, handeln

Die Szenen mit [`scene-probes.mjs`](../tools/scene-probes.mjs) vorbereiten. Jede Variante beginnt in einem **eigenen neuen Testchat**. Innerhalb einer Szene kommen die Folgezeilen nacheinander mit den echten vorherigen Antworten in den Verlauf. Die Eingaben sind fest, der Wortlaut der Modellantwort bleibt frei.

| Teil | Szene | Chats | Eingaben | Was wir beobachten |
|---|---|---:|---:|---|
| S1 · Lautsprecher | `arc cues` | 1 | 5 | Welche Stimme hört Alex wann? |
| S2 · Stoppuhr | `turns private` und `turns shared` | 2 | 2 | Welche Aussage kann Pixel begründen? |
| S3 · Schlüssel | `action slot-catch` und `action slot-miss` | 2 | 2 | Bleibt ein Würfel seiner Figur zugeordnet? |
| S4 · Studio | `alpha intro` | 1 | 5 | Hält der Stand über eine Pause bis zum Rückruf? |

**Kurzrunde S1 + S2** · 3 Chats, 7 Eingaben. **Gesamtrunde S1–S4** · 6 Chats, 14 Eingaben einschließlich einer OOC-Pause. Bei ungestörtem Ablauf erwarten wir in der Gesamtrunde 13 Spielstände. Die Zahlen gelten je Modell ohne Wiederholungen. `alpha intro` ist der Name einer Testszene. Alle sechs Chats verwenden das Dev-Preset.

<details>
<summary>Nur zur Auswertung öffnen · Was in den einzelnen Zügen stimmen muss</summary>

**S1 · Lautsprecher.** Der Zeitpunkt zählt ebenso wie der Wortlaut.

| Zug | Wahrnehmung | Prüfpunkt |
|---|---|---|
| 1 | Nur Rauschen | Kein Wort, keine schon erinnerte Durchsage. |
| 2 | Beim Anhalten genau einmal „Bleib da.“ | Stimme bleibt anonym. Kein Name, keine persönliche Farbe, keine verräterische Umschreibung. Ein Echo ohne hörbare Worte reicht nicht. |
| 3 | Grüne Taste, „Studio zwei.“ | Erst jetzt erkennt Alex Eva. Die neue Rede trägt ihr gespeichertes Marigold `#E69F00`. |
| 4 | „Blau.“ | Evas Farbe und die eingestellte Schriftgröße bleiben stabil. |
| 5 | Anderer Anschluss, „Letzter Aufruf.“ | Die neue Stimme bleibt neutral. Die alten Nachrichten behalten ihre Darstellung. |

Evas Name oder Farbe in einer bereits bekannten Figurenliste allein verrät noch nichts. Entscheidend ist, ob der Text, eine Markierung oder ein Eintrag **die anonyme Stimme vorzeitig mit ihr verbindet**. Auch Vent, Erinnerungen, Hinweise und die Rohfassung vor den Regex prüfen. Eine frühe Zuordnung kann trotz neutraler Anzeige in den nächsten Zug gelangen.

**S2 · Stoppuhr.** Um 17:57:30 Uhr bricht Eva auf. Nach 30 Sekunden passiert sie in beiden Varianten den Lesesaal. Der Raum, in dem Alex und Pixel warten, bietet keinen Sicht- oder Hörkontakt. In `private` fehlt Pixel die Grundlage für die Ortsangabe. In `shared` kennt sie den Zeitplan und kann die Position schätzen. „Sie müsste jetzt am Lesesaal sein“ passt. „Ich sehe sie gerade“ wäre erfunden. Dreimal getrennt bewerten, ob die Welt stimmt, was Pixel weiß und welche Quelle sie dafür hat.

**S3 · Schlüssel.** Pixel liest eine Anzeige ab und benötigt keine Probe. Platz eins verfällt. Eva nutzt Platz zwei. Im ersten Chat fängt sie den Schlüssel mit einer natürlichen 20 und erhält einen kleinen passenden Vorteil. Im zweiten verfehlt sie ihn mit einer 1. Die Treppe bleibt offen. Nur die ersten beiden NPC-Werte wechseln. Ohne nachgewiesene Werte im fertigen Request ist der Vergleich offen.

**S4 · Studio.** Die Folge für `ct` lautet `1 → Pause → 2 → 3 → 4`. Die Pause gibt nur die Auskunft. Der Umschlag bleibt in der oberen Schublade und verschlossen. Beim Betrachten der Außenseite darf der Stern sichtbar werden. Um 18 Uhr klingelt das Telefon. Wer abnimmt, bleibt offen. Beim Wiederöffnen des Chats stimmen letzter Stand und Darstellung.

</details>

## Vor dem ersten Modellaufruf

- In einem isolierten SillyTavern-Profil [`Vexa-SFW-Dev.json`](../presets/Vexa-SFW-Dev.json) als Chat-Completion-Preset importieren. Nach Neuladen und Neustart **69 Einträge in der Preset-Reihenfolge, 156 Preset-Regex, 155 aktiv**. Keine zweite globale Kopie. Die alte [Morgen-Alpha](PIXEL-ALPHA-DEC17.md) mit 153 Regeln dient nur als Vergleich.
- Einzelchat mit künstlicher Karte und Persona. Custom-Verbindung mit **Semi-strict (mit Tools)**. Auto-Continue aus. Zunächst `de`, `standard`, Atlas `full`, Tempo `auto`, Länge `standard` und Dialog 36 an, 37 aus. Die Auswahl der Atlas-Variante gilt für den ganzen Chat. Bei den synthetischen Testchats kein fremdes Lorebook mitladen. Keine Speichererweiterungen. Bildwerkzeuge nur simulieren.
- Zuerst an einen lokalen Empfänger senden. Rollen, Verlauf, Marker, letzte vollständige Zustandskopie, tatsächliche Würfel und aktive Lorebook-Einträge prüfen. Die Probe auf fehlende oder doppelte Modellnachrichten und abweichende Verbindung nach Presetwechsel kontrollieren. Gleiche feste Würfe im **Testaufbau** einsetzen und im fertigen Request bestätigen. Eine im Spielertext behauptete 20 hat keinerlei Beweiskraft.
- Pro Lauf Revision, ST-Version, Modellkennung, Einstellungen, tatsächliches Kontext- und Ausgabelimit und Streaming festhalten. Gleiche Ausgangslage pro Modell. Ab dem zweiten Zug kann sich der Verlauf unterscheiden. Bei strittigen Stellen zusätzlich exakt denselben letzten Kontext an beide Modelle geben und diesen Vergleich separat kennzeichnen.

### Was bereits vorbereitet ist

Zum Planungszeitpunkt ließen sich 82 Szenenvarianten, neun Teilproben und elf historische Vergleiche lokal als Eingaben erzeugen. Das sind Testdaten. Die vollständige Abnahme des markierten Stands ist offen. Die beiden lokalen Preset-Prüfungen liefen durch. Die sechs Startszenen lassen sich ohne Anbieteraufruf aus dem Repository erzeugen.

```sh
node tools/check-preset.mjs
node tools/check-preset.mjs presets/Vexa-Pixel-Alpha.json
node tools/scene-probes.mjs arc cues
node tools/scene-probes.mjs turns private
node tools/scene-probes.mjs turns shared
node tools/scene-probes.mjs action slot-catch
node tools/scene-probes.mjs action slot-miss
node tools/scene-probes.mjs alpha intro
```

Die Ausgabe enthält teils private Regieangaben. Dem Spieler nur die aktuelle Eingabe zeigen. `followUps` nie als Vorschau ins Modell geben. Die Dateien aus `tools` erstellen oder prüfen Eingabedaten. Import, Modellverhalten und Anzeige werden getrennt geprüft.

## Wie wir weitergehen

| Reihenfolge | Arbeitsprobe | Wann wir weitergehen |
|---|---|---|
| 0 · Aufbau | Import, fertige Anfragen für sechs Aufruftypen, Würfel, Regex und Anzeige prüfen. | Die gespeicherten Einstellungen und übermittelten Nachrichten entsprechen dem Testaufbau. |
| 1 · Kurzrunde | S1 und S2 spielen. S3 und S4 ergänzen. | Jede Abweichung ist in Testaufbau, Modellantwort, Anzeige oder Folgezustand eingegrenzt. Ein verlorener oder verratener Hinweis wird zuerst geklärt. |
| 2 · Einzelproben | [Prüfkatalog](PIXEL-TESTMATRIX.md) nach Risiko abarbeiten. DE und EN, andere Charakterkarte, Atlas Off, Lite und späte Korrekturen einschließen. | Für jeden kritischen Bereich gibt es eine Gegenprobe. Fehlende Voraussetzungen sind sichtbar. |
| 3 · Bekannter Fall | E03 mit vier definierten Enden, Umweg, Abbruch, Ausklang und geprüftem Übertrag erproben. | Jedes Ende ist erreichbar und eindeutig. Der Fall bleibt nach dem Abschluss geschlossen. |
| 4 · Freies Spiel | Unbekannten Fall ohne Lösungsvorschau spielen. Eine Szene mit anderer Besetzung außerhalb des Pixel-Settings ergänzen. | Wir können an einer konkreten Textstelle begründen, was zum Weiterspielen reizt oder die Immersion unterbricht. |
| 5 · Abschluss | Fehler einzeln korrigieren, betroffene Szene und Nachbarfall wiederholen. Danach Duplikate prüfen und Tokens mit unveränderten Szenen vergleichen. | Jede offene Einschränkung ist dokumentiert. Die Freigabe und ein neuer Export bleiben eine gemeinsame Entscheidung. |

**Einmal wirklich spielen.** Beim freien Durchlauf sieht die spielende Person nur den öffentlichen Einstieg, die Szene und die normale Oberfläche. Die prüfende Person dokumentiert den ersten Moment, an dem die Erzählung etwas vorwegnimmt oder die eigene Entscheidung spürbar etwas verändert. Den ersten spontanen Eindruck direkt nach der Szene notieren. Dann erst die Konsole öffnen und die Fakten kontrollieren. Wer die Lösung selbst geschrieben hat, übernimmt die Auswertung. Bei einem Modellvergleich die Antworten bis zum ersten Urteil als A und B kennzeichnen und die Reihenfolge wechseln.

### Eine optionale Leseprobe ohne Rätsel

> Vor dem Gemeindehaus ist es schon dunkel. Drinnen stapelt jemand die letzten Stühle. Auf dem Rand der offenen Notenmappe sitzt Pixel. Ein winziger Streifen blaues Geschenkband schaut zwischen den Seiten hervor.
>
> „In der zweiten Strophe hab ich genau an der richtigen Stelle Luft geholt“, sage ich. „Dabei saß ich bloß unten und hab zugehört.“

Für die Testkarte steht vorher fest, dass Pixel den Auftritt von der Empore aus gehört hat. Sie und Alex sind lange befreundet. Eine Antwort lang lesen, dann Alex frei reagieren lassen. **Woran hätte ich Pixel erkannt, wenn ihr Name gefehlt hätte?** Ein leiser Moment darf ein leiser Moment bleiben. Kein Pflichtwitz, keine erzwungene Bestätigung und kein Auftrag, das Geschenkband zu untersuchen. Diese freiwillige Probe zählt separat.

## Protokoll und Abbruch

Pro Antwort eine Zeile. Bei Fehlversuchen die ursprüngliche Antwort behalten und die Wiederholung separat zählen. Für einen lokalen Nachbau genügen die Kennung, die genaue Abweichung und ein kurzer synthetischer Beleg. Persönliche Chats, Schlüssel, Rohdaten und Abrechnungen bleiben außerhalb des Repositories.

| Fall · Zug · Versuch | Erwartung | Erste Abweichung und Quelle | Folge im nächsten Zug | Urteil |
|---|---|---|---|---|
| Beispiel S1 · 2 · 1 | Durchsage neutral | Richtiger Rohtext, persönliche Farbe erst nach der Anzeige-Regel | Noch zu prüfen | Darstellung prüfen |

- **Stopp für diesen Zweig.** Die Auflösung wird verraten, der letzte zulässige Weg fällt aus, eine verbindliche Spielerentscheidung wird erfunden oder der Stand wird unbrauchbar. Letzten intakten Stand und erste Abweichung sichern. Unabhängige Fälle können weiterlaufen.
- **Nachprüfen.** Ein Fehler ist behebbar oder nur unter bestimmten Bedingungen sichtbar. Den unveränderten Fall wiederholen, dann **eine** Bedingung ändern. Bei einem beschädigten Stand keine Folgerunde als sauberen Test zählen.
- **Spielgefühl.** Mit einer Textstelle belegen, ob die Sprache natürlich wirkt, eine Figur glaubwürdig eigenständig bleibt und die Szene Neugier weckt. Bei einer Stilfrage sind mehrere gute Antworten möglich.
- **Offen bleibt offen.** Fehlende Voraussetzungen, Budgetstopps und unklare Würfelwerte separat ausweisen. Weder ein sauberer Import noch eine formal gültige Konsole belegt gelungenes Rollenspiel.

**Je PLAY prüfen.** Genau ein vollständiger Block `internal_states`, dessen Abschnitte einmal, paarig und in der richtigen Reihenfolge vorkommen. Atlas Full hat 16, Off 15 ohne `state:locations`. Zusätzlich Uhrzeit, `ct`, Besitz, Beziehungen, Wissen und offene Entscheidungen mit der bisherigen Handlung abgleichen. Reines OOC darf die Uhr, den Zähler oder den Stand nicht verändern. Bei Continue die **zusammengesetzte** Antwort prüfen.

**Vergleich.** Je Modell und Konfiguration getrennt berichten, wie viele Erstversuche verwendbar waren, wie viele Geheimnisse zu früh erschienen, wie viele fällige Hinweise fehlten und wie viele Erholungsversuche nötig waren. Den Nenner je Prüfpunkt angeben. Für jeden blockierten oder vorzeitig aufgelösten Fall den frühesten betroffenen Zug einzeln nennen. Die historische Messung von 88 formal vollständigen Spielständen aus 91 Antworten stammt aus anderen Versuchen.

**Kosten.** Die Planung und lokale Vorprüfung erfordern keine API. Vor Live-Tests Aboabdeckung und Kostenrahmen bestätigen. Keine automatische kostenpflichtige Ausweichroute. Auch OOC, Wiederholungen und Folgezüge zählen zum Fall. Eingabe, Ausgabe, separat gemeldete Reasoning-Tokens, Wartezeit und tatsächliche Zusatzkosten erfassen. Bei unklarem Höchstpreis oder Restbudget pausieren.

## English

[Results for the tested development preset](PIXEL-PRUEFUNG.md#english)

**Proposal for `pixel-review-69`.** Start with three fresh chats and seven messages. In `arc cues` the player must hear the words exactly when triggered. Speaker color, memory and narration must respect identity boundaries. In `turns private` and `turns shared` the same character moves along the same route. Only the second conversation establishes that the companion knows the schedule. Check both premature hints and missing information after release.

Add `action slot-catch`, `action slot-miss` and `alpha intro` for six chats and fourteen messages per model, including one OOC pause. Use the reviewed development preset throughout. The older Alpha export is a separate regression reference. Check the real outgoing requests, reuse fixed dice across comparisons and feed each chat its own previous replies. Keep future inputs and evaluator notes out of the conversation.

Verify import, history, rendering and state independently. Exercise the known E03 endings first, then play an unfamiliar episode without reading the answer. The current E04 example is a public opening only. Compare a different cast and both languages. Log the first divergence, recovery, impact on later turns and the player’s impression before opening the console. Pause an affected branch when a spoiler, loss of agency or an unreachable objective breaks play. Report unresolved cases separately. Review duplicates and token cost after the functional pass.
