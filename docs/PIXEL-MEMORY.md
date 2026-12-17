# Pixel · Vexas Randnotizen und die Chronik

[Konzept](KONZEPT.md#gedächtnis-und-anzeige) · [40–42](PIXEL-40-42.md) · [English](#english)

**Stand der Arbeitsfassung.** Das Preset kann den laufenden Fall ohne Zusatzmodul führen. Für eine lange Geschichte wollen wir zuerst von Hand geprüfte Rückblicke erproben. Die Erweiterungen wurden weder eingerichtet noch als Voraussetzung eingebaut. Die lokale Installation enthält Memory Books 9.5.0 und DeepLore 2.6.2. Die öffentlich dokumentierten Funktionen können je nach Version abweichen.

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

**Working split.** The notebook keeps durable OOC preferences and temporary corrections. The current save tracks evidence, attributed memories, possessions, deadlines and ongoing connections. A reviewed episode recap can preserve longer-term consequences. Keep unrevealed answers outside searchable collections.

**First trials.** Use a Memory Books Clip for an exact passage. Preview AI summaries and leave automatic hiding off. DeepLore can supply public setting notes. The built-in Summarize feature is an alternative for editable recaps. Test semantic retrieval on released recaps or selected public world information first. Relevance alone establishes neither truth nor access.

**Local limits.** In an isolated test the raw summary builder included earlier state blocks and omitted the final reply. Pixel’s prompt filters also changed message hashes used by chat retrieval. No embedding model was run. Indexing raw world information may send an entry to an external embedding service before its reveal macro is evaluated.
