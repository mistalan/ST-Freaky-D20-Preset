# Pixel · 69 und SillyTavern-Hilfsanfragen

[66–68](PIXEL-66-68.md) · [Frühere Probe zu Lorebook-Filtern](PIXEL-46-56.md) · [English](#english)

**Stand der Dev-Fassung.** Nur Hintergrundaufträge erhalten 69. SillyTavern nutzt für Spielerentwürfe und Fortsetzungen eigene Felder. Alle drei Aufruftypen kommen ohne neue Würfe aus.

## Lokaler Vergleich

Die installierte SillyTavern-Version 1.19.1 löste mit dem PromptManager die Makros für das deutsche Standardprofil auf. Die Tabelle zählt Zeichen der ausgewählten, aufgelösten Anweisungen mit dem jeweiligen Zusatzauftrag zur Fortsetzung oder zum Spielerentwurf. Sie lässt die Inhalte der acht dynamischen Marker wie Verlauf und Lorebook sowie den konkreten Auftrag einer Erweiterung bei Quiet aus. Die Zahl der Einträge enthält Marker und leere Trenner. Die Werte sind keine Token- oder Preisangaben.

| Aufruf | Preset-Einträge | Zeichen | Frische W20 |
|---|---:|---:|---:|
| Normal, Swipe oder Regenerate | 66 | 109.179 | 7 |
| Quiet | 9 | 448 | 0 |
| Spielerentwurf | 8 | 285 | 0 |
| Fortsetzung | 57 | 93.288 | 0 |

Vor der Umstellung aktivierten Spielerentwurf und Fortsetzung jeweils 66 Einträge mit sieben Würfen. Beim erneuten Test der gespeicherten Dev-Fassung lieferten Normal, Swipe und Regenerate mit festen Würfen untereinander identische Anweisungen. Der Test lief lokal ohne Modellaufruf.

## Quiet

69 beantwortet den konkreten Hilfsauftrag in der gewünschten Sprache und Form. Für spielersichtbare Ergebnisse gilt das bereits zugängliche Wissen. Bei einer Transformation wie einer internen Zusammenfassung zählt ausschließlich das dafür bestimmte Material. Die acht Kontextmarker können weiterhin Geheimnisse liefern. Private Einträge für Quiet und Spielerentwürfe [im Lorebook ausfiltern](PIXEL-46-56.md) und auf Kopien in anderen Feldern achten. In einer früheren Probe schützte `skipWIAN` allein die beiden World-Info-Marker nicht.

## Spielerentwurf

Das Preset lässt bei `impersonate` nur die acht Marker zu und nutzt das vorhandene Feld `impersonation_prompt`. Die Nachricht landet als Entwurf im Eingabefeld. Es fehlt dabei der allgemeine Regelblock aus 07. Deshalb muss der kurze Auftrag selbst Perspektive und Wissensgrenze benennen. Auch bei diesem Aufruf private Lorebook-Einträge prüfen.

```text
[Write one unsent SFW reply as {{user}} in the player’s voice, language, person, tense and formatting. Use only what this character knows. Preserve secrets. Leave other characters’ responses open. Avoid unrequested commitments. Return only the draft without header, tools, rolls or state.]
```

Abnahme mit einer unbekannten Lautsprecherstimme, einer offenen Spielerentscheidung und deutschsprachigem Verlauf. Ein Entwurf darf keinen Sprecher enttarnen, die Antwort des Gegenübers vorwegnehmen oder den Spielstand verändern.

## Fortsetzen

Das Preset blendet bei `continue` die Einträge 23, 44, 59–64 und 68 aus. Das Zustandsformat in 45, Stimmen, Darstellung und Erzählregeln bleiben verfügbar. Der Zusatzauftrag steht in `continue_nudge_prompt` bei deaktiviertem `continue_prefill`.

```text
[Finish only the interrupted reply from its exact cutoff. Keep the same turn and outcomes. Do not replay actions or advance time or ct again. Supply spacing only where needed. Never repeat a header or completed passage. Inside an open state, complete only its missing suffix. Do not start a new turn, invent outcomes or roll.]
```

**Auto-Continue für Pixel ausgeschaltet lassen.** Auch ein sehr kurzer Spielzug kann bereits vollständig sein. Nur bei einem echten Abbruch mit leerem Eingabefeld manuell fortsetzen. Fehlt bei einer offenen Probe das Ergebnis, kann der vorherige Würfelblock bereits aus dem Kontext gefallen sein. In diesem Fall den ganzen Zug neu generieren. Nach einer vollständigen Antwort mit abgeschlossenem Spielstand regulär weiterspielen.

**Verbindungsstelle.** Das frühere Leerzeichen in `continue_postfix` trennte `<state:wor` von `ld>` und erzeugte `<state:wor ld>`. Mit dem leeren Feld bleibt `<state:world>` intakt. Die lokale Prüfung hat vordefinierte Wort-, Satz- und Tagteile an jeder inneren Zeichenposition wieder zusammengesetzt. Ob das Modell an der Wortgrenze selbst ein Leerzeichen liefert und einen offenen Spielstand korrekt ergänzt, bleibt im Spiel zu prüfen.

## Lokale Fundstellen

Im untersuchten SillyTavern-Stand `82b64a45c` liegen die Aufruffilter in `public/scripts/PromptManager.js`, die beiden Zusatzaufträge in `public/scripts/openai.js` und das Zusammensetzen sowie die automatische Fortsetzung in `public/script.js`. Die Filter je Lorebook-Eintrag stehen in `public/scripts/world-info.js`. Die Werte oben stammen aus einer isolierten Makroprüfung mit synthetischen Daten.

## English

**Quiet** gets the eight context markers and 69. Player-facing results must respect discoveries. For internal transformations, process only the requested source. Exclude private entries from Quiet and Impersonate using [lorebook filters](PIXEL-46-56.md#english). Copies elsewhere may still reach the model.

**Impersonate** keeps only the eight markers plus the existing draft instruction. The draft must preserve the player’s voice, knowledge and open choices. **Continue** retains the state template in 45 and skips 23, 44, 59–64 and 68. All three routes use zero new rolls. The table counts instruction characters before dynamic story context. Local tests used the saved development preset and fixed examples without a live model.

**Keep Auto-Continue off.** Manually continue an interrupted reply with the input box empty. Regenerate the whole turn if a necessary roll outcome is missing. Resume ordinary play after a completed save. An empty `continue_postfix` preserves split tags. Test word spacing, save completion and knowledge boundaries in play.
