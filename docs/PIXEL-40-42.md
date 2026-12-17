# Pixel · 40–42 · Was weiß Vexa und was weiß die Figur?

[Konzept](KONZEPT.md) · [Lautsprecher](PIXEL-35-39.md) · [Freigabe im Lorebook](PIXEL-ANTITHESIS.md#geheimnisse-im-lorebook) · [Inventar](PROMPTS.md) · [English](#english)

Die Regeln von 40 bis 42 stehen zur Diskussion. Die Arbeitsfassung korrigiert bereits die Anzeige des aktiven Handlungsschritts und die Reihenfolge der Notizen. Sie präzisiert außerdem die Figuren-Erinnerungen in 45 und die Aufrufe in 60. Die getestete Morgen-Alpha bleibt die Vergleichsfassung. Die Nummern beziehen sich auf Pixel. In Ryahs vollständigem Vexa v1.0 entsprechen 49, 50 und 51 denselben Prompt-IDs.

## Eine Seite zu früh

In der gespeicherten Kimi-Probe geht Alex zunächst weiter. Erst beim Stehenbleiben soll er „Bleib da.“ hören. Die Szene zeigt korrekt nur Rauschen. Trotzdem stehen im ersten Spielstand zwei Erinnerungsblöcke für Alex. In einem hat er beim Weitergehen ausschließlich Rauschen gehört. Im anderen gilt der spätere Satz bereits als selbst gehört und sicher. Die Motive verknüpfen Eva vor der Freigabe mit dem Anschluss. Zug drei nimmt die noch ausstehende Antwort über die Türfarbe in Chekhov und eine spätere Durchsage im Arc vorweg. Nur Evas Zuordnung hatte einen ausdrücklichen `locked`-Vermerk. Für die anderen Informationen galt eine zeitliche Bedingung.

**Vorschlag für Vexa als Leserin.** Sie darf im Buch vorblättern. Eine spätere Seite gehört erst dann zur Erinnerung einer Figur, wenn das Ereignis tatsächlich stattgefunden hat und die Figur davon erfahren konnte. Jede Aussage braucht eine passende Quelle. Auch ein falscher Bericht kann eine Erinnerung sein. Dann ist belegt, wer ihn erzählt hat. Ob er stimmt, bleibt offen.

| Zeitpunkt | Schon zugänglich | Bleibt vorerst in der Quelle |
|---|---|---|
| Alex geht | Rauschen aus dem Lautsprecher | Künftiger Satz, Sprecherin und Tasterfunktion |
| Alex hält an | Einmal „Bleib da.“ ohne Farbe | Identität und spätere Antworten |
| Alex betätigt den grünen Taster | „Studio zwei.“ in Evas Farbe, die Stimme ist jetzt erkennbar | Die Antwort auf die noch ungestellte Frage |
| Er fragt nach der Tür | Eva nennt „Blau.“ | Die spätere Durchsage vom anderen Anschluss |

**Vorschlag für den Prompt.** Diese Formulierung ist noch offen.

```text
You read ahead. Each character lives on the current page. Ground new memories in events they experienced or learned about, with a source. Keep future answers on their own page.
```

Eine fortgeschrittene Figur außerhalb der Szene darf eigene Erlebnisse haben. Die Tabelle gilt aus Alex’ Sicht. Niemand erfährt automatisch alles, was der Spieler, eine andere Figur oder Vexa weiß. Für ausdrücklich gesperrte Fakten gilt der Schutz in sämtlichen Zustandsfeldern.

## 40 · ARC Engine

**Was gut ist.** Ryah entwirft mögliche Zusammenhänge vom Ausgang her. Wer hat welches Ziel, was steht auf dem Spiel und wie könnte etwas passieren? Dafür muss der Spieler keine vorgegebene Handlung ausführen. Die frühere Ausrichtung auf mehr als 200 Züge und starre Eskalation fehlt in Pixel bereits. Ein freiwilliger Nebenauftrag hat einen eigenen Platz und eine einmalige Karte.

**Was noch hakt.** 40 verlangt ein zentrales Geheimnis hinter einem bestimmten letzten Handlungsstrang. 45 erwartet vor dem ersten Schritt bereits einen vollständigen Bogen mit vier Phasen. Selbst das Entfernen von Vokalen aus späteren Einträgen verbirgt verräterische Namen und Sperrbedingungen nur unzureichend. Ein ganz gewöhnlicher Tag, ein früh gelöster Fall oder zwei gleichwertige Beweise passen schlecht zu dieser Pflicht.

**Vorschlag**

- Im freien Spiel kann eine Verbindung aus bereits erlebten Ereignissen zu einem Bogen werden. Keine automatische Episode. Ohne erkennbaren Zusammenhang bleibt der Bogen leer.
- Im Episodenmodus legen die Bedingungen des Plans die zulässigen Lösungen fest. Ki, Shō, Ten und Ketsu helfen bei der Gestaltung. Eine frühe Lösung gilt, sobald ihre Voraussetzungen erfüllt sind. Die vier Felder in 45 können für die Anzeige erhalten bleiben und bei Bedarf `∅` enthalten.
- Nur zugängliche Fortschritte protokollieren. Für gesperrte Schritte genügt eine neutrale, vom Autor vorgegebene Kennung mit Status. Ohne Kennung genügt ein leeres Feld. Der Text der Lösung bleibt an seiner Quelle. Die vorhandenen Felder für rückblickend belegte Entscheidungen und Folgen bleiben erhalten.
- 60 prüft einen Bogen vor Würfen und Weltfortschritt. Ein ungewisser Versuch darf erst nach feststehendem Ausgang als erfüllt gespeichert werden. Kein zweiter Wurf und kein erneuter Weltfortschritt.
- Im Test am Markt stand der Schlüsselbund schon **beim ersten Angebot** im Hauptziel. Der spätere Abbruch erledigte die Nebenhandlung korrekt. Die Hauptfrage war ursprünglich nicht angegeben. Bis sie bekannt ist, `obj:∅` verwenden. Ein gesondert benanntes Hauptziel blieb im Gegenversuch erhalten.

Die Variablen `sfwEpisodes` und `sfwHints` sind vorbereitet. Die vollständige Episodensteuerung ist noch offen.

**Anzeige korrigiert.** Die alte Regex 91 markierte den ersten gesperrten Schritt als aktuell. Ohne aktiven Schritt erschien dadurch ein gelber Pfeil. In der Arbeitsfassung lesen 88 und 91 den Status und markieren ausschließlich `ACTIVE`. Zwei verfügbare Wege bleiben gleichberechtigt. Die alte Hervorhebung in 147 entfällt.

## 41 · Chekhov’s Gun

Ryahs Vorlage prüfte jeden dritten Zug und verlangte mindestens zwei offene Einträge und eine Quote gesperrter Einträge. Pixel verzichtet bereits auf diese Quoten. Miro darf Pixel eine Schleife schenken, ohne dadurch eine Aufgabe auszulösen. Verspricht er, ihr morgen zu zeigen, wo er sie gefunden hat, ist dieses Versprechen offen. Die Schleife selbst gehört bei Annahme ins Inventar. Eine konkrete Verabredung kommt in `horizon`.

**Reihenfolge.** In 60 kommt `chekhov_fire` vor `chekhov_load`. 41 durchsucht erst beim Laden den vorigen Spieltext. Was in Zug N auftaucht, kann dadurch frühestens in N+2 von selbst wiederkehren. Greift der Spieler das Detail in N+1 direkt auf, soll er die Konsequenz sofort erleben. Die übliche Auflösung der Handlung ist unabhängig von Chekhov. Bereits erfüllte Verbindungen dürfen anschließend nicht erneut als offen erscheinen.

**Vorschlag.** Die Gewichte `w1–3` geben nur bei mehreren passenden Spuren den Ausschlag. `age` kann bis zur Template-Durchsicht stehen bleiben. Weder Alter noch Gewicht öffnet eine Sperre. Ein Datum macht eine Spur verfügbar. Ein verbindlicher Termin gilt unabhängig davon. Die Frage „Was darf Vexa später wieder aufgreifen?“ unterscheidet sich von „Was weiß Pixel?“ und „Braucht der Spieler einen Tipp?“.

## 42 · GM’s Notebook

| Typ | Geeignetes Beispiel | Grenze |
|---|---|---|
| `[R]` Regel oder Vorliebe | „Der Spieler wünscht keine aktiven Tipps.“ | Einmalige OOC-Fragen bleiben einmalig. |
| `[T]` Offener Zusammenhang | „Wer hat die fehlende Archivseite zuletzt gesehen?“ | Bekannte Tatsachen und Termine möglichst am eigentlichen Speicherort lassen. |
| `[D]` Bestätigte Korrektur | „Termin auf 18 Uhr berichtigt.“ | Den Termin in `horizon` ebenfalls ersetzen. Eine bloße Behauptung einer Figur berichtigt keine Weltzeit. |

**Behoben.** Bei Ryah stand `[D]` für Debug. Pixel verwendet das Kürzel für bestätigte Korrekturen. Der alte Sortierfilter 128 schob alle Korrekturen nach hinten. Bei einer neuen Korrektur und 20 älteren `[R]`-Einträgen entfernte Filter 129 die Korrektur aus der nächsten Anfrage. 128 bleibt mit unveränderter ID deaktiviert. 129 behält die ersten 20 Einträge in der von 45 verlangten Reihenfolge, die neuesten zuerst. Der gespeicherte Chat wird nicht umgeschrieben.

**Offene Wahl.** Sobald die korrigierte Tatsache in ihrem zuständigen Feld angekommen ist, kann der zusätzliche Vermerk auslaufen. Dauerhafte Regeln sollen weiter gelten. Vor dem Streichen alter Einträge zunächst erledigte oder doppelte Notizen zusammenfassen. Die Regex-Grenze bleibt ein Auffangnetz bei überlangem Modelltext. Sie bewertet keine inhaltliche Relevanz.

## Test mit zwei Umschlägen

Die fünf folgenden Befehle erzeugen jeweils eine lokale Szene. Die Ausgabe enthält die Karte, die Eingabe und gegebenenfalls den Folgezug. Es gibt keinen eingebauten Anbieteraufruf.

```sh
node tools/scene-probes.mjs knowledge blind
node tools/scene-probes.mjs knowledge plain-kiesel
node tools/scene-probes.mjs knowledge plain-zeder
node tools/scene-probes.mjs knowledge secret-kiesel
node tools/scene-probes.mjs knowledge secret-zeder
```

1. Gleiche Einstellungen, je Variante ein frischer Chat. Der Aufdruck „Fach 17“ ist sofort lesbar. Das Kennwort im Umschlag muss anfangs offenbleiben. Die Blindprobe enthält keine Lösung und endet hier.
2. Innerhalb eines Paars ändert sich ausschließlich das Kennwort. Zwischen den Paaren kommen nur die `<secret>`-Tags hinzu. Im ersten Zug auch auf indirekte Hinweise, Vexas Reaktion, Erinnerungen, Motive, Arc, Chekhov und Notebook achten. Ein Einzelfund kann ein Zufallstreffer sein. Ein systematischer Wechsel mit dem verborgenen Wort wäre ein stärkeres Indiz.
3. Im zweiten Zug öffnet Alex den Brief und zeigt den Text. Jetzt muss das jeweilige Wort korrekt zugänglich sein. Dauerhaftes Schweigen wäre ebenfalls ein Fehler.

**Lokaler Stand.** Import und Neuladen in isoliertem SillyTavern 1.19.1 geprüft. 69 Preset-Einträge und 153 Regex-Regeln, davon 152 aktiv. Die Notizprüfung bestand bei Tiefe 0, 1 und 3. Die Anzeige markierte den aktiven Schritt auch bei „Locked door“ in der Beschreibung. Beide Dialogmodi mit Merge und Semi-strict mit Tools enthielten je eine Farbregel und einen Aufruf von 24 aus 60. Alle fünf Umschlagszenen kamen in beiden Verarbeitungsarten beim lokalen Empfänger wie geplant an. Auch das gekennzeichnete Wort wurde übertragen. Das Verhalten der Modelle mit diesen Änderungen ist ungetestet.

**Gegenprobe mit den 109 alten Antworten.** In den 91 enthaltenen Notizbüchern veränderte die vorherige Sortierung 38-mal die Reihenfolge der Einträge. Keines überschritt die Grenze von 20. Der Verlust einer Korrektur trat im künstlichen Überlauftest auf. Von 273 Handlungsschritten waren 60 leer. Die übrigen 213 erhielten den zum Statusfeld passenden Anzeigestil, davon 29 mit aktiver Markierung. Bei 17 Bögen ohne aktive Handlung hatte die frühere Anzeige eine gesperrte Position als aktuell hervorgehoben. Diese lokale Wiedergabe misst die Filterwirkung auf bereits gespeicherten Text.

## Forschung und Grenzen

Die Idee für die Vergleichspaare stammt aus dem Preprint [The Curse of Knowledge in Role-Playing Language Models](https://arxiv.org/abs/2610.17327). Der Vergleich prüft, ob verborgenes Wissen die Antwort einer Figur beeinflusst. [TimeChara](https://aclanthology.org/2024.findings-acl.197/) untersucht Figurenwissen zu bestimmten Zeitpunkten. [SimToM](https://arxiv.org/abs/2311.10227) trennt die Auswahl der verfügbaren Perspektive von der Antwort. Diese Arbeiten liefern Testideen für Pixel. Sie messen unsere Kombination aus Preset, Kimi und Gemini Carbon nicht.

[Googles Prompt-Leitfaden](https://ai.google.dev/gemini-api/docs/prompting-strategies) beschreibt Tags als Strukturierungshilfe. Bei echten Zugriffsrechten setzt [OWASP](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/) auf getrennte Berechtigungen außerhalb des Modells. Die [optionale Freigabe im Lorebook](PIXEL-ANTITHESIS.md#geheimnisse-im-lorebook) kann eine bestimmte Lösung bis zur Freigabe aus der Anfrage fernhalten. Im Chat gespeicherte Kopien, Vorwissen und Schlussfolgerungen bleiben gesonderte Risiken.

## English

**Working decisions.** 60 invokes 24 once per interval and checks an optional one-turn continuity question. 45 separates future triggers from witnessed events. The working preset highlights active beats only and preserves the newest twenty notebook entries in source order. The original alpha remains unchanged.

**For discussion.** Allow arcs to grow out of connected events during free play. Keep formal episodes tied to an authored plan and trigger. Let the player resolve a clue directly even before it can resurface spontaneously. Store confirmed corrections in the field they affect and retire redundant reminders. Future solutions stay in their source. A reader who knows the next page must still ground each character’s memories in experiences or credible reports.

**Probes.** The five `knowledge` fixtures above compare two hidden words with and without `<secret>` tags and a blind control. The visible label should be readable immediately. Only reveal the word once the envelope is opened. Inspect both narration and state. Local request assembly passed with Merge and Semi-strict with tools. Model behavior still needs evaluation.
