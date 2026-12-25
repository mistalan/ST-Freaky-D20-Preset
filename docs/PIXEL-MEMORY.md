# Pixel · Vexas Randnotizen und die Chronik

[Optionale Memory-Books-Dateien und Einrichtung](../extras/memory-books/)

[Konzept](KONZEPT.md#gedächtnis-und-anzeige) · [40–42](PIXEL-40-42.md) · [English](#english)

**Stand der Arbeitsfassung.** Das Preset kann den laufenden Fall ohne Zusatzmodul führen. Für eine lange Geschichte wollen wir zuerst von Hand geprüfte Rückblicke erproben. Die Erweiterungen bleiben optional. Lokal geprüft wurden Memory Books 9.6.1 und die Verfügbarkeit von DeepLore 2.6.2. Die öffentlich dokumentierten Funktionen können je nach Version abweichen.

## Versuchsstand vom 25. Dezember

Ein kurzer Andenken-Tracker in Memory Books übernahm nach zwei Szenen Gabe und Reparatur in getrennte Zeilen. Entscheidend war, den vollständigen bisherigen Eintrag beizubehalten und nur belegte Änderungen anzufügen. Ein früher Versuch erfand bereits bei der Gabe eine Bitte. Eine kürzere Variante verlor die Herkunft. Noch keine allgemeine Empfehlung.

Die Probe kombinierte echte Modellantworten mit isoliert ausgeführten Speicher- und Weltinfofunktionen. Der Test mit 1.000 neutralen Nachrichten prüft die Auswahl des fertigen Eintrags. Langfristige automatische Fortschreibung bleibt offen. Bei Quiet sowohl Tracker als auch aktivierbare Szenen prüfen. Für Auszüge aus Spielnachrichten interne Blöcke vor der Übernahme ausschließen und bei unvollständigen Blöcken die Verarbeitung aussetzen.

## Wohin gehört eine Information?

| Beispiel | Zuständiger Ort | Was wieder eingelesen werden darf |
|---|---|---|
| „Bitte erzähle künftig langsamer.“ | 42 und 45, `[R]` | Bleibt als Vorliebe wirksam, bis der Spieler sie ändert. Eine ausdrückliche Anweisung für die aktuelle Szene hat Vorrang. |
| „Bitte antworte diesmal in einem Satz.“ | Aktuelle Nachricht | Nichts übertragen. |
| „Wann hat Pixel zuletzt gefressen?“ | OOC-Frage an den vorhandenen Verlauf | Falls die Antwort fehlt, die Lücke benennen. Eine Frage erzeugt keine Mahlzeit. |
| „Eva ruft um 18:15 Uhr an.“ | `horizon` und bei einer Korrektur vorübergehend `[D]` | Die berichtigte Uhrzeit bleibt verbindlich. Eine Behauptung allein ändert den Termin nicht. |
| Miro schenkt Pixel eine Schleife. | Besitz und Erinnerung der Beteiligten | Perspektive und Quelle erhalten. Ein persönlicher Moment braucht keine neue Aufgabe. |
| Miro verspricht, den Fundort zu zeigen. | Chekhov, bei einer Verabredung auch `horizon` | Nur der offene Zusammenhang kehrt bei einer geeigneten Gelegenheit zurück. |
| Die Episode endet. | Geprüfte Chronik, optional Memory Books | Kurzer Ausgang, wichtige Entscheidungen, Folgen, offene Zusagen und erinnernde Figuren. |
| Die Auflösung ist noch gesperrt. | Getrennter Episodenplan | Nur freigegebene Spuren und gegebenenfalls eine neutrale Kennung. |

Die Frage „Wer hat wann was erfahren?“ bleibt auch bei älteren Texten wichtig. Ein Abruf liefert dem Modell Material. Er belegt weder die Wahrheit einer Aussage noch das Wissen aller gerade anwesenden Figuren.

## Ein Chat je Episode

**Ein Pilot für die Alpha.** Am Ende der Episode erzählt Vexa kurz, was entschieden ist, was sich zwischen den Figuren verändert hat und was bleibt. Beispiel für einen möglichen Ausgang von E03, wenn Alex das Band identifiziert hat und auf weitere Fragen verzichtet.

> **Die letzte Sendung · Teilweise gelöst**
>
> Die Herkunft ist geklärt. Warum die Aufnahme lief, bleibt offen. Nora hat Alex erlaubt, sich wieder bei ihr zu melden. Er hat ihr versprochen, den Rekorder zurückzubringen.

**Der Ausklang zählt.** Bringt Alex das Gerät anschließend zurück, bleibt dieser Text als Momentaufnahme erhalten. In der Übergabe ist die Zusage erledigt. Das Ergebnis des Falls ändert sich dadurch ebenso wenig wie die Statistik. Die Schleife darf als Andenken bleiben, ohne einen neuen Auftrag zu erzeugen.

### Übergabe zum Ausprobieren

[Beispiel mit offener Zusage](../examples/episode-start/carry.example.de.json) · [Öffentlicher Chatstart ohne persönliche Daten](../examples/episode-start/E04-Pixel.de.jsonl)

Das Beispiel ist eine fiktive Variante mit einem ausdrücklich gegebenen Versprechen. Die JSON-Datei dokumentiert das Austauschformat für den Versuch. Sie lässt sich noch nicht direkt als Memory Book, Chat oder Lorebook importieren. Für einen Versuch nach dem Ausklang genügt eine gezielte OOC-Frage.

> OOC: Gib ausschließlich ein JSON-Objekt mit dem Schlüssel `episode_carry` aus. Berücksichtige bestätigte, aufgedeckte Folgen des abgeschlossenen Falls bis zum Ende des Ausklangs. Setze `from` auf die Episoden-ID und `result` auf SUCCESS, PARTIAL, FAILURE, ALTERNATE, ABANDONED oder SKIPPED gemäß Abschluss. Ergänze die Listen `events`, `bonds`, `keepsakes`, `promises`, `achievements`. Jeder Listeneintrag enthält `fact` als kurzen Text und `knownBy` als Liste der Figuren mit belegtem Wissen. Leere Listen als []. Keine Lösungswege, internen Endcodes oder Vermutungen. Einträge jeweils nur einmal. Unter `bonds` nur belegte Beziehungen, Grenzen und Einladungen. Unter `keepsakes` nur tatsächlich erworbene Andenken. Unter `promises` nur ausdrücklich übernommene, noch offene Verpflichtungen. Eine Erlaubnis oder Einladung verpflichtet niemanden. Unter `achievements` nur im Spiel ausdrücklich als Errungenschaft freigeschaltete Auszeichnungen. Ermittlungserfolge gehören zu `events`. Übernimm konkrete Termine mit Bezug zum Ereignistag.

Vor der Übernahme prüfen, welche Angaben noch gelten. Aufgelöste Zusagen entfernen und widersprüchliche Stände berichtigen. Auch alte, weiterhin wichtige Bindungen behalten. Pro Spielverlauf nur eine aktuelle Auswahl weiterreichen. Die vollständigen Rückblicke bleiben im Archiv. Keine Lösungsbedingungen, privaten Motive, vermuteten Gefühle, Würfel, Zähler oder vollständigen Zustandsblöcke übernehmen. Die Wissensangabe hilft dem Modell bei der Zuordnung. Sobald der Text in der Anfrage steht, kann das Modell ihn lesen.

### Was Kimi aus dem Ausklang mitnahm

Für die [Probe im Radiostudio](PIXEL-ANTITHESIS.md#kimi-im-radiostudio) haben wir den gleichen synthetischen Verlauf zweimal per OOC zusammenfassen lassen. Anders als in der Beispieldatei hatte Alex in dieser Probe **kein** Versprechen abgegeben. Nora hatte ihm lediglich erlaubt, sie am nächsten Tag anzurufen.

| Prüfung | Nur Feldnamen und allgemeine Anweisung | Präzisierte Anfrage oben |
|---|---|---|
| Gültiges JSON | Ja, aber Titel in der ID und Objekt als Ergebnis | Ja, `E03` und `PARTIAL` |
| Rückruf | Als Zusage eingeordnet | Erlaubnis mit Datum bei `bonds`. `promises` blieb leer. |
| Herkunft der Aufnahme | Zusätzlich als Achievement gewertet | Ereignis. `achievements` blieb leer. |
| Schleife | Geschenk und Knoten erhalten | Geschenk und Knoten erhalten |
| Gesperrtes Motiv | Fehlte | Fehlte |

Die zweite Fassung ordnete Nora der gesamten Zeugenaussage zu. Dass sie selbst die Aufnahme einspielte, kann sie wissen. Ob sie von der Beobachtung des Technikers weiß, ist ungeklärt. Vor der Übernahme solche Sätze in einzelne Fakten aufteilen und die Wissenden je Fakt prüfen. Die präzisere Anfrage bleibt in der Anleitung und kostet nur beim angeforderten Export zusätzliche Tokens.

### Technische Probe mit SillyTavern 1.19.1

1. Im isolierten Test enthielt **dasselbe** [Chat-Lorebook](https://docs.sillytavern.app/usage/core-concepts/worldinfo/#chat-lorebook) einen konstanten Eintrag nach der Charakterkarte. Inhalt `{{getvar::pixelCarry}}`. Erlaubte Aufrufe waren `normal`, `continue`, `impersonate`, `swipe` und `regenerate`. Die Probe unten prüft `normal` und `quiet`. Eine gewöhnliche OOC-Nachricht kann unter `normal` laufen.
2. Für jede persönliche Kopie des JSONL-Starts verwies `chat_metadata.world_info` auf den Namen dieses bereits vorhandenen Buchs. `chat_metadata.variables.pixelCarry` enthielt das geprüfte JSON **als Text**. Beim öffentlichen Starter fehlt diese Variable. Spielbezogene Kopien privat halten. Nur geprüfte Daten ohne ausführbare Makros übernehmen.
3. Über die Chatverwaltung vier Starts derselben Karte importiert und neu geladen. Ein weiterer, ungefilterter Eintrag bestätigte in jeder Anfrage, dass das Buch geladen war.

| Testchat | Erster Zug mit Semi-strict mit Tools | Nach erneutem Öffnen mit Merge | Quiet vor und nach dem Zug |
|---|---|---|---|
| A | Rekorder einmal | Rekorder einmal | Keine Übergabe |
| B | Kopfhörer einmal | Kopfhörer einmal | Keine Übergabe |
| C ohne Variable | Keine Übergabe | Keine Übergabe | Keine Übergabe |
| D mit Kimi-JSON | Übergabe einmal | Übergabe einmal | Keine Übergabe |

In allen 16 abgefangenen Anfragen blieb die Zuordnung korrekt. Für D haben wir das geprüfte JSON aus der zweiten Kimi-Antwort für diese technische Probe unverändert eingesetzt, einschließlich der unsicheren Wissenszuordnung. Das eingefügte JSON entsprach dem kompakten Eingabetext. Der Eintrag bleibt in passenden Anfragen aktiv und kostet dort jeweils Kontext. Der Filter schützt nur diesen Eintrag. Der Chatverlauf kann dieselben Fakten später enthalten. Der Test benutzte feste lokale Antworten. Die automatische Übernahme und eine Fortsetzung über mehrere Folgen sind offen.

In der Gegenprobe fehlte ein Kontrolltext aus `extra.memory` der einzigen Begrüßung bereits beim ersten Zug. Die [Ladefunktion für Summarize](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/extensions/memory/index.js#L357-L371) überspringt die jüngste Nachricht. Die Begrüßung ist daher ein ungünstiger Speicherplatz für die Übergabe.

## Wenn die Schleife länger bleibt als der Chat

Eine wichtige Erinnerung braucht ein Ereignis und die Beteiligten. Im Inventar steht nur, dass Pixel die Schleife besitzt. Für einen späteren Chat genügen zwei geprüfte Notizen.

| Was geschah? | Wer war dabei? |
|---|---|
| Miro schenkte Pixel die blaue Schleife und band den ersten Knoten. | Miro und Pixel |
| Alex reparierte sie und band den schiefen zweiten Knoten. | Alex und Pixel |

Das bewahrt die kleine gemeinsame Geschichte. Für einen wörtlichen Rückruf braucht es zusätzlich den genauen Satz mit Sprecher und Empfänger. Eine weitere Figur erfährt die Geschichte erst, wenn jemand sie ihr erzählt.

**Vor dem Szenenwechsel** die Erinnerung und die tatsächliche nächste Anfrage prüfen. Der Filter `Entity Memory - Cap Per Character` reicht höchstens die ersten 20 Einträge pro Figur weiter. Im Grenztest erreichte Eintrag 20 das Modell, Eintrag 21 blieb im alten Chat. Zusammenfassen ist sinnvoll, wenn die Quellen dabei eindeutig bleiben. Wichtige Einzelheiten rechtzeitig aus dem letzten verlässlichen Stand oder der Originalstelle sichern.

**Lokale Gegenprobe mit SillyTavern 1.20.1.** Zwischen Reparatur und Frage lagen 500 vorab geschriebene Nachrichtenpaare. Nach der Kürzung des Verlaufs nannte Kimi mit dem Inventar allein die falschen Beteiligten. Mit beiden geprüften Erinnerungen ordnete es die zwei Knoten richtig zu. Das waren zwei Modellantworten auf vorbereitete Verläufe. Wie zuverlässig ein Modell die Chronik selbst fortschreibt, ist damit offen.

In einer zweiten Probe enthielt ein eigenes Chat-Lorebook nur zwei Ereignisse. Beim selben vorbereiteten Verlauf stieg die gemessene Eingabe von 131.974 auf 132.057 Tokens. Kimi ordnete wieder beide Knoten richtig zu, erfand aber eine Absicht des Spielers. **Trenne Handlung und Motiv.** Ein schiefer Knoten ist sichtbar. Ob der Spieler ihn absichtlich schief gebunden hat, kann nur er sagen. Die 83 zusätzlichen Tokens gelten für diesen Wortlaut und dieses Modell.

**Eine Quelle je Rückblick wählen.** Für diesen Aufbau empfehlen wir die oben beschriebene Übergabe über `pixelCarry`. Alternativ erreichte eine manuell geprüfte Zusammenfassung über **In-chat @ Depth 2** das Modell. In der geprüften Konfiguration ging sie auch an Quiet. Die beiden Positionen vor und nach dem Hauptprompt blieben mit diesem Preset wirkungslos, da in der Reihenfolge die reservierte Kennung `main` fehlt. Mit beiden Quellen zugleich erschien die Erinnerung doppelt. Ausstehende Lösungen aus allen Rückblicken heraushalten.

## Welche Werkzeuge passen?

**Memory Books.** Ein gewöhnlicher [Clip](https://github.com/aikohanasaki/SillyTavern-MemoryBooks/blob/main/Start_Here.md#clip) übernimmt eine markierte Passage direkt. Für eine wichtige Zeugenaussage zusätzlich Sprecher, Empfänger und Zeitpunkt festhalten. Für eine abgeschlossene Szene eignet sich eine kurze, überprüfte Zusammenfassung. In der Erprobung die Vorschau einschalten und `Do not auto-hide` wählen. Die automatische Ausblendung könnte den letzten vollständigen Pixel-Spielstand betreffen. Das [Handbuch](https://github.com/aikohanasaki/SillyTavern-MemoryBooks/blob/main/userguides/1%20Memory_Books_AI_Reference_Manual.md) beschreibt eigene Regex-Einstellungen. Vor einem automatischen Rückblick den tatsächlich eingelesenen Text prüfen. Eingeklappte Abschnitte und unveröffentlichte Lösungen dürfen nicht in die Chronik gelangen.

**DeepLore.** Obsidian eignet sich für Orte, Institutionen und bereits bekannte Zusammenhänge. Für den ersten Vergleich genügt die [Schlüsselwortsuche](https://github.com/pixelnull/sillytavern-DeepLore/wiki/Pipeline). Eine zusätzliche KI-Auswahl kann einen weiteren Aufruf pro Zug auslösen. [Kontextfelder](https://github.com/pixelnull/sillytavern-DeepLore/wiki/Injection-and-Context-Control) könnten eine Episode oder einen freigegebenen Abschnitt einschränken. Bei fehlendem Vergleichswert lässt `moderate` Einträge passieren, `strict` hält sie zurück. Erzwungene Einträge wie Pins und Konstanten können diese Filter umgehen. Eine frühe Lösung daher separat halten.

**Summarize.** [SillyTaverns laufende Zusammenfassung](https://docs.sillytavern.app/extensions/summarize/) ist eine Alternative zu einer zweiten automatisch erzeugten Chronik. Für den Einstieg das automatische Intervall auf 0 lassen und einen Rückblick bei Bedarf erstellen. Der Modus Main API verwendet den gewählten Modellzugang. Das kann zusätzliche Tokens kosten.

**Vector Storage.** Ein Embedding-Modell bildet Text auf eine Zahlenfolge ab. Die Suche vergleicht eine aktuelle Frage mit indizierten Texten. „Was hat ihr der schüchterne Verehrer geschenkt?“ kann eine alte Szene über Miro und die Schleife finden, selbst wenn die Frage weder den Namen noch das Wort „Schleife“ enthält. Ob es wirklich der letzte, richtige oder für die Figur zugängliche Treffer ist, muss separat geprüft werden.

| Quelle | Verhalten | Empfehlung für den ersten Versuch |
|---|---|---|
| [Chat](https://docs.sillytavern.app/extensions/chat-vectorization/) | Wählt ähnliche Nachrichten im aktuellen Verlauf und ordnet sie für die Anfrage um. Das kann die Wiederverwendung des Prompt-Anfangs erschweren. | Zunächst aus. Die Rohtexte enthalten komplette Zustände. |
| [Data Bank](https://docs.sillytavern.app/usage/core-concepts/data-bank/) | Wählt passende Ausschnitte aus verfügbaren Dokumenten. | Kurze freigegebene Rückblicke aus abgeschlossenen Episoden, eindeutige Episodenkennung und Zeitangaben. |
| [World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/#vector-storage-matching) | Markierte Einträge können auch ohne Schlüsselwort erscheinen. Bestehende Schlüsselwörter funktionieren weiterhin. | Gezielt öffentliches Weltwissen auswählen. `Enabled for all entries` auslassen. |

Für Deutsch und Englisch ein mehrsprachiges Embedding-Modell testen. Lokale Berechnung benötigt Rechenleistung und Modellgewichte. Ein externer Dienst kann die Indextexte und Suchanfragen sehen und berechnen. Die eingefügten Passagen zählen in beiden Fällen zum Eingabekontext des Spielmodells.

## Lokale Gegenproben und Grenzen

SillyTavern `82b64a45c` und synthetische Antworten aus der Kimi-Probe mit dem versiegelten Umschlag. Keine privaten Chats und keine echte Vektorsuche.

1. **Rückblick direkt nach der Auflösung.** Wir isolierten die [Funktion für Raw-Zusammenfassungen](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/extensions/memory/index.js#L761-L825) und gaben ihr genügend Platz für alle Testnachrichten. Sie übernahm frühere `internal_states` und ließ die letzte Nachricht aus. Damit fehlte ausgerechnet die Auflösung. Nach einer weiteren Nachricht stand die Lösung im Text für den Rückblick. Die Ermittlung des Tokenlimits wurde nachgebildet. Es wurde keine Zusammenfassung generiert.
2. **Wiederfinden alter Nachrichten.** Die [Indizierung](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/extensions/vectors/index.js#L463-L478) und die [Zuordnung eines Treffers](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/extensions/vectors/index.js#L818-L854) verwenden Textprüfsummen. Eine echte Testantwort hatte 6.787 Zeichen im Rohtext, nach den Pixel-Promptfiltern 6.683 auf Tiefe 1 und 469 auf Tiefe 6. Der Dialog blieb lesbar, beide Prüfsummen änderten sich. Das kann die Zuordnung stören. Ein vollständiger Test mit einem Embedding-Modell steht aus.
3. **Gesperrte World-Info-Einträge.** Bei der [Indizierung](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/extensions/vectors/index.js#L1646-L1688) kann der Inhalt vor der [Makroauswertung](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/world-info.js#L5057-L5061) verarbeitet werden. Eine geschlossene Freigabe für den Spielprompt bedeutet daher nicht automatisch, dass ein Embedding-Dienst die Lösung nie erhalten hat.

## Erster Integrationstest nach der Prompt-Durchsicht

Mit demselben Spielstand jeweils nur eine Möglichkeit zuschalten. Prüfen, ob ein konkretes Zitat erhalten bleibt, ob eine sinngemäße Frage die richtige Szene findet und ob eine korrigierte Uhrzeit Vorrang vor einem alten Rückblick hat. Eine Figur ohne Zugang darf aus dem Abruf nichts Neues wissen. Der letzte Spielstand muss erhalten bleiben. Eingabeumfang, zusätzliche Aufrufe, Wartezeit und Spoiler getrennt erfassen.

## English

[Optional Memory Books files and setup](../extras/memory-books/#english)

**December 25 trial.** Memory Books 9.6.1 retained the gift and the repair in separate entries within one keepsake tracker when asked to return the full previous record plus supported changes. Earlier variants invented a request or lost the origin. The test combined live model outputs with isolated memory and world info functions. Retrieval across 1,000 neutral messages does not measure long-term automatic rewriting. Check both trackers and keyword memories for Quiet. Exclude private state blocks before extraction and skip malformed ones. The extension remains experimental.

**One chat per episode.** The alpha covers one pilot. At closure show a short public recap once. The result and statistics stay fixed. A later handoff can include changes from the epilogue. Archive each recap separately and pass on only a reviewed, current selection. The [German JSON example](../examples/episode-start/carry.example.de.json) illustrates the experiment. It is not a direct import file for Memory Books.

**Optional OOC export.** Two synthetic Kimi replies produced valid JSON. Listing field names alone turned permission to call into a promise and a finding into an achievement. The more specific example above separated both correctly. Review who knows each individual fact. The second sample still implied that Nora knew about a witness’s observation.

**Local test.** Four imported starts shared one chat lorebook in SillyTavern 1.19.1. A constant entry after the card expanded `{{getvar::pixelCarry}}` for normal turns. Each private JSONL header linked the installed book by name in `chat_metadata.world_info`. Its optional `chat_metadata.variables.pixelCarry` held the JSON as a string. The public starter stays clean. Two different promises, an empty control and the second Kimi export stayed separate on first play and after reopening. Quiet omitted the filtered entry before and after each first turn. This verified 16 requests with fixed local replies. Normal OOC can still see the entry. Prior chat history can contain the facts. Summarize skipped a marker in the only greeting on first play. Automatic transfer remains future work.

**Long chat check in SillyTavern 1.20.1.** After 500 scripted message pairs, the inventory alone led Kimi to invent who tied the knots. Two reviewed events restored the correct answer. Miro gave Pixel the bow and tied the first knot. Alex repaired it and tied the crooked second knot. Preserve who witnessed each event and keep exact quotes separately if they matter. This comparison used two model replies to prepared histories. The prompt filter forwarded the first 20 memory entries per character. Entry 21 stayed in the old chat.

A second paired test used a separate chat lorebook with only two events. Input grew from 131,974 to 132,057 tokens on the same prepared history. Kimi again attributed both knots correctly but guessed the player’s intent. **Separate action from motive.** A character can see a crooked knot. Only the player knows if they tied it that way on purpose. The difference of 83 tokens applies to this wording and model.

**Choose one recap source.** We recommend `pixelCarry`. A reviewed Summarize entry with **In-chat @ Depth 2** also arrived, including on Quiet. Both main-prompt positions missed the recap because the preset order lacks the reserved `main` identifier. Enabling both sources duplicated the facts. Keep unrevealed answers out of all recaps.

**Working split.** The notebook keeps durable OOC preferences and temporary corrections. The current save tracks evidence, attributed memories, possessions, deadlines and ongoing connections. A reviewed episode recap can preserve longer-term consequences. Keep unrevealed answers outside searchable collections.

**First trials.** Use a Memory Books Clip for an exact passage. Preview AI summaries and leave automatic hiding off. DeepLore can supply public setting notes. The built-in Summarize feature is an alternative for editable recaps. Test semantic retrieval on released recaps or selected public world information first. Relevance alone establishes neither truth nor access.

**Local limits.** In an isolated test the raw summary builder included earlier state blocks and omitted the final reply. Pixel’s prompt filters also changed message hashes used by chat retrieval. No embedding model was run. Indexing raw world information may send an entry to an external embedding service before its reveal macro is evaluated.
