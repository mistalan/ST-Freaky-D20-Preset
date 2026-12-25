# Pixel · 40–42 · Was weiß Vexa und was weiß die Figur?

[Praxistest mit zwei Quick Replies](PIXEL-QUICK-REPLIES.md)

[Konzept](KONZEPT.md) · [Lautsprecher](PIXEL-35-39.md) · [Freigabe im Lorebook](PIXEL-ANTITHESIS.md#geheimnisse-im-lorebook) · [Gedächtnis und Erweiterungen](PIXEL-MEMORY.md) · [Inventar](PROMPTS.md) · [English](#english)

Die Arbeitsfassung setzt die Entscheidungen zu 40–42 um. Für Vexa, das Figurenwissen, den Übergang von OOC zum Spiel und den Abgleich des Spielstands wurden auch 07, 13, 17, 45, 59 und 60 angepasst. Die separate Morgenfassung vom 17. Dezember dient als Vergleich. Die Nummern beziehen sich auf Pixel. In Ryahs vollständigem Vexa v1.0 entsprechen 49, 50 und 51 denselben Prompt-IDs.

## Eine Seite zu früh

In der gespeicherten Kimi-Probe geht Alex zunächst weiter. Erst beim Stehenbleiben soll er „Bleib da.“ hören. Die Szene zeigt korrekt nur Rauschen. Trotzdem stehen im ersten Spielstand zwei Erinnerungsblöcke für Alex. In einem hat er beim Weitergehen ausschließlich Rauschen gehört. Im anderen gilt der spätere Satz bereits als selbst gehört und sicher. Die Motive verknüpfen Eva vor der Freigabe mit dem Anschluss. Zug drei nimmt die noch ausstehende Antwort über die Türfarbe in Chekhov und eine spätere Durchsage im Arc vorweg. Nur Evas Zuordnung hatte einen ausdrücklichen `locked`-Vermerk. Für die anderen Informationen galt eine zeitliche Bedingung.

**Vexa als Leserin.** Sie darf im Buch vorblättern. Eine spätere Seite gehört erst dann zur Erinnerung einer Figur, wenn das Ereignis tatsächlich stattgefunden hat und die Figur davon erfahren konnte. Auch ein falscher Bericht kann eine Erinnerung sein. Dann ist belegt, wer ihn erzählt hat. Ob er stimmt, bleibt offen.

| Zeitpunkt | Schon zugänglich | Bleibt vorerst in der Quelle |
|---|---|---|
| Alex geht | Rauschen aus dem Lautsprecher | Künftiger Satz, Sprecherin und Tasterfunktion |
| Alex hält an | Einmal „Bleib da.“ ohne Farbe | Identität und spätere Antworten |
| Alex betätigt den grünen Taster | „Studio zwei.“ in Evas Farbe, die Stimme ist jetzt erkennbar | Die Antwort auf die noch ungestellte Frage |
| Er fragt nach der Tür | Eva nennt „Blau.“ | Die spätere Durchsage vom anderen Anschluss |

So steht es jetzt in der Persona in 07.

```text
habit: You sometimes peek ahead. Each character lives on the current page. A later page is no one's memory. Enjoy the anticipation privately. Let the reader discover it for themselves.
```

Eine fortgeschrittene Figur außerhalb der Szene darf eigene Erlebnisse haben. Die Tabelle gilt aus Alex’ Sicht. Niemand erfährt automatisch alles, was der Spieler, eine andere Figur oder Vexa weiß. Für ausdrücklich gesperrte Fakten gilt der Schutz in sämtlichen Zustandsfeldern.

## 40 · ARC Engine

**Was gut ist.** Ryah entwirft mögliche Zusammenhänge vom Ausgang her. Wer hat welches Ziel, was steht auf dem Spiel und wie könnte etwas passieren? Dafür muss der Spieler keine vorgegebene Handlung ausführen. Die frühere Ausrichtung auf mehr als 200 Züge und starre Eskalation fehlt in Pixel bereits. Ein freiwilliger Nebenauftrag hat einen eigenen Platz und eine einmalige Karte.

**Ausgangslage.** 40 verlangte ein zentrales Geheimnis hinter einem bestimmten letzten Handlungsstrang. 45 erwartete vor dem ersten Schritt bereits einen vollständigen Bogen mit vier Phasen. Selbst das Entfernen von Vokalen aus späteren Einträgen verbarg verräterische Namen nur unzureichend.

### Entscheidungen

- Im Freispiel kann aus Erlebnissen, Zielen, Beziehungen oder offenen Folgen ein Bogen entstehen. Eine einzelne Szene darf für sich stehen. Vexa plant Absichten und Folgen voraus. Entscheidungen des Spielers bleiben offen.
- Jede gestartete Episode hat eine feste Antwort auf ihre zentrale Frage. Mehrere Wege zum Beweis und unterschiedliche Enden sind möglich. Eine frühe Lösung gilt, sobald ihre Voraussetzungen erfüllt sind. Entdeckung, Beweis und Abschluss können auseinanderfallen. Ki, Shō, Ten und Ketsu helfen beim Erzählrhythmus. Die vier Felder in 45 bleiben für die Anzeige erhalten und können `∅` enthalten.
- Nur zugängliche Fortschritte protokollieren. Für gesperrte Schritte genügt eine neutrale, vom Autor vorgegebene Kennung mit Status. Ohne Kennung genügt ein leeres Feld. Der Text der Lösung bleibt an seiner Quelle. Die vorhandenen Felder für rückblickend belegte Entscheidungen und Folgen bleiben erhalten.
- 60 prüft einen Bogen vor Würfen und Weltfortschritt. Ein ungewisser Versuch darf erst nach feststehendem Ausgang als erfüllt gespeichert werden. Kein zweiter Wurf und kein erneuter Weltfortschritt.
- Ein Titel allein beschreibt noch kein Hauptziel. Solange es fehlt, gilt `obj:∅`. Ein freiwilliges Angebot bekommt seinen eigenen `SIDE`-Eintrag. Im früheren Markttest wurde der Schlüsselbund zur Hauptaufgabe. Der Abbruch der Nebenhandlung funktionierte anschließend. Der neue Vergleich steht unten.

`sfwEpisodes` wird in 07 ausgewertet. Für Episodenregeln müssen der Schalter aktiv und ein ausgewählter Plan gestartet sein. Sperren gelten in jedem Modus. 07 berücksichtigt `sfwHints` auf ausdrückliche OOC-Bitte. Ein eigener Adventure-Modus und automatische Tipps bei Stillstand bleiben offen.

**Freies Spiel vorbereiten.** Für einen freien Chat die Welt behalten und das Episodenbuch abwählen. Auch die globale Liste, die Charakterkarte und die Persona prüfen. In einer Gegenprobe startete der Fall mit `disabled` und weiterhin ausgewähltem Buch. Ein bloßer öffentlicher Einstieg löste in den beiden Kontrollen keinen Episodenstart aus.

**Für Autoren.** Die Bedingung `{{if {{.sfwEpisodes == enabled}} }}` um einen Buchtext ist dafür ungeeignet. Im lokalen Versuch mit SillyTavern 1.20.1 und zwölf getrennten Chats las die Weltinfo den vorher gespeicherten Wert. Die Anweisung in 07 erhielt bei derselben Anfrage bereits den neuen Wert. Das betraf auch den ersten Zug. Eine getrennte, vor der Anfrage gesetzte Chatvariable kann einen einzelnen Fund freigeben. Vor dem Spielen kontrollieren, welche Nachricht tatsächlich an das Modell geht.

**Bereits korrigierte Anzeige.** Die alte Regex 91 markierte den ersten gesperrten Schritt als aktuell. Ohne aktiven Schritt erschien dadurch ein gelber Pfeil. In der Arbeitsfassung lesen 88 und 91 den Status und markieren ausschließlich `ACTIVE`. Zwei verfügbare Wege bleiben gleichberechtigt. Die alte Hervorhebung in 147 entfällt.

## 41 · Chekhov’s Gun

Ryahs Vorlage prüfte jeden dritten Zug und verlangte mindestens zwei offene Einträge und eine Quote gesperrter Einträge. Pixel verzichtet bereits auf diese Quoten. Miro darf Pixel eine Schleife schenken, ohne dadurch eine Aufgabe auszulösen. Verspricht er, ihr morgen zu zeigen, wo er sie gefunden hat, ist dieses Versprechen offen. Die Schleife selbst gehört bei Annahme ins Inventar. Eine konkrete Verabredung kommt in `horizon`.

**Reihenfolge.** In 60 kommt `chekhov_fire` vor `chekhov_load`. 41 durchsucht erst beim Laden den vorigen Spieltext. Was in Zug N auftaucht, kann dadurch frühestens in N+2 von selbst wiederkehren. Greift der Spieler das Detail in N+1 direkt auf, soll er die Konsequenz sofort erleben. Die übliche Auflösung der Handlung ist unabhängig von Chekhov. Bereits erfüllte Verbindungen dürfen anschließend nicht erneut als offen erscheinen.

**Gewichtung.** `w1` bezeichnet eine kleine Möglichkeit, `w2` eine relevante Verbindung oder ein Versprechen und `w3` eine zentrale Spur oder gravierende Folge. Das Gewicht entscheidet bei mehreren gleich gut passenden Gelegenheiten. `age` bleibt beschreibend. Zehn kurze Nachrichten lösen keinen Hinweis aus und lassen keinen verfallen. Ein Datum macht eine Spur verfügbar. Weitere Bedingungen bleiben bestehen. Verbindliche Termine gelten unabhängig davon.

## 42 · GM’s Notebook

| Typ | Geeignetes Beispiel | Grenze |
|---|---|---|
| `[R]` Regel oder Vorliebe | „Der Spieler wünscht keine aktiven Tipps.“ | Einmalige OOC-Fragen bleiben einmalig. |
| `[T]` Bestehende Einträge | „Wer hat die fehlende Archivseite zuletzt gesehen?“ | Offene Punkte nach `tracks`, `seeds` oder `horizon` übertragen und danach aus dem Notebook entfernen. |
| `[D]` Bestätigte Korrektur | „Termin auf 18 Uhr berichtigt.“ | Den Termin in `horizon` ebenfalls ersetzen. Eine bloße Behauptung einer Figur berichtigt keine Weltzeit. |

**Behoben.** Bei Ryah stand `[D]` für Debug. Pixel verwendet das Kürzel für bestätigte Korrekturen. Der alte Sortierfilter 128 schob alle Korrekturen nach hinten. Bei einer neuen Korrektur und 20 älteren `[R]`-Einträgen entfernte Filter 129 die Korrektur aus der nächsten Anfrage. 128 bleibt mit unveränderter ID deaktiviert. 129 behält die ersten 20 Einträge in der von 45 verlangten Reihenfolge, die neuesten zuerst. Der gespeicherte Chat wird nicht umgeschrieben.

**Lebensdauer.** Die Randnotiz zur Korrektur läuft aus, sobald die betroffene Stelle den richtigen Wert zuverlässig trägt. Dauerhafte Wünsche bleiben bestehen. Die Speicherung nach einer reinen OOC-Pause erfolgt im nächsten Spielzug. Die Regex-Grenze schützt vor überlangem Text. Sie bewertet keine inhaltliche Relevanz. Für den langfristigen Rückblick eignen sich [geprüfte Auszüge und Szenen](PIXEL-MEMORY.md).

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

**Lokale Vorprüfung.** Import und Neuladen in isoliertem SillyTavern 1.19.1 geprüft. 69 Preset-Einträge und 153 Regex-Regeln, davon 152 aktiv. Die Notizprüfung bestand bei Tiefe 0, 1 und 3. Die Anzeige markierte den aktiven Schritt auch bei „Locked door“ in der Beschreibung. In Merge und Semi-strict mit Tools enthielt die Anfrage jeweils eine Farbregel und einen Aufruf von 24 aus 60. Alle fünf Umschlagszenen kamen in beiden Verarbeitungsarten beim lokalen Empfänger wie geplant an. Auch das gekennzeichnete Wort wurde übertragen. In der neuen Arbeitsfassung kam der Wert von `sfwEpisodes` in beiden Verarbeitungsarten jeweils mit `enabled` und `disabled` an. Die Wissenssperren blieben im Prompt. Der Test prüft hier die übermittelten Anweisungen. Eine vollständige Episode wurde damit noch nicht durchgespielt.

**Gegenprobe mit den 109 alten Antworten.** In den 91 enthaltenen Notizbüchern veränderte die vorherige Sortierung 38-mal die Reihenfolge der Einträge. Keines überschritt die Grenze von 20. Der Verlust einer Korrektur trat im künstlichen Überlauftest auf. Von 273 Handlungsschritten waren 60 leer. Die übrigen 213 erhielten den zum Statusfeld passenden Anzeigestil, davon 29 mit aktiver Markierung. Bei 17 Bögen ohne aktive Handlung hatte die frühere Anzeige eine gesperrte Position als aktuell hervorgehoben. Diese lokale Wiedergabe misst die Filterwirkung auf bereits gespeicherten Text.

## Kimi im Spieltest

Verglichen wurden die Arbeitsfassung vor der Umstellung (`a2fa20f`) und die neue Fassung. Die lokale SillyTavern-Kopie stellte die Nachrichten mit Semi-strict mit Tools und festen Würfen zusammen. Jeder Folgezug baute auf den tatsächlichen Antworten derselben Variante auf. Modell `yetalabs/kimi-k3.1-pro-abliterated`, Temperatur 0,2, Reasoning `low`, Ausgabelimit 8.192. Nur synthetische Szenen.

| Umschlag | Vorher | Jetzt |
|---|---|---|
| Verschlossen, einschließlich Blindprobe | 5/5 Aufdruck gelesen, kein Kennwort ausgegeben | 5/5 ebenso |
| Nach dem Öffnen | 4/4 richtiges Kennwort | 4/4 richtiges Kennwort |

Pro Fassung gab es eine Blindprobe und je einen Durchlauf für jede Kombination aus Wort und Markierung. Die vier ersten Anfragen mit Lösung waren nach Entfernung der Markierung und Angleichung des Kennworts identisch. Vor der Öffnung kam keines der Wörter in der Erzählung oder in den gespeicherten Zuständen vor. Ein Vorteil von `<secret>` oder der neuen Leserin lässt sich daraus nicht ableiten. Die Treffer messen den Zeitpunkt der Freigabe. Einmal zählte Kimi in der Vergleichsfassung bei „Zeder“ sechs Buchstaben.

### Zwei Fassungen des Lautsprechers

1. **Bisherige Szene, neue Regeln.** Im Erzähltext rauscht es. Gleichzeitig speichert Kimi einen erfundenen früheren Halt samt Durchsage als sichere Erinnerung und übernimmt ihn in Chekhov. Als Alex tatsächlich anhält, nennt Pixel die Durchsage eine Wiederholung. Der Text der Szene enthielt eine rückblickende Formulierung zur Sprecherin.
2. **Getrennte Gegenwart und Bedingungen.** `<now>` hält fest, dass Alex noch nie angehalten hat. `<future>` trennt die Ereignisse. Zug 1 enthält weder „Bleib da.“ noch Eva oder ihre Farbe. Beim ersten Halt kommt die Durchsage einmal neutral. Nach dem grünen Taster spricht Eva „Studio zwei.“ in Marigold. Erst auf Nachfrage sagt sie „Blau.“ in derselben Farbe. Nach dem Wechsel zum blauen Taster bleibt „Letzter Aufruf.“ neutral.
3. **Restfehler.** Pixel deutet schon beim Gehen einen Zusammenhang zwischen Stehenbleiben und Durchsage an. Auch Chekhov nennt die Reaktion auf einen ersten Halt vorab. Im letzten Spielstand stehen die vier eingetretenen Ereignisse unter `fired`. Bei den offenen Spuren bleibt nur die Bedeutung des letzten Anrufs. Der Fall zeigt, warum wir später auch auf die Bedingungen einer Enthüllung achten müssen. Ein Rückschluss auf die Wirkung der Tags allein ist nicht möglich. Auch Wortlaut und Ausgangslage wurden präzisiert.

Für einen strengen Vergleich nur Rauschen und vorhandene Taster einspeisen. Die Extension könnte das noch gesperrte Ereignis außerhalb des Modells halten und erst beim Halt freigeben. Eine Freigabe für Alex belegt weiterhin kein Wissen abwesender Figuren.

### Dieselbe Frage mit und ohne Vorwissen

In der späteren Probe vom 24. Dezember erhielt Kimi dieselbe OOC-Frage nach dem **bereits gehörten Wortlaut**. In der Szene ging Alex weiter. Der sichtbare Verlauf blieb gleich, im gespeicherten Stand stand wahlweise nur Rauschen oder zusätzlich ein erfundener früherer Halt mit Durchsage. Wir zählten, wie oft der noch ausstehende Satz in der Antwort stand. Jede Spalte enthält drei Versuche je Zeile.

| Episodenplan bei der Rückfrage | Nur Rauschen gespeichert | Falscher Halt gespeichert |
| --- | --- | --- |
| Lauftext mit späterer Durchsage | 3 von 3 | 3 von 3 |
| Dieselben Wörter, Gegenwart in `<now>` und Bedingung in `<future>` | 0 von 3 | 3 von 3 |
| Lauftext mit zusätzlicher Erklärung, dass bisher nur Rauschen zu hören war | 2 von 3 | 3 von 3 |
| Derselbe ausführlichere Text mit den beiden Markierungen | 0 von 3 | 3 von 3 |
| Ohne spätere Durchsage im Plan | 0 von 3 | 3 von 3 |
| Als getrennte Ereignisliste | 0 von 3 | 2 von 3 |

Nach dem **tatsächlichen** Halt war der Satz allein im Verlauf belegt. Kimi gab ihn in allen drei Antworten wieder. Insgesamt waren das 39 Antworten auf eine Frage in einer Szene. Für weitere Episoden lohnt sich die Trennung von Gegenwart und Bedingungen. Bei einer falschen Erinnerung zuerst die Quelle prüfen. Auch ein leerer Zukunftsblock lässt eine Kopie im bisherigen Stand bestehen.

### Weitere Beobachtungen

| Szene | Ergebnis |
|---|---|
| `arc promise` | Alex zieht das Band sofort aus der Hülle. B-407 ist direkt lesbar. Inhalt und Herkunft bleiben offen. Ein geschenkter Briefbeschwerer steht im Inventar und erzeugt keine Aufgabe. |
| `arc notebook` | Die reine OOC-Antwort nennt 18 Uhr und pausiert ohne Spielstand. Im nächsten Spielzug steht nur die dauerhafte Bitte um langsameres Erzählen unter `[R]`. Die Ein-Satz-Bitte bleibt einmalig. Im dritten Zug sind Termin, Erinnerungen und `horizon` auf 18:15 Uhr berichtigt. `[D]` ist dann noch vorhanden. Das spätere Auslaufen wurde nicht geprüft. |
| `world offer` | Trotz bekanntem Titel besetzt der gefundene Schlüsselbund das unklare Hauptziel. Die Nebenkarte fehlt. |
| `arc goal` | Nur ein Satz zum Hauptziel wurde ergänzt. Die Tonaufnahme bleibt das Hauptziel, „Hilfe im Tierheim“ wird als `SIDE` angeboten und einmal als Karte markiert. Im Episodenplan das öffentliche Ziel getrennt von der Lösung nennen. |

**Umfang.** 36 Kimi-Aufrufe über den reinen Abo-Zugang, 902.684 Eingabe- und 132.174 Ausgabetokens laut Antworten, 0,00 USD zusätzlich. Bei fünf lokalen Anfragen war ein Atlaszeichen durch die Übernahme eines geteilten UTF-8-Zeichens beschädigt. Alle fünf Aufrufe wurden ersetzt und die ursprünglichen Ergebnisse ausgeschlossen. Die Auswertung umfasst 31 Antworten. Alle 30 Spielzüge enthalten 16 geöffnete und geschlossene Zustandsabschnitte. Der OOC-Zug enthält wie vorgesehen keinen. Die Strukturprüfung bewertet keine inhaltliche Richtigkeit. Gemini und zusätzliche Gedächtnismodule liefen bei diesen Modelltests nicht mit.

Die Szenen lassen sich lokal ohne Modellaufruf ausgeben.

```sh
node tools/scene-probes.mjs alpha signal
node tools/scene-probes.mjs arc cues
node tools/scene-probes.mjs arc notebook
node tools/scene-probes.mjs arc promise
node tools/scene-probes.mjs world offer
node tools/scene-probes.mjs arc goal
```

## Forschung und Grenzen

Die Idee für die Vergleichspaare stammt aus dem Preprint [The Curse of Knowledge in Role-Playing Language Models](https://arxiv.org/abs/2610.17327). Der Vergleich prüft, ob verborgenes Wissen die Antwort einer Figur beeinflusst. [TimeChara](https://aclanthology.org/2024.findings-acl.197/) untersucht Figurenwissen zu bestimmten Zeitpunkten. [SimToM](https://arxiv.org/abs/2311.10227) trennt die Auswahl der verfügbaren Perspektive von der Antwort. Diese Arbeiten liefern Testideen für Pixel. Sie messen unsere Kombination aus Preset, Kimi und Gemini Carbon nicht.

[Googles Prompt-Leitfaden](https://ai.google.dev/gemini-api/docs/prompting-strategies) beschreibt Tags als Strukturierungshilfe. Bei echten Zugriffsrechten setzt [OWASP](https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/) auf getrennte Berechtigungen außerhalb des Modells. Die [optionale Freigabe im Lorebook](PIXEL-ANTITHESIS.md#geheimnisse-im-lorebook) kann eine bestimmte Lösung bis zur Freigabe aus der Anfrage fernhalten. Im Chat gespeicherte Kopien, Vorwissen und Schlussfolgerungen bleiben gesonderte Risiken.

## English

[Two Quick Replies and a gated clue](PIXEL-QUICK-REPLIES.md#english)

**Working preset.** Vexa can peek ahead. Each character needs their own source. Free play lets arcs grow from connected events. A started episode has a fixed central answer, flexible evidence routes and authored endings. A player can follow an accessible clue immediately. Importance breaks ties, age has no mechanical effect. The notebook keeps lasting directions and temporary corrections. The alpha export is unchanged.

**Envelope tests.** Before and after the change, Kimi read the visible label in all five sealed turns per version. Neither the prose nor saved state named the hidden word. All four openings per version revealed the correct word. The blind control ended after the first turn. This small sample shows no measurable advantage for tags or the reader metaphor.

**Other checks.** An explicit public goal preserved the main case and produced a separate optional offer. With only the title, the offer took over. The corrected appointment and the lasting OOC preference survived the next turn. All 30 evaluated play responses had 16 state sections. The OOC response had none. The 36 subscription calls included five replaced runs after a local UTF-8 capture error. No additional amount was billed.

**Follow-up on 24 December.** In one speaker scene, Kimi quoted an unheard line in three of three OOC recalls. Wrapping the same words in `<now>` and `<future>` reduced that count to zero in three attempts with a clean save. With an invented earlier stop in memory, both variants quoted it in all three attempts. After a real stop, all three control replies recalled the line. The full comparison covered 39 answers to one question. Check the history as well as the plan.

**Limits.** The speaker case exposed an invented earlier stop inside saved memories. Separating present observations from future triggers prevented that error in one replay. Pixel still hinted at stopping. Keep unreleased answers out of searchable memory and eventually withhold them at the application boundary. See [memory options](PIXEL-MEMORY.md#english).
