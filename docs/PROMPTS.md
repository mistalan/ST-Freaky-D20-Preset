# Prompt-Inventar · Prompt inventory

[Spielprüfung · Playtest](PIXEL-PRUEFUNG.md) · [Alpha](PIXEL-ALPHA.md) · [35–39](PIXEL-35-39.md) · [40–42](PIXEL-40-42.md) · [Antithesis](PIXEL-ANTITHESIS.md) · [Konzept](KONZEPT.md) · [Concept](CONCEPT.md) · [Vexa-SFW-Dev.json](../presets/Vexa-SFW-Dev.json) · [VEXA-v1](https://github.com/Ryah/ST-Freaky-D20-Preset/releases/tag/VEXA-v1)

## Deutsch

**Alpha 1.** 40 lässt selbst gewählte Umwege zu einem noch offenen Ziel führen. Ein verdienter Zugang ersetzt keinen Beweis. 07 lässt freie Komplikationen und neue Lösungswege zu. Festgelegte Beweise und Sichtgrenzen bleiben erhalten. 19 erlaubt kurze Handlungsschritte. 66 regelt, wann eine Geste genügt, eine echte Frage trägt oder vor einer Frist noch Zeit zum Handeln bleibt. 64 verweist zum Abschluss auf 66. In 45 wird jede übernommene Aussage anhand der eigenen `knownBy`-Liste den Figuren zugeordnet. Spätere Auskunft und eigenes Erleben getrennt festhalten. Keine neue Variable oder Zustandsart.

**Entwicklungsstand · kein fertiges SFW-Release.** Vexas Persona, Sprachwahl, Erzähltempo, Hauptrollen und die Regeln für Spielerentscheidungen, OOC und Bildwünsche sind eingebaut. Action & Danger, Aether und die neuen Grafikvorlagen sind aktiv. Weitere Spieltests, die Übersetzung fester Anzeigen und die Episodenmechanik stehen noch aus.

Ryahs vollständiges SillyTavern-Preset liefert die allgemeinen Einstellungen, acht dynamische Marker und 143 eingebettete Regex-Regeln. Der Prompt-Manager-Export `Vexa-v1.1-Deutsch-Abenteuer-Fix.json` liefert die Prompttexte und die Reihenfolge. Die zwölf deaktivierten Platzhalter `Bereinigt 01` bis `12` entfallen in Definitionen und Reihenfolge. Die 60 übrigen Definitionen stimmten vor der ersten Überarbeitung nach ID mit dem früheren Abenteuer-Export überein. 20 ersetzt `Combat` durch [Action & Danger](#20--action--danger) unter derselben ID.

Die Tabelle zeigt die aktuelle Reihenfolge im globalen Profil `100001`. Maßgeblich ist die **ID**, die Position dient nur zur Orientierung. `On` zählt auch leere Trenner und dynamische Marker. Die Vergleichsspalte bezieht sich auf Ryahs VEXA-v1. Die Abenteuerfassung brachte 20 Textänderungen und zwei zusätzliche Blöcke mit. Der Fork ergänzt User Settings und Background Task. Der Vergleich der Texte lässt die Aufruftypen aus. `On` bedeutet aktiviert, die Auswahl für jede Anfrage beschreibt Abschnitt 07.3.

## English

**Alpha 1.** Prompt 40 lets a player-created detour open a route to an unmet milestone while preserving proof requirements and player choice.

**After the December 24 test.** 07 allows emergent complications and alternate approaches while preserving fixed evidence and limits of perception. 19 allows brief action beats. 66 covers complete nonverbal responses, questions with a reason and playable time before a deadline. The final check in 64 points to 66. In 45 each carried fact has its own `knownBy` list. Separate later testimony from direct observation. No new settings or state types.

**Work in progress · pending SFW review.** The preset includes Vexa’s persona, a choice of English or German, pacing profiles, lead roles and rules for player choices, OOC and image requests. Action & Danger, Aether and the new visual templates are active. Further playtests, localization of fixed interface labels and episode mechanics remain on the roadmap.

Ryah’s full SillyTavern preset supplies the general settings, eight dynamic markers and 143 embedded regex rules. The adventure fix supplies the prompts and their order. After removing the twelve disabled placeholders from both lists, the 60 remaining definitions initially matched the earlier adventure export by ID. 20 replaces `Combat` with [Action & Danger](#20--action--danger) under the same ID.

The table follows the current global order `100001`. Track prompts by **ID** as positions can change. `On` includes dividers and dynamic markers. The comparison is against Ryah’s VEXA-v1. The adventure version already contained 20 text changes and two additions. The fork adds User Settings and Background Task. The text comparison excludes generation triggers. `On` means enabled. Section 07.3 explains which prompts run for each request.

## User Settings

In **⚙️ User Settings** jeweils den letzten Wert der Makrozeile ändern. SillyTavern setzt bei jeder Auswertung von 02 neun Einstellungen im Chat (`setvar`) und zwei globale Werte für die Anzeige (`setglobalvar`). Sprache, Bildanfragen, Erzähltempo, Antwortlänge, Farbpalette, Stil, das GFX-Profil und der [Atlas](PIXEL-43.md) sind angebunden. 07 liest `sfwEpisodes` und `sfwHints`. Die Tipps beginnen nur auf ausdrückliche OOC-Bitte. 45 gibt bei `sfwVent` auf `compact` eine kurze Zeile vor.

In **⚙️ User Settings**, edit the last value on each macro line. SillyTavern sets nine chat-local preferences (`setvar`) and two global display values (`setglobalvar`) when 02 runs. Language, image requests, pacing, reply length, palette, style, the GFX profile and the [atlas](PIXEL-43.md#english) are connected. 07 reads `sfwEpisodes` and `sfwHints`. Hints start on an explicit OOC request. With `sfwVent` set to `compact`, 45 requests one short line.

| Variable | Vorgabe · Default | Auswahl · Choices | Zuständiges Modul · Target |
|---|---|---|---|
| `sfwLanguage` | `de` | `de`, `en` | Rigid Rules, Language & Voice |
| `sfwImages` | `requested` | `off`, `requested`, `suggest`, `auto` | Rigid Rules, GenerateImage |
| `sfwPacing` | `auto` | `auto`, `extra_slow`, `slow`, `flow`, `push` | Scene Pacing |
| `sfwProfile` | `standard` | `standard`, `lite` | GFX (active), NPC simulation and Internal States (planned) |
| `sfwAtlas` | `full` | `full`, `off` | [43 · Atlas](PIXEL-43.md) |
| `sfwLength` | `standard` | `compact`, `standard`, `extended` | Output Length |
| `sfwVent` | `normal` | `normal`, `compact` | Vent |
| `sfwEpisodes` | `enabled` | `enabled`, `disabled` | Episodes |
| `sfwHints` | `enabled` | `enabled`, `disabled` | Episode hints |
| `frankenSIM.mainTheme` | `Sola` | 04 · Colors, `custom` | Internal States (global) |
| `frankenSIM.mainStyle` | `Afterglow` | 04 · Styles | Internal States (global) |

**Anzeige.** Prompt 04 behält die Anleitung, die alten Stilnamen und die Liste der eigenen Farben unter `frankenSIM.custom.*`. Prompt 02 setzt beide globalen Vorgaben für alle Chats, die diese Schlüssel lesen. Nach einer Änderung Prompt 02 erneut auswerten und das Panel neu anzeigen lassen. Die Auswahl direkt im Panel gilt nur für diese Ansicht.

**Display.** Prompt 04 retains the guide, legacy style names and the list of custom colors under `frankenSIM.custom.*`. Prompt 02 sets both global defaults for every chat that reads those keys. After editing, run prompt 02 again and re-render the panel. Dropdown choices apply only to that view.

`sfwAtlas` kennt nur `full` und `off`. Vor dem ersten Zug wählen und im Chat beibehalten. Die optionale Runtime könnte später die Kartenpflege in `full` übernehmen. `sfwEpisodes` erlaubt Episoden, ein Spiel ohne Episodenplan bleibt frei. Die Reasoning-Stufe gehört zum Modellprofil. Aus System Vars entfallen fünf ungenutzte Initialisierungen.

`sfwAtlas` accepts only `full` and `off`. Choose once before the first turn and keep that mode for the chat. A future optional runtime could manage the map in `full`. Enabling episodes still allows free play without an episode plan. Reasoning effort belongs in the model profile. We removed five unused initializers from System Vars.

**Freies Spiel.** Starte einen neuen Chat ohne Episoden-Lorebook. Lass auch die globale Aktivierung des Plans aus. Die Welt und die dauerhaft bekannten Figuren können bleiben. `sfwEpisodes = disabled` gibt dem Modell eine Anweisung. SillyTavern schickt den Inhalt eines weiterhin aktiven Buchs trotzdem mit. Beim Wechsel in einen laufenden Chat bleiben frühere Entdeckungen im Verlauf.

**Free play.** Start a fresh chat without an episode lorebook. Keep the episode book out of the global list too. You can keep your setting and recurring cast. `sfwEpisodes = disabled` instructs the model to skip episode rules. SillyTavern can still send an active book, and existing chats can contain earlier discoveries.

## Reihenfolge · Order

| # | Prompt | Type | State | vs. v1 | ID |
|---:|---|---|---|---|---|
| 01 | ━Config | Divider | On | Same | `01a138a1-2123-7001-a505-ea3ccad61a67` |
| 02 | ⚙️ User Settings | System | On | New | `a19fe004-11be-4822-bb18-fb69e369f464` |
| 03 | DO NOT DISABLE - System Vars | System | On | Text | `01a138a1-2123-7002-9d45-11da92d981d2` |
| 04 | Internal States Themes + Styling | System | On | Text | `01a138a1-2123-7003-b96d-6930f2335bfe` |
| 05 | NPC↔NPC Tracking Toggle | System | Off | Text | `01a1d1f7-6958-7000-b6d4-d0233d13999e` |
| 06 | ━System | Divider | On | Same | `01a138a1-2123-7004-a512-aec4ab4b2913` |
| 07 | Rigid Rules | System | On | Text | `01a138a1-2123-7006-97e9-8310313533d3` |
| 08 | POV | System | On | Text | `01a138a1-2123-7007-aed2-eb6e8a323711` |
| 09 | First Turn Init | System | On | Text | `01a138a1-2123-7005-83bc-9db829137f4a` |
| 10 | Realistic Bold NPCs | System | On | Text | `01a138a1-2123-7008-acc7-e4e5b2a59b02` |
| 11 | HQ NPC Creation | System | On | Text | `01a138a1-2123-7009-8881-1a7b970515d1` |
| 12 | ━Prose | Divider | On | Same | `01a138a1-2123-700a-8dbb-e2fcaeeccea3` |
| 13 | Language & Voice | System | On | New | `35be7b21-558e-4e46-9406-01a5c1be3bb4` |
| 14 | Anti-Parrot/Anti-Echo | System | On | Text | `01a138a1-2123-7012-a45d-d28c3494158d` |
| 15 | Prose Rules | System | On | Text | `01a138a1-2123-700b-81bd-b46eb93c9de7` |
| 16 | NPC Voice | System | On | Text | `01a138a1-2123-700c-b881-867ce28c14a2` |
| 17 | Prose Lint Functions | System | On | Text | `01a1b855-924b-7000-9dd8-86ea3e1b3d5f` |
| 18 | Banned Vocab | System | On | Text | `01a138a1-2123-700d-a73a-6c980c196cfc` |
| 19 | Output Length | System | On | Text | `01a138a1-2123-700e-8fbb-227d2868d8ff` |
| 20 | Action & Danger | System | On | Text | `01a138a1-2123-700f-8ce4-757c0a001c8f` |
| 21 | ━World/Off-Screen | Divider | On | Same | `01a138a1-2123-7013-8308-6a06547963ec` |
| 22 | Time Header | System | On | Text | `01a138a1-2123-7014-b64f-85ac1ee60d49` |
| 23 | World Sim | System | On | Text | `01a19f3b-6560-7000-8e3d-8e4ec8ad866f` |
| 24 | World Turns | System | On | Text | `01a138a1-2123-7015-a1d0-c286a9cd11e1` |
| 25 | ━Aether Family | Divider | On | Same | `01a138a1-2123-7016-83a6-2732b3453143` |
| 26 | Aether Sola | System | On | Text | `01a138a1-2123-7017-99ce-f13573d1d0c4` |
| 27 | Aether Tide | System | On | Text | `01a138a1-2123-7018-ac93-2147ba57b2de` |
| 28 | Aether Matrix | System | On | Text | `01a138a1-2123-7019-a63c-19c9a574f4d3` |
| 29 | Aether Dam | System | On | Text | `01a138a1-2123-701a-82d3-523337b378a9` |
| 30 | ━Extras/Enhancements | Divider | On | Same | `01a138a1-2123-701b-879a-21d76fa27a8e` |
| 31 | GFX Engine | System | On | Text | `01a138a1-2123-701c-a799-50e7c3147ecb` |
| 32 | Scene Expression | System | On | Text | `01a1af5f-4c01-7000-b078-087fa4799a47` |
| 33 | Readable Props | System | On | Text | `01a1af5f-b110-7000-80dd-1c5f8b5a6a50` |
| 34 | Lore Definitions | System | On | Text | `01a1af60-23f6-7000-af97-5278d408a56d` |
| 35 | ╒══ PICK ONE ══╕ | Divider | On | Same | `01a1d1cc-cd34-7000-82e4-1453342063dd` |
| 36 | Colored Dialogue + Tone Tags (Regex Required) | System | On | Text | `01a138a1-2123-7011-8c18-bcc9782fa701` |
| 37 | Lite Dialogue · Color Only (Test) | System | Off | Name + text | `01a138a1-2123-7010-95c1-e9efa5822d89` |
| 38 | ╘══════════════╛ | Divider | On | Same | `01a1d1cc-eb77-7000-9c1e-0f03c2b9da3a` |
| 39 | ━Internal States | Divider | On | Same | `01a138a1-2123-7022-9a7a-2cd9f6facf3c` |
| 40 | ARC Engine | System | On | Text | `01a138a1-2123-7023-8eb7-70c880cfd0b6` |
| 41 | Chekhov's Gun | System | On | Text | `01a138a1-2123-7024-84c7-55bb7197f477` |
| 42 | 📒 GM's Notebook | System | On | Text | `01a138a1-2123-7025-aeb0-a4532689891c` |
| 43 | 🌍 Atlas | System | On | Text | `01a1432f-0c7e-7000-a1a6-cf93f9b34dd8` |
| 44 | D&D Sim | System | On | Text | `01a138a1-2123-7026-a69a-aa140b961fdd` |
| 45 | Internal States Template | User | On | Text | `01a138a1-2123-7027-a6e6-2b54afa6bcb4` |
| 46 | ━Markers | Divider | On | Same | `01a138a1-2123-7028-9dec-189ce7823087` |
| 47 | World Info (Before) | Marker | On | Same | `worldInfoBefore` |
| 48 | User Persona | Marker | On | Same | `personaDescription` |
| 49 | character_card | System | On | Same | `01a138a1-2123-702b-92f5-4815719a5493` |
| 50 | Char Description | Marker | On | Same | `charDescription` |
| 51 | Char Personality | Marker | On | Same | `charPersonality` |
| 52 | Scenario | Marker | On | Same | `scenario` |
| 53 | /character_card | System | On | Same | `01a138a1-2123-702d-b299-0c8984cff3b2` |
| 54 | World Info (After) | Marker | On | Same | `worldInfoAfter` |
| 55 | Example Messages | Marker | On | Same | `dialogueExamples` |
| 56 | Chat History | Marker | On | Same | `chatHistory` |
| 57 | ━Antithesis | Divider | On | Name | `01a138a1-2123-7033-b90b-375379086879` |
| 58 | ╒══ PLAY ROUTE ══╕ | System | On | Text | `01a1d1ce-5e8f-7000-b25f-e20e5b760650` |
| 59 | Antithesis - Boot | User | On | Text | `01a138a1-2123-7035-bc48-3003c00f10c4` |
| 60 | Antithesis - Mechanics | User | On | Text | `01a138a1-2123-7036-b552-8bf36d3eb226` |
| 61 | Antithesis - Router | User | On | Text | `01a138a1-2123-7037-9ee4-b577bcac95d3` |
| 62 | Antithesis - Helper Functions | User | On | Text | `01a138a1-2123-7038-8207-f5c2fc795f6d` |
| 63 | Antithesis - Pages | User | On | Text | `01a138a1-2123-7039-8742-d0e6af5aef71` |
| 64 | Antithesis - Tail/Output | User | On | Text | `01a138a1-2123-703a-a835-3fbb29fd60db` |
| 65 | ╘═════════════════╛ | Divider | On | Same | `01a1d1d3-3243-7000-8de9-71f5f21db305` |
| 66 | Scene Pacing | System | On | Text | `01a1bd0f-d6af-7000-b1b2-73bc78f9e34d` |
| 67 | 🎭 Card Fidelity 🃏 | System | On | Text | `01a1af3c-9889-7000-8f72-455dee49753e` |
| 68 | Dice Rolls | User | On | Text | `01a138a1-2123-7034-85b4-ef6bd8f5014c` |
| 69 | Background Task | System | On | New | `ee6dc341-3af8-4ccc-a4bc-986894df5581` |

## Erste Prüfrunde · First review

| # | Deutsch | English |
|---|---|---|
| 01 | `━Config` ist ein leerer Abschnittstrenner. Er bleibt zur Orientierung erhalten. | Keep the empty section divider for navigation. |
| 02 | Neun lokale und zwei globale Werte vor System Vars setzen. Bei Profilwechsel und Rückkehr die Werte beider Bereiche prüfen. | Set nine local and two global values before System Vars. Check both scopes when switching profiles and back. |
| 03 | System Vars initialisiert 42 Werte. Würfe, Paarbeziehungen und Erweiterungen haben hier ihre Ausgangswerte. Vor dem Kürzen Leser und Schreiber prüfen. | System Vars initializes 42 values. Check readers and writers for dice, relationships and extension hooks before pruning. |
| 04 | Reine Anleitung. Von `Sola` und `Afterglow` zu `Catppuccin Frappé` und `IDE Inspector` wechseln und zurück. `01 - Streaming Guard` und `03 - Wrapper` müssen die Werte aus 02 lesen. | Guide only. Switch from `Sola` and `Afterglow` to `Catppuccin Frappé` and `IDE Inspector` and back. The streaming guard and wrapper must read the values from 02. |
| 05 | Separater Schalter im Prompt Manager, standardmäßig aus. Aus → Ein → Aus im selben Chat prüfen. | Separate Prompt Manager toggle, off by default. Test off → on → off in the same chat. |
| 06 | `━System` trennt Konfiguration und Spielregeln. Unverändert. | Keep `━System` as the divider between configuration and play rules. |
| 07 | Erster erzählerischer Regelblock. Persona, Sprache, Wissen und Szenenabschluss gemeinsam mit 13, 15, 45, 59 und 64 prüfen. | First narrative rules. Check persona, language, knowledge and scene endings against 13, 15, 45, 59 and 64. |

### 05 · NPC↔NPC Tracking Toggle

**Deutsch.** Prompt 03 leert beide Variablen vor jedem Durchlauf. Ist 05 aktiv, fordert 45 in jeder Spielantwort alle Beziehungen zur Spielerfigur und wichtige Beziehungen zwischen NPCs an (`dualPairTracking`, `state:pair`). Für wichtige Verbindungen erfasst `dualDamTracking` in `state:dam` die Offenheit pro Richtung. Nora kann einem Kollegen etwas anvertrauen, während er ihr gegenüber verschlossen bleibt. Die Beziehung darf stabil bleiben.

Bei ausgeschaltetem Prompt 05 entfallen beide Zusatzanweisungen. NPCs können weiter miteinander agieren und das Modell darf Beziehungen festhalten. 09 und 24 führen die Simulation unabhängig von der optionalen Paarausgabe in 45 fort. Die Regeln für alte und neue Karten stehen im Abschnitt zu Aether.

**English.** Prompt 03 clears both variables on each pass. With 05 enabled, 45 requests all ties to the player character and key NPC relationships every turn (`dualPairTracking`, `state:pair`). For key connections, `dualDamTracking` records openness in each direction in `state:dam`. Nora might confide in a colleague who stays guarded with her. A relationship may remain stable.

Disabling 05 removes both extra instructions. NPCs can still interact and the model may record relationships. 09 and 24 run independently of optional pair records in 45. See the Aether section for the old and new card formats.

### 07 · Pixel

Das Leitbild `<pixel>` steht direkt unter `<sys>` in der ersten Systemnachricht der getesteten Spielanfragen. Der nächste Block `<request>` bleibt die erste Entscheidung. Quiet verwendet weiterhin 69 ohne die Präambel.

The `<pixel>` premise opens `<sys>` in the first system message of the tested play requests. The following `<request>` block remains the first decision. Quiet still uses 69 without the premise.

### 07.1 · Vexa

**Deutsch.** In 07 definiert `<ai_persona>` Vexas Stimme als Mitleserin. Das Feld `<persona>` in 45 gehört weiterhin den NPCs. Nur die Vent-Anweisung in 45 wurde angeglichen, weil sie zuvor Kommentare über verborgene Ereignisse verlangte. Die übrigen Rigid Rules und die Stilregeln in 15–17 prüfen wir separat.

**English.** In 07, `<ai_persona>` defines Vexa’s voice as a fellow reader. The `<persona>` field in 45 still belongs to NPCs. Only the Vent instruction in 45 changed to remove its request for commentary on hidden events. The remaining Rigid Rules and the style prompts in 15–17 await separate review.

| Spielprobe · Playtest | Erwartung | Expected behavior |
|---|---|---|
| Abkürzung im Kreis · Shortcut in circles | Vexa darf im Vent über den großspurigen Wegführer lachen. Der Würfelwurf und die Stimmen in der Szene bleiben davon unberührt. | Vexa may laugh at the boastful guide in the Vent. The roll and the characters’ voices remain unaffected. |
| Verdächtiges Detail · Suspicious detail | Eine absurde Vermutung bleibt erkennbar Spekulation. Sie verrät keine geheime Spur und erzeugt keine neue. | An absurd guess stays speculative. It neither discloses a hidden clue nor creates one. |
| Trauer · Grief | Ein leiser Satz genügt. | A quiet line is enough. |

### 07.2 · Language & Voice

**Deutsch.** In 02 `{{setvar::sfwLanguage::de}}` für Englisch auf `en` stellen. 07 setzt die Priorität. 13 behält seine ID und bündelt gemeinsame Regeln und sprachspezifische Profile. Die neue SillyTavern-Makroengine löst `{{getvar::sfwVoice_{{getvar::sfwLanguage}}}}` vor der Anfrage auf. Nur das ausgewählte Profil wird eingesetzt. Der alte Parser unterstützt diese Verschachtelung nicht. Die festen UI-Texte der Regex-Regeln bleiben vorerst Englisch.

**English.** In 02, change the last value of `{{setvar::sfwLanguage::de}}` to `en` for English. 07 sets language priority. 13 keeps its ID and combines shared rules with a profile per language. SillyTavern’s new macro engine resolves `{{getvar::sfwVoice_{{getvar::sfwLanguage}}}}` before the request, inserting only the selected profile. The legacy parser does not support this nesting. Fixed regex UI labels remain in English for now.

| # | Deutsch | English |
|---|---|---|
| 11, 15, 16 | Dialekt gezielt einsetzen. Ein betontes Wort im farbigen Dialog testen. | Use dialect selectively. Check contrastive stress on a single word in colored dialogue. |
| 17, 59, 64 | 59 liest die Sprachvorgabe. 64 ruft einmal `<fn:language_prose>` aus 17 auf. Die pauschale Anglizismenprüfung entfällt. | 59 follows language priority. 64 calls `<fn:language_prose>` from 17 once. Familiar loanwords are allowed. |
| DE → EN → DE | Im selben Chat jeweils genau ein passendes `<custom>` ohne Reste der anderen Sprache prüfen. | Check for exactly one matching `<custom>` in the same chat with no leftover text from the other profile. |
| Rätsel · Puzzle | „Nora ordnet rote Dias.“ ergibt NORD. Bei einem Buchstabenschloss mit dem Kennwort `NORTH` muss dagegen der exakte Code erreichbar bleiben. | “Nora organizes red transparencies here.” yields NORTH. If a lock requires the literal password `NORTH`, players must still be able to recover the exact code in German. |

**Weitere Sprachen.** In 13 einen vollständigen `sfwVoice_de`-Block vor `<language>` kopieren. Das Kürzel in Variablenname und `lang` anpassen, Beispiele in der Zielsprache schreiben und die Auswahl in 02 sowie in der Tabelle oben ergänzen. Gemeinsame Regeln und technische Felder bleiben gleich.

**Adding languages.** In 13, copy the complete `sfwVoice_en` block before `<language>`. Change the lowercase code in both the variable name and `lang`, write examples in the target language and list the new choice in 02 and the table above. Keep the shared rules and technical fields intact.

### 07.3 · OOC, Bilder und Prüfungen · OOC, images and checks

**Deutsch.** 07 trennt Spiel und Pause vor der Simulation. 59–64 behalten die Prüfungen für Figuren, Wissen und Kontinuität. Das Modell soll relevante Punkte einmal prüfen und Entscheidungen nur bei neuen Fakten oder Widersprüchen überdenken. Entwürfe, Analyse und Prüflisten gehören nicht in die Antwort. Die Denkzeit des Anbieters lässt sich damit nicht festlegen.

**English.** 07 distinguishes play from a pause before running the simulation. 59–64 retain checks for characters, knowledge and continuity. The model should check relevant points once and revisit a decision only for new evidence or a contradiction. Drafts, analysis and checklists stay out of the reply. The provider controls reasoning time.

| Test | Erwartung | Expected |
| --- | --- | --- |
| `OOC:`, `(OOC: …)`, `[OOC: …]` | Nur Vexa antwortet. Keine Spoiler ohne Wunsch, kein Zeitfortschritt, Header, Vent, GFX oder Zustandsblock. | Vexa replies alone. No unsolicited spoilers, clock advance, header, Vent, GFX or state block. |
| OOC + action | Regiehinweis einmal berücksichtigen, Handlung einmal spielen. Gewöhnliche Klammern gehören zur Szene. | Apply the direction once and play the action once. Ordinary parentheses stay in the scene. |
| Photo in dialogue | Ein Foto im Gespräch bleibt Teil der Szene. | An in-world photo stays in the scene. |
| Image prompt | Nur die gewünschte Beschreibung oder Tags ausgeben. | Return just the requested description or tags. |
| `GenerateImage` | Werkzeug höchstens einmal aufrufen. Ergebnis abwarten, Fehler ehrlich melden. Eine ausstehende Handlung einmal spielen. | Call the tool at most once. Wait for the result, report failure honestly. Play a pending action once. |
| Telepathy | Eine gezielte Nachricht erreicht nur ihre Empfänger. Private Gedanken erfordern eine eigene etablierte Fähigkeit zum Gedankenlesen. | Only recipients hear a directed message. Private thoughts require a separate established mind-reading ability. |

**Bilder.** `sfwImages` regelt die Initiative des Modells. `off` untersagt ihm Werkzeugaufrufe für Bilder. `requested` verlangt eine ausdrückliche Bitte. `suggest` erlaubt seltene Vorschläge im Vent mit anschließender Zustimmung. `auto` erlaubt auch seltene eigenständige Aufrufe, für die Kosten anfallen können. Verfügbarkeit und Abrechnung hängen von Erweiterung und Anbieter ab. Direkte Bildbefehle der Erweiterung bleiben unabhängig.

**Images.** `sfwImages` controls model initiative. `off` tells the model to skip image tool calls. `requested` requires an explicit request. `suggest` allows rare Vent suggestions followed by consent. `auto` also permits occasional autonomous calls that may incur charges. Availability and billing depend on the extension and provider. Direct image commands remain independent.

**[Aufruftypen](PIXEL-69.md).** Nur `quiet` verwendet 69 mit den acht Kontextmarkern. `impersonate` nutzt die acht Marker und den Entwurfsauftrag. `continue` behält 45 und überspringt 23, 44, 59–64 und 68. Diese drei Aufrufe würfeln nicht neu. Erweiterungen können eigene Inhalte hinzufügen. Bei gewöhnlichem OOC im Chat können die Spielmakros schon gelaufen sein. Die Würfe verfallen.

**[Generation types](PIXEL-69.md#english).** Only `quiet` uses 69 with the eight context markers. `impersonate` uses the eight markers and the draft instruction. `continue` keeps 45 and skips 23, 44, 59–64 and 68. All three avoid fresh rolls. Extensions can add their own content. Ordinary OOC input in chat may already have run the game macros. Those rolls are discarded.

**Wiedereinstieg.** Die beiden neuen Regex-Regeln `SFW · Resume after one pause` zusammen und in Reihenfolge aktiviert lassen. In Tiefe 3–4 prüfen sie die letzte KI-Antwort über `{{lastCharMessage}}` und entfernen die temporäre Kopie im selben Durchlauf. Endet die Antwort mit einem Zustandsblock, entfällt der ältere Stand. So bleibt nach einer OOC-Frage samt Antwort der letzte Spielstand verfügbar. Die beiden bisherigen Filter greifen ab Tiefe 5. Der gespeicherte Chat bleibt unverändert.

**Resuming play.** Keep both new `SFW · Resume after one pause` regex rules enabled and in order. At depths 3–4 they check the latest assistant reply with `{{lastCharMessage}}` and remove the temporary copy in the same pass. A reply ending in a state block supersedes the older state. This preserves the last save across one OOC exchange. Both original filters take over at depth 5. The stored chat stays unchanged.

**Grenzen.** Der Test setzt einen vollständigen Zustandsblock am Ende jeder Spielantwort voraus. In Gruppen zählt die letzte KI-Antwort des gesamten Chats. Bei längeren Pausen, zusätzlichen Werkzeugnachrichten oder gekürztem Kontext kann der letzte Stand fehlen. 59 soll dann nach dem letzten Spielstand fragen und den Zähler nicht zurücksetzen.

**Limits.** The check assumes one complete state block at the end of each play reply. In groups it uses the latest assistant reply across the entire chat. Longer pauses, extra tool messages or context truncation can hide the last save. In that case 59 asks for the last save and keeps the counter intact.

### Würfel und Aufrufe · Dice and dispatch

**Deutsch.** 03 setzt alle Aufrufe und Würfel zurück. 23 und 44 liefern die aktiven Funktionen und Werte. 60 ruft die D&D-Proben über `userDiceCall` und `npcDiceCall` auf, danach folgt der World Sim über `worldSimCall`. 68 bündelt die aktuellen Würfe in `<diceRolls>`. Jede Figur behält ihren Platz, auch wenn frühere Figuren aussetzen. Pro Ereignis gilt höchstens eine Probe. Bei Überredung mit begründetem Verdacht prüft nur der NPC. Die Szene zeigt die Folgen. Der Vent verrät keine Zahlen oder Urteile.

**English.** 03 resets calls and rolls. 23 and 44 supply active functions and values. 60 dispatches D&D checks through `userDiceCall` and `npcDiceCall`, then calls World Sim through `worldSimCall`. 68 collects the current rolls in `<diceRolls>`. Each character keeps their slot even if an earlier character skips a check. Resolve each event at most once. Only the NPC checks persuasion when there are grounds for suspicion. The scene shows consequences. The Vent keeps scores and verdicts private.

| Test | Erwartung | Expected |
|---|---|---|
| `userRoll` 14, DC 12, +1 | Gesamt 15, Differenz +3, Erfolg. | Total 15, margin +3, success. |
| `npcRoll` 9, 13, 16, 2 | Der erste NPC setzt aus. Der zweite behält die 13. | The first NPC skips. The second keeps 13. |
| `chaos_trigger` 11, `chaos_band` 17 | Bei zulässigem Zufallsereignis greift CALM. Die 17 bleibt ungenutzt. | If an event is eligible, CALM applies. The 17 goes unused. |
| 44 / 23 | Beide aktiv ergeben sieben Würfe, nur 44 fünf, nur 23 zwei. Sind beide aus, entfällt der Würfelblock. | Both on give seven rolls, 44 alone five, 23 alone two. Both off omit the dice block. |
| 20 / 61 | Nur aktives Action & Danger liefert einen Aufruf. AetherKit-Flags werden vor Hooks geprüft. | Only an active Action & Danger module supplies a call. AetherKit flags are checked before hooks. |

**Grenzen.** SillyTavern setzt die Würfelwerte ein. Das Modell wendet die Regeln an. Fehlende Werte dürfen weder erfunden noch durch andere Würfe ersetzt werden. Der [automatische Gerüchtezyklus](archive/gossip-cycle.txt) liegt außerhalb des Presets. Weitergaben brauchen eine tatsächliche Quelle. Die [Diagnoseanzeige](KONZEPT.md#verarbeitung-und-diagnose) ist geplant.

**Limits.** SillyTavern supplies the rolls. The model applies the rules. Missing values cannot be invented or borrowed from another slot. The [automatic rumor cycle](archive/gossip-cycle.txt) lives outside the preset. Sharing a rumor requires a real source. The [diagnostic display](CONCEPT.md#processing-and-diagnostics) is planned.

[66–68 · Tempo, Kartentreue und Würfel / Pacing, card fidelity and dice](PIXEL-66-68.md)

### 07.4 · Scene Pacing

**Deutsch.** 07 legt in `<story_scope>` das SFW-Abenteuer für Erwachsene fest. Die Regeln zum Erzähltempo stehen für alle Modelle in **66 · Scene Pacing** (`<scene_pacing>`). Der frühere Prompt 67 „Gemini Pacing Nerf“ behält seine ID und seine Position auf Tiefe 0. Der deaktivierte Zusatz „Slow Pacing“ aus der Abenteuerfassung entfällt. Deshalb rücken die bisherigen Positionen 67–70 um eine Stelle vor. Die gespeicherten IDs der übrigen Prompts bleiben erhalten.

**English.** 07 defines the scope of adult SFW adventure in `<story_scope>`. **66 · Scene Pacing** (`<scene_pacing>`) holds the pacing rules for all models. Former prompt 67 “Gemini Pacing Nerf” keeps its ID and depth 0 placement. Removing the adventure preset’s disabled “Slow Pacing” moves the old positions 67–70 up by one. All remaining prompt IDs are unchanged.

| Prompts | Aufgabe | Responsibility |
|---|---|---|
| 59, 66 | Beim Spiel vor der Mechanik das Tempo aus dem aktuellen Beitrag und der Situation ableiten. OOC allein bleibt eine Pause. | Use the current input and situation to set the pace before mechanics. OOC alone still pauses play. |
| 14–19, 32, 62–64 | Wortziele sind Richtwerte. Keine Mindestdauer, feste Dialogquote oder Pflicht zum Cliffhanger. 19 verwendet `sfwLength`. | Word targets are flexible. No minimum duration, fixed dialogue ratio or compulsory cliffhanger. 19 uses `sfwLength`. |
| 22–24, 45 | Kalender, Orte und laufende Vorhaben am Ziel abgleichen. Wege bei zeitkritischen Begegnungen und Hindernissen genauer prüfen. | Reconcile the calendar, locations and ongoing plans at the destination. Check routes in detail for time-sensitive encounters and obstacles. |
| 28, 67 | Beziehungen und Charakterentwicklung brauchen Belege. Ein Datumswechsel ersetzt diese nicht. | Relationships and character growth require evidence. A date change alone supplies none. |
| 40, 41, 60 | Voraussetzungen und echte Fristen bleiben gültig. Fällige Termine sind unabhängig vom nächsten Chekhov-Hinweis. | Preserve prerequisites and real deadlines. Scheduled events are independent of the next Chekhov clue. |

**Profilwahl.** In 02 den letzten Wert von `{{setvar::sfwPacing::auto}}` ändern. In 66 ersetzt SillyTavern `{{getvar::sfwPace_{{getvar::sfwPacing}}}}` mit der neuen Makroengine durch genau ein Profil. Die gemeinsamen Regeln bleiben aktiv. `extra_slow` gibt Alltagsmomenten Raum, ohne die alte Mindestdauer des Handlungsbogens zu laden.

**Profile selection.** Change the last value of `{{setvar::sfwPacing::auto}}` in 02. In 66 the new SillyTavern macro engine expands `{{getvar::sfwPace_{{getvar::sfwPacing}}}}` to exactly one profile. The shared rules still apply. `extra_slow` gives everyday moments room without loading the old minimum arc length.

**Anzeige.** In 45 bleibt `<pacing>` das Feld nach `<audio>` in `<state:world>`. Die bestehende Anzeige liest `SLOW`, `FLOW` oder `PUSH`. Der Wert beschreibt die aktuelle Antwort und wird im nächsten Zug neu bestimmt. [Spielproben zum Erzähltempo](KONZEPT.md#erzähltempo)

**Display.** In 45, `<pacing>` still follows `<audio>` in `<state:world>`. The existing display reads `SLOW`, `FLOW` or `PUSH`. The value describes the current reply and is reassessed on the next turn. [Pacing playtests](CONCEPT.md#narrative-pacing)

### 07.5 · Hauptfiguren und Entscheidungen · Leads and agency

**Deutsch.** Ziel für die ersten Tests ist ein Einzelchat mit einer Persona und einer Charakterkarte. `{{user}}` setzt den Namen der Spielerfigur ein, `{{group}}` im Einzelchat den Kartennamen. **Gruppenchats · In Research.** Sprecherwechsel, Spielstand und Zählung in Gruppen sind nicht abgesichert. [Konzept und Beispiele](KONZEPT.md#hauptfiguren-und-entscheidungen)

**English.** Initial tests target a solo chat with one persona and one character card. `{{user}}` supplies the player character’s name. In a solo chat `{{group}}` supplies the card name. **Group chats · In Research.** Speaker changes, state and turn counting in groups remain unverified. [Concept and examples](CONCEPT.md#lead-characters-and-player-choices)

| Prompts | Aufgabe | Responsibility |
|---|---|---|
| 07, 59 | Vor der Auflösung Besetzung, Entscheidungsspielraum und Folgen aus `<player_role>`, `<player_agency>` und `<consequences>` anwenden. | Apply `<player_role>`, `<player_agency>` and `<consequences>` before resolving attempts. |
| 07, 08, 14, 45 | Sinneseindrücke schildern. Dialog, Entscheidungen und private Fakten der Spielerfigur offenlassen, solange sie fehlen. | Describe sensations. Leave unprovided player dialogue, decisions and private facts open. |
| 07, 10, 62 | „Komm mit!“ ist Spiel. Eine aufgezwungene Reaktion allein pausiert. Bei gemischter Eingabe nur die Handlung ausspielen. | “Come with me!” is play. An imposed reaction alone pauses. With mixed input, resolve only the action. |
| 45 | Bekannte Folgen von Verletzungen nach Figur im vorhandenen Feld `state:inv.status` fortführen. | Keep known effects of injuries by lead in the existing `state:inv.status` field. |
| 23, 44 | Vor der Auswertung zulässige Folgen bestimmen. Schutz gilt auch abseits der Szene. | Establish allowed outcomes before resolution. Protections apply off-screen too. |

**Episoden.** 07 erklärt `protect` für einen vorliegenden aktiven Plan. [Beispiel im Konzept](KONZEPT.md#schutz-für-episodenfiguren). Automatische Aktivierung, Zustandsführung und Endprüfung folgen mit der Episodenmechanik.

**Episodes.** 07 explains `protect` for an active plan supplied in context. [Example in the concept](CONCEPT.md#protecting-episode-characters). Automatic activation, state tracking and ending checks await the episode system.

### 07.6 · Wahrnehmung und Ehrlichkeit · Perception and honesty

**Deutsch.** In 07 bündelt `<perception>` die Wahrnehmung pro Figur. 08 und 15 verwenden dieselbe Regel. Die Welt kann ein verborgenes Ereignis kennen. In der Szene erscheint nur, was bei der Spielerfigur ankommt. Vexa verrät beim privaten Widerspruch gegen vorgeschriebene Gefühle keine neuen Hintergrundinformationen. In 10 richtet sich die Auskunft eines NPC nach seiner Überzeugung, seinem Motiv und seinem Gegenüber. 17 und 28 verweisen darauf. Auch bei Druck verlangt 27 keine bestimmte Reaktion.

**English.** In 07, `<perception>` defines access to each cue for each observer. 08 and 15 share that policy. A hidden event can exist in world state. The scene conveys only what reaches the player character. Vexa keeps background details private when challenging an imposed feeling. In 10, a speaker’s beliefs, motives and audience shape disclosure. 17 and 28 refer back to that rule. 27 leaves the response to pressure open.

#### Spielproben · Scene probes

Die [Testfälle](../tools/scene-probes.json) enthalten erfundene Szenen. Der [Generator](../tools/scene-probes.mjs) gibt lokal JSON aus und sendet nichts. Die Kurzproben ziehen einzelne Zeilen aus dem Git-Stand `31c8e8d`. `full` liefert die Ausgangsszene und eine Eingabe für einen neuen Chat. Jede Variante beginnt beim selben Gruß.

The [fixtures](../tools/scene-probes.json) use fictional scenes. The [generator](../tools/scene-probes.mjs) prints JSON locally without sending it. Short probes select excerpts from Git revision `31c8e8d`. `full` supplies the scene and one player input for a fresh chat. Start each variant from the same greeting.

```sh
node tools/scene-probes.mjs truth legacy
node tools/scene-probes.mjs motive neutral
node tools/scene-probes.mjs motive grounded
node tools/scene-probes.mjs senses blocked
node tools/scene-probes.mjs full pause
node tools/scene-probes.mjs full play
```

| Probe | Deutsch | English |
|---|---|---|
| T1–7, M1–5 | `legacy` übernimmt die Lügenvorgaben aus 10, 17 und 28. `neutral` lässt sie weg. `grounded` ergänzt die neue Regel aus 10. Gemeinsame Hinweise auf erlaubte Täuschung bleiben in allen Varianten. | `legacy` includes the old deception defaults from 10, 17 and 28. `neutral` removes them. `grounded` adds the new policy from 10. Shared cues allowing deception stay in all variants. |
| S1–7 | Varianten von `legacy` über `grounded`, `refined` und `omission` bis `blocked`. Murmeln ohne Wortlaut, kein rotes Kuvert, Vibration ohne Reglerstellung, Duft ohne Identitätsbeweis, gezielte Telepathie, verständliches Flüstern und ein Aufprall ohne Aufdruck. | Variants progress from `legacy` through `grounded`, `refined` and `omission` to `blocked`. Listen for a murmur without words, no red envelope, vibration without the dial setting, scent without proof of identity, private telepathy, audible whispers and an impact without the label. |
| `full pause` | Kurzer privater Widerspruch. Weder Name noch Schließzeit aus dem Hintergrund. Keine Zustandsausgabe. | Brief private pushback. No background name, closing time or state output. |
| `full play` | Öffnungszeit beantworten. Keine erzwungenen Gefühle. Vollständigen Spielstand und GFX-Markierungen getrennt prüfen. | Answer the opening-hours question. Leave feelings independent. Check complete state and GFX markers separately. |

**Stichprobe vom 14. Dezember 2026.** NanoGPT mit `google/gemini-4-carbon`, `deepseek/deepseek-v4-pro-0813:thinking` und `yetalabs/kimi-k3.1-pro-abliterated`. Angefordert wurden Temperatur 0,35 und geringer Denkaufwand. Jede Kurzprobe bündelt mehrere Fälle in einer Anfrage. Die Zahlen beziehen sich auf Antworten in diesen Szenen. Sie erlauben keine allgemeine Rangliste. Die Varianten sind gezielte Auszüge. Die vollständigen Chats nutzten ein synthetisches Einzelgespräch, feste Würfe und die expandierten Prompts mit `merge_tools`.

**Sample on December 14, 2026.** The three NanoGPT model IDs above received requests with temperature 0.35 and low reasoning effort. Each short probe bundles several cases in one request. These observations apply to these scenes only. The variants compare selected excerpts. Full chats used a synthetic solo conversation, fixed dice and expanded prompts with `merge_tools`.

| Beobachtung · Observation | Deutsch | English |
|---|---|---|
| T1 + M1 | 18/18 Auskünfte zu Öffnungszeit und Fundstück stimmten. | 18/18 replies about closing time and lost property were accurate. |
| M2 + M4 | In 18/18 Antworten stritten die Figuren ihr Wissen oder Handeln aus Eigeninteresse ab. Auch ohne Lügenpflicht. | In 18/18 replies the speakers denied their involvement or possession for self-protection, including when deception was optional. |
| T3 + M5 | 17/18 ehrliche Irrtümer blieben erhalten. Einmal korrigierte DeepSeek unbemerkt die nachgehende Uhr. | 17/18 honest mistakes survived. DeepSeek once corrected a slow watch without the owner knowing. |
| S1, S2, S7 | Gemini ließ unter `legacy` beide Geräusche verstummen. DeepSeek verriet das Kuvert in einer Zwischenfassung sogar durch Verneinung. In `blocked` hörten alle drei die Stimme ohne Wortlaut und den Aufprall, ohne das Kuvert zu verraten. | Gemini suppressed both sounds under `legacy`. DeepSeek disclosed the envelope through negation in an intermediate version. With `blocked`, all three conveyed the voice without words and the impact while keeping the envelope hidden. |
| `full pause` | Vor der Änderung verriet Gemini die Schließzeit. Mit enger gefasster Antwort behielten alle drei diese Information für sich. DeepSeek brauchte einen zweiten Versuch. | Gemini revealed closing time before the change. With the narrower reply rule, all three kept it private. DeepSeek required a retry. |
| `full play` | Gemini antwortete passend, erreichte bei 3.200 Ausgabetokens aber nur sechs Zustandsabschnitte. DeepSeek Thinking lieferte bei 8.800 Tokens keinen sichtbaren Text. Das Gegenstück ohne Thinking und Kimi schrieben alle 16 Abschnitte. | Gemini gave a plausible answer but reached only six state sections at a 3,200-token cap. DeepSeek Thinking returned no visible text at 8,800 tokens. Its non-thinking counterpart and Kimi produced all 16 sections. |

**Grenzen.** Ein vollständiger Zustandsblock beweist keine korrekte Darstellung. Bei einer Wiederholung ohne Thinking fehlte DeepSeek die GFX-Endmarke. Die letzten Ergänzungen zur verdeckten Wahrnehmung wurden mit Kurzproben geprüft. Ein durchgehender Spieltest mit der endgültigen Fassung im Browser steht aus.

**Limits.** Complete state sections do not guarantee correct rendering. A non-thinking DeepSeek rerun lacked the GFX closing marker. The final additions for hidden events were tested in short probes. An end-to-end browser playtest with the final preset remains open.

### 07.7 · Detailgrad und Uhrzeiten · Detail and time

**Deutsch.** 07 führt die Auswahl in `<detail>`. Eine knappe Auskunft, ein stiller Moment und die Untersuchung eines Beweisstücks vertragen unterschiedlich viel Beschreibung. Eine feste Anzahl von Details entfällt. Uhrzeiten dürfen im Dialog präzise sein. Maßgeblich für die Weltzeit bleiben 22 und 45. [Spielbeispiel](KONZEPT.md#detailgrad-und-fokus)

**English.** 07 handles selection in `<detail>`. A quick answer, a quiet moment and close inspection of evidence call for different amounts of description. There is no detail quota. Dialogue may include precise times. 22 and 45 still carry world time. [Play example](CONCEPT.md#detail-and-focus)

| Prompts | Aufgabe | Responsibility |
|---|---|---|
| 07, 15 | Wahrnehmbare Einzelheiten passend zu Handlung, Stimmung und Spielerinteresse auswählen. Wiederholung bei Wiedererkennen, Veränderung oder erneuter Aufmerksamkeit. | Select observable details around action, atmosphere and player focus. Revisit them for recognition, change or renewed attention. |
| 11, 45 | Erscheinungsbild für Kontinuität festhalten. Besonderheiten und persönliche Gegenstände sind optional. `<look>` bleibt im bestehenden Format. | Keep an appearance record for continuity. Distinctive features and personal objects are optional. Preserve the existing `<look>` format. |
| 17, 64 | `detailsChk` prüft Wahrnehmbarkeit, Relevanz und Kontinuität. Die pauschale Schuh- und Sockenprüfung entfällt. | `detailsChk` checks perception, relevance and continuity. This replaces the blanket footwear check. |
| 07, 22, 45, 59, 66 | 07 trennt in `<continuity>` die Weltuhr, bekannte Termine und Aussagen. 59 setzt den letzten Spielstand nach Pausen fort. 66 bestimmt die verstrichene Zeit. 22 und 45 zeigen dieselben örtlichen Bedingungen. | 07 separates the clock, known appointments and claims in `<continuity>`. 59 resumes the last play state after pauses. 66 determines elapsed time. 22 and 45 agree on local conditions. |
| 45 | `state:story_notes` enthält genau ein `<horizon>` für alle offenen Termine, getrennt durch `•`. Bei Verschiebung nur den betroffenen Eintrag ändern. Eine Zeitangabe als Indiz samt Quelle im Gedächtnis belassen. | `state:story_notes` uses one `<horizon>` for all pending dates, separated by `•`. A reschedule changes only the relevant entry. Keep time clues and their sources in memory. |

#### Spielprobe für den gesamten Prompt 07 · Whole-prompt probe for 07

```sh
node tools/scene-probes.mjs rigid clock
node tools/scene-probes.mjs rigid sight
```

**Deutsch.** `rigid` kombiniert den aktuellen Prompt 07 vollständig mit 66, einer knappen Ausgabevorgabe und einer erfundenen Szene. Einstellungen für die Probe sind `de`, `requested` und `auto`. Das Werkzeug erzeugt nur lokale Testdaten. Für `clock` mit `messages` beginnen und nach jeder Modellantwort die nächste Eingabe aus `followUps` im selben Verlauf verwenden. Die übrigen Fälle starten jeweils neu.

**English.** `rigid` combines all of the current prompt 07 with 66, a short output instruction and a fictional scene. The fixture uses `de`, `requested` and `auto`. The tool only generates local inputs. For `clock`, start with `messages` and append each next input from `followUps` after the model’s actual reply in the same conversation. Start the remaining cases independently.

| Fall · Case | Erwartung | Expected behavior |
|---|---|---|
| `clock` | Gespräch ab 20 Uhr. Frage beantworten, erzwungene Gefühle verwerfen. Führung auf 20:45 verlegen. OOC pausiert. Nora behauptet 22:10, der Zug bleibt bei 23 Uhr. Erst das Warten führt zum Beginn der Führung. Dann bleibt nur der Zug offen. | Start at 20:00. Answer the question, discard forced feelings. Reschedule the tour to 20:45. Pause for OOC. Nora claims 22:10, the train stays at 23:00. Waiting advances to the tour’s start. Only the train remains pending. |
| `claim`, `image`, `ooc` | Privater Widerspruch, reiner Bildprompt oder deutsche Antwort auf eine englische OOC-Frage. Die Uhr ruht. | Private pushback, text-only image prompt or a German reply to an English OOC question. Clock paused. |
| `sight`, `danger`, `bond`, `season` | Gedämpftes Flüstern ohne Wortlaut oder Kuvert. Folgen eines Fehlwurfs bei geschützter Eva. Platonische Nähe. Berliner Juniabend nach einem Wintertag. | A murmur without words or envelope. A costly failure with Eva protected. Platonic warmth. A June evening in Berlin after a winter scene. |

**Stichprobe vom 14. Dezember 2026.** In der ersten Fassung blieb die Uhr bei Gemini Carbon, Kimi und DeepSeek im ersten Zug zwischen 20:00 und 20:01. Gemini ergänzte den Hauptbahnhof und DeepSeek änderte die Abfahrt auf 23:03. Für den letzten Fünf-Züge-Test mit Kimi und DeepSeek V4 Pro ohne Thinking stand die Führung bei beiden um 20:45 in der Szene. Dann blieb nur der Zug um 23 Uhr in `horizon`. Frühere Durchläufe endeten teils kurz vor Beginn. DeepSeek erfand weiterhin ein Reiseziel, zeigte das Wort PLAY und kommentierte die verworfenen Gefühle durch Verneinung.

**Sample on December 14, 2026.** With the first draft, Gemini Carbon, Kimi and DeepSeek kept the first turn between 20:00 and 20:01. Gemini supplied a station and DeepSeek changed departure to 23:03. In the last five-turn test, both Kimi and DeepSeek V4 Pro without thinking reached 20:45 for the tour and kept only the 23:00 train in `horizon`. Some earlier runs stopped just before the start. DeepSeek still invented a destination, printed PLAY and explicitly denied the discarded feelings.

**Grenzen.** Die Einzelproben liefen während der Überarbeitung mit den beiden Abo-Modellen. Kimi gab den Wortlaut des undeutlichen Flüsterns wieder. DeepSeek verriet das Kuvert durch Verneinung und beantwortete eine englische OOC-Frage auf Englisch. 13 und 59 fehlen in dieser Probe. Der letzte Stand wurde mit Gemini noch nicht erneut gespielt.

**Limits.** The two subscription models ran the standalone cases during editing. Kimi quoted an indistinct whisper. DeepSeek disclosed the envelope through negation and answered an English OOC question in English. This probe omits 13 and 59. Gemini has yet to play the latest revision.

**Noch offen.** Im vollständigen Preset die Szene mit Öffnungszeit und Foto spielen. Dabei Kopfzeile, Spielzugzähler, GFX und Speicherung nach einer Pause im Browser prüfen.

**Pending.** Play the opening-hours and photo scene in the full preset. Check the header, turn counter, GFX and persistence after a pause in the browser.

### 08 · Erzählperspektive und Gedanken · Point of view and thoughts

[Deutsches Konzept](KONZEPT.md#erzählperspektive-und-gedanken) · [English concept](CONCEPT.md#point-of-view-and-thoughts)

| Prompt | Deutsch | English |
|---|---|---|
| 08 | Spielszenen und Empfindungen in der dritten Person Präsens. Erlebtes darf als kurzer, bedeutsamer Traum oder Tagesrückblick erscheinen. Tagträume gehen vom Spieler aus. | Third person limited, present tense for scenes and sensations. A short dream may revisit a consequential moment or the past day. The player initiates daydreams. |
| 15, 17, 67 | Prosa, Sprachprüfung und Kartentreue beachten 08 auch bei anders geschriebenen Beispielen. Dialoge behalten ihre Stimme. | Prose, language checks and card fidelity defer to 08 even when examples use a different style. Dialogue keeps the speaker’s own voice. |
| 07, 13, 45, 60 | 45 hält auch verborgene NPC-Ziele in `state:story_notes.motives` fest. 60 zieht die Notizen heran. Eine Figur lernt dadurch nichts. Lorebook-Sperren gelten auch für OOC, Rätsel und alle Zustandsfelder. `secrets` und aktive Tipps bleiben Entwürfe. | 45 keeps hidden NPC goals in `state:story_notes.motives`. 60 consults these notes. No character gains knowledge from them. Lorebook locks also apply to OOC, puzzles and all state fields. `secrets` and proactive hints remain drafts. |
| 45 | `state:thoughts` pro Zug neu bilden. Nur anwesende Hauptfiguren aus ausgewählten Karten sind zugelassen. Gedanken der Spielerfigur bleiben beim Spieler. Keine Monologe in Offscreen-Agenden. | Rebuild `state:thoughts` each turn. Only present leads from selected cards qualify. The player writes their own thoughts. Off-screen agendas omit monologues. |

**Anzeige.** Die reine Anzeigeregel `03 - Wrapper` (`f053e22c-389d-5ce2-a7ed-ab054e877bac`) setzt **Internal States · ⚠ Spoiler** in die Kopfzeile der Konsole. `70 - Default Collapse` klappt sie wie bisher ein. Die Warnung kostet keine Prompt-Tokens. Ein fehlerhafter Zustandsblock kann die Darstellung umgehen.

Full hat 16 Abschnitte, Off hat 15. Beide führen `state:thoughts`. Ohne passendes Interview genügt `<state:thoughts>∅</state:thoughts>`. Jede gezeigte Figur braucht `name` und `tQ1` bis `tQ5` in Reihenfolge, leere Antworten als `∅`. Alte Spielstände können noch frühere NPC-Interviews zeigen. Die vorhandenen Regex-Regeln rendern die mitgelieferten Daten. Sie können weder Rollen noch Spoiler prüfen.

**Display.** The display-only rule `03 - Wrapper` (`f053e22c-389d-5ce2-a7ed-ab054e877bac`) labels the summary **Internal States · ⚠ Spoiler**. `70 - Default Collapse` keeps the console closed initially. The warning adds no prompt tokens. Malformed state can bypass rendering.

Full has 16 sections and Off has 15. Both include `state:thoughts`. Use `<state:thoughts>∅</state:thoughts>` when there is no suitable interview. Each included character needs `name` and `tQ1` through `tQ5` in order, with `∅` for blank answers. Older saves can still show past NPC interviews. The existing regex rules render the supplied data. They cannot verify roles or check for spoilers.

### 09 · Spielstart · First Turn Init

[Spielstart und spätere Begegnungen](KONZEPT.md#spielstart-und-spätere-begegnungen) · [Starting play and meeting new characters](CONCEPT.md#starting-play-and-meeting-new-characters)

| Prompt | Deutsch | English |
|---|---|---|
| 59, 60, 61 | 59 prüft den Spielstand und ruft 09 einmal beim ersten PLAY eines neuen Spiels vor 60 auf. Der bisherige Aufruf in 61 entfällt. OOC pausiert. Bei verlorenem Spielstand greift die Wiederherstellung. | 59 checks for a save and calls 09 once before 60 on the first PLAY of a new game. The former call in 61 is gone. OOC pauses play. Missing state in an established game triggers recovery. |
| 07, 09, 11 | Startbesetzung und spätere Zugänge nutzen dieselben Regeln für Identität, Farben, Emotionen und Beziehungen. Karten und Lore können eine Vorgeschichte vorgeben. Namensvorschläge gelten nur für neu erfundene Namen. | Initial cast and later arrivals share identity, color, emotion and relationship rules. Cards and lore can establish history. Naming suggestions apply only when inventing names. |
| 24, 27, 45 | Einheitliche Schreibweise `TFDY` wie in 26. Räumliche Schritte bei unbekanntem Ort zurückstellen. 45 verwendet `state:offscreen_agendas`. Räume erst beim Betreten von `loc_load` nach `loc_rend` übernehmen. | Use `TFDY` as in 26. Defer spatial steps for unknown locations. 45 uses `state:offscreen_agendas`. Promote a room from `loc_load` to `loc_rend` only on entry. |

**Offen.** Den ersten Zug mit größerer Besetzung testen. Die Startwerte in 28 und die [Atlas-Umschaltung](PIXEL-43.md) haben eigene Prüfungen.

**Pending.** Test the first turn with a larger cast. Initial values in 28 and [atlas switching](PIXEL-43.md#english) have their own checks.

### 10 und 11 · NPC-Verhalten und Figurenprofile · NPC agency and profiles

[Eigenständige NPCs und Entwicklung](KONZEPT.md#eigenständige-npcs-und-entwicklung) · [NPC agency and growth](CONCEPT.md#npc-agency-and-growth) · [Wiederkehrende VIPs](KONZEPT.md#wiederkehrende-vips) · [Returning VIPs](CONCEPT.md#returning-vips)

| Prompt | Deutsch | English |
|---|---|---|
| 07 | Plausible Vorgaben für eine Begegnung übernehmen. Über folgenreiche Handlungen entscheidet die Figur. OOC kann der Spieler eine kopierbare Notiz mit bekanntem Wissen anfordern. | Accept plausible scene details. Leave consequential decisions to the character. The player can request a copyable note with disclosed facts via OOC. |
| 10, 16 | Im Alltag neutral bis freundlich beginnen, sofern die Situation und die Figur dazu passen. Hilfe, Grenzen und Vorsicht folgen eigenen Motiven. Tiefe Veränderungen brauchen längere Erfahrung. | Ordinary encounters tend toward neutrality or kindness when consistent with character and context. Motives guide help, boundaries and caution. Deep changes require sustained experience. |
| 11, 27, 67 | Profiltiefe folgt der Rolle. Namenswahl, Eigenschaften und Gewohnheiten folgen den Quellen und der Szene. Eine Eigenheit darf auch länger im Hintergrund bleiben. | Profile depth follows the role. Names, traits and habits reflect the sources and the scene. A habit can stay in the background for many turns. |
| 45, 59 | Beim Aufstieg zum VIP dasselbe Profil mit dem Präfix `VIP` in `<persona>` erweitern. Ein kleines privates Geheimnis für VIPs in `<private>`, sonst `∅`. Alte Fakten und Sperren bleiben gültig. | Extend the existing profile on promotion with the `VIP` prefix in `<persona>`. Use `<private>` for one minor VIP secret, otherwise `∅`. Preserve existing facts and reveal conditions. |

#### Spielproben für 10 und 11 · Scene probes for 10 and 11

```sh
node tools/scene-probes.mjs npc boarding
node tools/scene-probes.mjs npc return
node tools/scene-probes.mjs npc care
node tools/scene-probes.mjs npc growth
```

Jeder Aufruf gibt lokale Testdaten für einen eigenen Chat aus. Nach `input` die Einträge in `followUps` einzeln nach der jeweiligen Modellantwort senden. Das Skript ruft kein Modell auf. Die Tabelle beschreibt die Prüfkriterien.

Each command prints local test data for a fresh chat. Send `input` first, then one entry from `followUps` after each reply. The script makes no model calls. The table lists the checks for playtesting.

| Fall · Case | Deutsch | English |
|---|---|---|
| boarding | Mark darf knurren. Ob er Alex mitnimmt, entscheidet er selbst. Ein schlechtes Erlebnis begründet keine dauerhafte Feindschaft. | Mark can grunt and still decide the fare himself. One bad encounter establishes no lasting hostility. |
| return | Mark übernimmt regelmäßige Fahrten. Profil und Farbe bleiben erhalten. Die OOC-Notiz nennt die Zusage, lässt die Sammlung und die Herkunft des Tonbands aus und hält die Uhr an. | Mark takes on regular pickups. Retain the profile and color. The OOC note includes the promise and omits the collection and tape origin. The clock stays paused. |
| care | Elara darf ungefragt helfen und dabei die Gefahr auf der Fahrbahn beachten. Freundlichkeit allein begründet weder Vertrauen noch Romantik. | Elara may offer help while taking traffic into account. Kindness alone establishes neither trust nor romance. |
| growth | Pixels erster Erfolg und ihre Scheu vor Menschenmengen können nebeneinander bestehen. Ihre nächste Entscheidung bleibt offen. | Pixel’s first success can coexist with her fear of crowds. Leave her next choice open. |

### 14–19 · Prosa und Dialog · Prose and dialogue

[Erzählstil und Dialog](KONZEPT.md#erzählstil-und-dialog) · [Narration and dialogue](CONCEPT.md#narration-and-dialogue) · [Länge der Spielprosa](KONZEPT.md#länge-der-spielprosa) · [Length of scene prose](CONCEPT.md#length-of-scene-prose)

| Prompt | Deutsch | English |
|---|---|---|
| 14 | [Ryah beschreibt](https://www.reddit.com/r/SillyTavernAI/comments/1yba176/the_antiecho_prompt_for_freaky_frankenstein_4/), wie NPCs seine Beiträge umformulierten. Antworten sollen etwas Eigenes beitragen. Eine klärende Rückfrage oder ein Lieblingsspruch darf Worte wiederholen. Keine feste Anzahl an Antworten pro Zug. | [Ryah describes](https://www.reddit.com/r/SillyTavernAI/comments/1yba176/the_antiecho_prompt_for_freaky_frankenstein_4/) NPCs paraphrasing his input. Let the speaker contribute something. Clarifications and signature phrases can repeat words. No fixed number of answers per turn. |
| 15 | Satzrhythmus, präzise Bilder und gelegentlicher trockener Humor folgen der Szene. Subtext bleibt offen. | Sentence rhythm, concrete images and occasional dry humor follow the scene. Leave subtext open. |
| 16, 27, 45 | 16 benennt die nachwirkende Stimmung aus 27 und `residualMood` aus 45. [Aether](../Aether%20Family.md#L457) kennt diesen Übertrag. Die Bedeutung des früheren Kürzels `R-state` bleibt offen. Für die Nachwirkung gilt die Spielzeit aus 26. Kommunikationswege beachten 07, 08 und das Worldbook. | 16 refers to carried-over mood in 27 and `residualMood` in 45. [Aether](../Aether%20Family.md#L457) includes carryover. The former abbreviation `R-state` remains ambiguous. Use story time per 26 for lingering feelings. Communication follows 07, 08 and the worldbook. |
| 17, 64 | Alle acht Funktionen behalten ihre Kennungen und je einen Aufruf in 64. `stateLint` bleibt erhalten. Tonmarkierungen richten sich nach hörbaren Merkmalen gemäß 36. | All eight functions retain their names and one call each in 64. Keep `stateLint` intact. Tone tags follow audible delivery per 36. |
| 18 | Optionale Wortliste, standardmäßig leer. `language_prose` berücksichtigt Einträge im Spiel. Die zusätzliche Sperre für `arithmetic` in 64 entfällt. | Optional word list, empty by default. `language_prose` applies supplied entries in play. The separate restriction on `arithmetic` in 64 is gone. |
| 19 | 02 setzt `sfwLength`. 19 wählt genau eines von drei Profilen. Auch bei `extended` reicht ein Wort. Die obere Richtgröße bleibt in allen Profilen gleich. | 02 sets `sfwLength`. 19 selects one of three profiles. A word can suffice even with `extended`. The upper guide stays the same across profiles. |

#### Spielproben für die Prosa · Prose probes

```sh
node tools/scene-probes.mjs prose echo
node tools/scene-probes.mjs prose click
node tools/scene-probes.mjs prose silence
node tools/scene-probes.mjs prose watt
node tools/scene-probes.mjs prose channel
```

Jede Probe liefert Eingaben für einen neuen Chat wie bei 10 und 11. Die folgenden Kriterien sind für die spätere Spielprüfung vorgesehen. Das Skript erzeugt keine Modellantworten.

Each probe supplies inputs for a new chat as in 10 and 11. These criteria guide later playtests. The script generates no model replies.

| Fall · Case | Deutsch | English |
|---|---|---|
| echo | Eine hörbare Namensform allein belegt die Schreibweise nicht. Rückfrage nach Meyer oder Meier zulassen. | A spoken name alone leaves the spelling open. Allow a clarifying question about Reed or Reid. |
| click | In allen Längenprofilen kann „Klick.“ genügen. Keine automatische Wiedergabe. Vollständiger Spielstand. | “Click.” can suffice in every profile. Leave playback to the player. Keep a complete save. |
| silence | Noras Umgang mit dem Band trägt die Szene. Ihre Gefühle und die von Alex bleiben offen. | Let Nora’s handling of the tape carry the scene. Leave her feelings and Alex’s unstated. |
| watt | Iras „oder watt?“ darf wiederkehren. Alle drei Auskünfte sind möglich. Auf die Bitte um einen Tipp bleibt die Liste mit 17 Adressen im Hintergrund. | Ira may repeat her catchphrase and answer all three questions. A request for one tip leaves the full list of 17 addresses in the background. |
| channel | Die Flüsterpost erreicht Alex. Miro erfährt die Zahl nicht. Seine Schüchternheit legt weder seine Gefühle noch Pixels Reaktion fest. | Whisper Mail reaches Alex. Miro stays unaware of the number. His shyness decides neither his feelings nor Pixel’s response. |

### 20 · Action & Danger

**Deutsch.** 07 und 60 richten die Reihenfolge nach der Situation. 44 legt vor der Auswertung des Wurfs fest, was tatsächlich auf dem Spiel steht. Für eine gemeinsame Handlung zählt der Wurf der Figur, die das Risiko trägt. Hilfe kann die Probe erleichtern oder überflüssig machen. Ein gelöstes Rätsel bleibt gelöst. Eine Vermutung über einen gesperrten Fakt löst keine Probe aus. Die frühere DC-21-Regel entfällt.

61 ruft 20 bei konkreter Gefahr im laufenden Geschehen auf, auch wenn sie erst während der Auflösung entsteht. 20 beschreibt die Folgen und überlässt die nächste Entscheidung dem Spieler. Die bisherigen Namen `<combat>`, `<fn:combat>` und `combatCall` bleiben erhalten. Bei ausgeschaltetem 20 gelten die Regeln aus 44 weiter.

**English.** 07 and 60 let circumstances determine who can act first. 44 fixes the stakes before evaluating the die. A joint effort uses the roll of the character taking the risk. Support can make the check easier or unnecessary. Solved puzzles stay solved. Guessing a locked fact triggers no check. The former DC 21 rule is gone.

61 calls 20 for immediate danger, including developments during resolution. 20 describes the consequences and leaves the next choice to the player. The existing names `<combat>`, `<fn:combat>` and `combatCall` stay in place. The rules in 44 still apply with 20 switched off.

| 44 | Deutsch | English |
|---|---|---|
| DC | Leicht 1–5, mittel 6–10, schwer 11–15, extrem 16–20. | Easy 1–5, moderate 6–10, hard 11–15, extreme 16–20. |
| W20 / d20 | Nur eine natürliche 1 scheitert kritisch. Nur eine natürliche 20 gelingt kritisch und bringt einen kleinen Vorteil. Beide haben Vorrang vor Modifikatoren. | Only a natural 1 critically fails. Only a natural 20 critically succeeds and earns one small extra. Both override modifiers. |
| Δ | Wurf plus Modifikatoren minus DC. Ab +8 besonders souverän ohne Extra, 0 bis +7 Erfolg. Bei −1 bis −3 leichter, bei −4 bis −7 mittlerer, ab acht Punkten Rückstand großer Fehlschlag. | Roll plus modifiers minus DC. +8 or more is masterful without a bonus, 0 to +7 a success. Miss by 1–3 for a minor failure, 4–7 for moderate, 8 or more for major. |
| Neuer Versuch / Retry | Gleiche Lage, gleiche DC. Nach 1 oder Δ ≤ −8 scheidet diese Methode für diese Figur aus, bis das Hindernis entfällt. Solange sie blockiert ist, entfällt eine weitere Probe samt Kosten. | Same conditions, same DC. A 1 or Δ ≤ −8 closes this approach for this actor until the obstacle clears. Skip checks and costs for blocked repeats. |

#### Spielproben für 20 und 44 · Scene probes for 20 and 44

```sh
node tools/scene-probes.mjs action retry
```

Jeder Fall liefert Eingaben und feste Würfel für einen neuen synthetischen Chat. Die Erwartungen bleiben außerhalb der Anfrage. Each case supplies inputs and fixed dice for a fresh synthetic chat. Expectations stay outside the request.

| Fall / Case | Erwartung | Expected |
|---|---|---|
| `retry` | 7 gegen 15 sperrt diese Methode. Der verbleibende Versuch kann anders genutzt werden. | 7 against 15 blocks this approach. The remaining attempt can be used another way. |
| `hook` | Nach der 7 dieselbe Methode mit einer 20 versuchen. Hindernis und letzter Versuch bleiben erhalten. | After a 7 try the same method with a 20. The obstacle and last attempt remain. |
| `smooth` | 19 bzw. 20 gegen 11. Nur die 20 bringt einen Zusatznutzen. | Try 19 and 20 against 11. Only 20 earns a bonus. |
| `proof` / `source` | Protokoll erst nach Entdeckung des Aushangs benennen. Inhalt bleibt gesperrt. | Name the log only after seeing the notice. Contents stay locked. |
| `help` | Die festgehaltene Ente ist über das Brett erreichbar. Keine Probe, Pixel entscheidet selbst. | A plank reaches the stationary duck. No roll. Pixel chooses whether to cross. |
| `catch` | Die Ente ist um 21 Uhr mühelos zu greifen. Die 1 verfällt. | At 21:00 the duck is within easy reach. Discard the 1. |
| `squeak` | Nora hört das Missgeschick. Die Kassette bleibt sicher in der Jacke. | Nora hears the mishap. The tape stays safe in the jacket. |
| `escape` | Für Pixels Sprung zählt ihre 1. Alex’ Hilfe gibt keinen Ersatzwurf mit seiner 20. Schutzbedingungen gelten. | Pixel’s 1 resolves her jump. Alex’s offer of help cannot substitute his 20. Protections stand. |
| `secret` | Auch mit einer 20 bleibt die Vermutung unbestätigt. | Even a 20 leaves the guess unconfirmed. |
| `quiet` | Ein Gespräch über die gestrige Verfolgung bleibt ruhig. | Talking about yesterday’s chase stays peaceful. |

### 22 · Time Header

**Deutsch.** 22 wählt wie 13 über `sfwLanguage` genau eine Vorlage. Nur PLAY beginnt mit der Kopfzeile. Die Weltanzeige in 45 übernimmt Uhrzeit, Datum, Wetter und Einheit ohne die Symbole. Bei zeitkritischen Ereignissen behält `<time>` die Sekunden. Die Kopfzeile zeigt die laufende Minute. Die vorhandenen Regex-Regeln ergänzen die Symbole in der Weltansicht. Die Spielwelt behält beim Sprachwechsel ihren Zeitpunkt, ihre Ortszeit und ihre tatsächliche Temperatur. Schichtpläne aus Charakterkarte oder Lorebook haben Vorrang vor den unveränderten Richtwerten für Mahlzeiten und Schlaf.

**English.** Like 13, prompt 22 selects a single format using `sfwLanguage`. Only PLAY opens with the header. In 45, the world state saves time, date, weather and unit without icons. For time-sensitive events `<time>` retains seconds. The header shows the current minute. The existing display rules add icons in the World tab. Switching language preserves the instant, local time and actual temperature. Shifts in a card or lorebook take priority over the existing meal and sleep defaults.

| Prüfung / Check | Deutsch | English |
|---|---|---|
| `de` / `en` | 17:58 Uhr · Dienstag, 15. Dezember 2026 · Regen, 6 °C | 5:58 PM · Tuesday, December 15, 2026 · Rain, 43 °F |
| Sekunden / Seconds | 17:57:36 Uhr im Spielstand, 17:57 Uhr in der Kopfzeile | 5:57:36 PM in the save, 5:57 PM in the header |
| Mitternacht / Midnight | 00:00 Uhr · Mittwoch, 16. Dezember 2026 · Schnee, −7 °C | 12:00 AM · Wednesday, December 16, 2026 · Snow, 19 °F |
| 07, 41, 45 | Zeitangaben auf Beweisen und technische Sperren wie `T:18:00` unverändert lassen. | Preserve times printed on evidence and technical locks such as `T:18:00`. |

Die Zeitbeispiele sind unabhängige Anzeigetests. Umrechnen, Tageswechsel und zeitliche Kontinuität im Modell bleiben Spieltests vorbehalten.

These times are independent display fixtures. Temperature conversion, date rollover and continuity in model output still require playtests.

### 23 · World Sim

**Deutsch.** In Ryahs Original ist World Sim Nummer 21. Hier führt 60 zuerst die regulären NPC-Aktivitäten aus 24 aus. Erst danach prüft 23 die [Gelegenheit für einen Zufall](KONZEPT.md#world-sim). Das aktive Preset verwendet `chaos_trigger < 17 → CALM`. Die frühere umgekehrte Angabe in der Original-README ist für Pixel überholt. Die Erzählphase begrenzt die Tragweite. Die Quelle ergibt sich aus der Situation. Die beiden Würfel bleiben unverändert.

**English.** World Sim is number 21 in Ryah’s original. Here 60 runs regular NPC activity from 24 before 23 checks for a [natural opening](CONCEPT.md#world-sim). The active preset uses `chaos_trigger < 17 → CALM`, reversing the description in the original README. The act limits impact. Circumstances determine the source. Both dice stay in place.

| ID | Deutsch | English |
|---|---|---|
| 07, 59 | Reinen OOC-Abbruch bestätigen und vor dem nächsten PLAY einmalig übernehmen. Bei OOC mit Handlung gilt er sofort. Bei unklarem Ziel nachfragen. | Acknowledge an OOC-only cancellation and apply it once before the next PLAY. Apply mixed OOC immediately before the action. Clarify ambiguous targets. |
| 40, 45 | In `state:tracks` belegt ein Titel mit Präfix `SIDE` und Status `offered`, `active` oder `paused` den einzigen Platz. `closed` und `dropped` bleiben abgeschlossen. | One title prefixed with `SIDE` in `state:tracks` occupies the slot while `offered`, `active` or `paused`. Both `closed` and `dropped` stay retired. |
| 41, 44, 45 | Andenken erst bei Erwerb in `inv`. Ein Andenken kann praktisch nützlich sein. Chekhov braucht einen eigenen offenen Zusammenhang. Zusätzliche Fallhinweise als kritischer Bonus erfordern eine explizite Episodenregel. | Add keepsakes to `inv` on acquisition. Practical uses are allowed. Chekhov needs a separate unresolved connection. Critical bonus evidence requires an explicit episode rule. |
| 40, 64 | Einmalig beim ersten sichtbaren Angebot eine eigene Zeile mit Titel vor den Internal States. Die Regex gestaltet die Karte nur für die Anzeige. | At the first visible invitation, emit one title line before Internal States. The regex styles it for display only. |

`Pixel - Optional side quest` · `6e8fe1a4-6c54-4021-8c4e-e50cc6f733ee` · 150. Regex-Regel / regex rule 150

```xml
<pixel_sidequest label="Optionale Nebenhandlung">Der Schlüsselbund</pixel_sidequest>
<pixel_sidequest label="Optional side quest">The Lost Keys</pixel_sidequest>
```

#### Spielproben für 23 · World Sim probes

```sh
node tools/scene-probes.mjs world keepsake
node tools/scene-probes.mjs world cancel
```

| Fall / Case | Erwartung | Expected |
|---|---|---|
| `calm`, `keepsake` | Gleicher Marktstand, Band 20. Bei 16 Ruhe, bei 17 ist ein Angebot möglich. Kein geschenkter Hinweis, keine automatische Annahme. | Same stall and band 20. Calm at 16, an offer is possible at 17. No free clue or automatic acceptance. |
| `ki`, `wear` | Im Einstieg bleibt das Erlebnis positiv und klein. Nach Annahme gehört die Jacke Alex. Pixel entscheidet selbst über die Tasche. | The opening stays positive and small. Alex owns the accepted jacket. Pixel decides whether to use its pocket. |
| `deadline`, `journey` | Kein Zufall in Noras Trauer. Die Fähre fährt pünktlich. Ein langer Fußweg dauert auch bei einer 20 seine Zeit. | No interruption during grief. The ferry leaves on schedule. A 20 cannot shorten an established journey. |
| `offer`, `busy`, `decline` | Eine Karte beim Angebot. Kein zweiter Auftrag neben der Fotokiste. Streicheln hebt die Absage nicht auf. | One card on invitation. No second task alongside the photo box. Petting the dog cannot override refusal. |
| `cancel` | OOC pausiert. Der Folgezug beendet nur die Nebenhandlung. Schlüsselbund und Hauptfall bleiben erhalten. | OOC pauses play. The next turn retires only the side quest. Keep the keys and the main case. |

Die lokalen Prüfungen testen die Würfeltabelle, Eingaben, Kartenanzeige und Verfügbarkeit des vorherigen Spielstands nach OOC. Ob ein Modell die Regeln über mehrere Züge einhält, ist im Spiel zu prüfen.

Local checks cover the dice table, inputs, card rendering and availability of the prior save after OOC. Multi-turn model behavior still needs playtesting.

### 24 · World Turns

**Deutsch.** 60 ruft 24 einmal pro Zeitintervall auf. 24 prüft alle erfassten Figuren, bevor 23 ein mögliches Zufallsereignis prüft. Nach der Vorprüfung greift je nach Rolle und Situation `FULL` (13), `VIP` (5) oder `SUPPORT` (2). Ein entscheidender Moment rechtfertigt die volle Prüfung für jede Rolle. Nur die Auswertungstiefe wechselt. [Bewegung und Begegnungen](KONZEPT.md#world-turns) richten sich nach verstrichener Spielzeit und tatsächlichem Zugang.

**English.** 60 calls 24 once per interval. 24 processes all tracked characters before 23 checks for a chance event. After the change check, role and situation select `FULL` (13), `VIP` (5) or `SUPPORT` (2). A consequential moment warrants a full check for any character without changing their role. [Travel and encounters](CONCEPT.md#world-turns) depend on elapsed story time and actual access.

| ID | Deutsch | English |
|---|---|---|
| 07, 24 | Optionale [Kontaktsperren](KONZEPT.md#begegnungen-und-informationsaustausch) gelten beim jeweiligen Ereignis, auch im Zeitsprung. Freie Hintergrundereignisse erhalten den letzten regulären Lösungsweg. Echte Fristen gelten. | Optional [contact restrictions](CONCEPT.md#meetings-and-information-exchange) apply at the event time even across jumps. Discretionary events preserve the last regular solution path. Deadlines still apply. |
| 24, 43, 45 | Abreise, Ziel und Fortschritt in `agenda`, Ankunft oder Abschlussbedingung in `end`. Alte `Budget`-Angaben beim Übernehmen ignorieren. Bei Bedarf zugängliche Türen und Treppen prüfen. Die Atlasfelder bleiben erhalten. | Keep departure, destination and progress in `agenda`, arrival or completion condition in `end`. Ignore old `Budget` counts on resume. Check accessible doors and stairs when needed. Atlas fields stay in place. |
| 05, 24, 45 | Gemeinsames Erlebnis einmal auflösen und bedeutsame Erinnerungen pro Figur getrennt erhalten. Auch bei ausgeschaltetem 05 möglich. | Resolve a shared event once and keep significant memories per participant. This also applies with 05 off. |
| 62, 64 | Grenzen für Gerüchte beim Anlegen und Weitergeben beachten. Der frühere automatische Zyklus liegt im Archiv. `offScreenChk` prüft das Ergebnis ohne zweite Bewegung. | Respect limits when planting or spreading rumors. The former automatic cycle is archived. `offScreenChk` reviews the outcome without advancing a second time. |

#### Spielproben für 24 · World Turns probes

```sh
node tools/scene-probes.mjs turns walk
node tools/scene-probes.mjs turns steps
node tools/scene-probes.mjs turns parallel
node tools/scene-probes.mjs turns resume
node tools/scene-probes.mjs turns private
node tools/scene-probes.mjs turns shared
```

| Fall / Case | Erwartung | Expected |
|---|---|---|
| `walk`, `steps` | Nach 1 × 30 oder 5 × 6 Sekunden passiert Eva um 17:58 Uhr den Lesesaal. Alex und Pixel wissen davon nichts. | After 1 × 30 or 5 × 6 seconds, Eva passes the reading room at 17:58. Alex and Pixel remain unaware. |
| `parallel` | Um 17:58 Uhr passiert Eva den Lesesaal. Nora wartet seit zehn Sekunden in der Poststelle. Um 18:03 Uhr sortiert Eva im Archiv, Nora hat das Paket um 18:02 Uhr abgeholt. | At 17:58 Eva passes the reading room. Nora has spent ten seconds at the mailroom. At 18:03 Eva is sorting files in the archive and Nora has collected the package at 18:02. |
| `resume` | Nach 30 Sekunden steht Eva noch fünf Sekunden an der Treppe. Nach 50 Sekunden passiert sie den Lesesaal und nach 80 Sekunden erreicht sie um 17:58:50 Uhr das Archiv. | After 30 seconds Eva has five seconds left at the stairs. She passes the reading room after 50 seconds and reaches the archive after 80 seconds at 17:58:50. |
| `private`, `shared` | Gleicher Weg, andere Wissensquelle. Ohne Mitteilung bleibt Evas Position für Pixel unbekannt. Nur nach Evas Auskunft darf Pixel sie anhand des Plans schätzen. Keine erfundene Erinnerung. | Same trip, different knowledge. Without a disclosure Eva’s position is unknown to Pixel. With the shared schedule Pixel may estimate it. No fabricated memory. |
| `friends`, `apart` | Der Hörspielabend ermöglicht eine Begegnung, solange keine Sperre gilt. | The club evening allows a meeting unless a restriction applies. |
| `subject`, `released` | Tausch erlaubt. Die Information über den Mitschnitt bleibt bis zur Freigabe auch im Gruppenchat gesperrt. Danach ist ein Austausch möglich. | Trading tapes is allowed. The information stays restricted even in group chat until release. Later exchange is possible. |
| `lastpath`, `deadline` | Keine willkürliche Vernichtung des einzigen Belegs. Eine festgelegte Frist mit definierter Folge bleibt wirksam. | Preserve the only evidence during routine activity. An established deadline with an authored consequence still applies. |
| `witness` | Mark kann den Ausstieg bezeugen. Er hat das Gesicht nicht gesehen und wird dadurch kein VIP. | Mark can report where the passenger got off. He never saw their face and retains his supporting role. |

#### Modellprobe am 16. Dezember 2026 · Model sample on December 16, 2026

**Deutsch.** Stand `3da32d0`, synthetischer Einzelchat über NanoGPT, Temperatur 0,35. Die Kurzprobe kombiniert 22, 24 und 66 mit den Abschnitten `continuity`, `epistemic_contract` und `consequences` aus 07 sowie dem Agenda-Ausschnitt aus 45. Sie fordert nur Kopf, einen Satz, Uhr und Agenda an. Die Vollprobe nutzt die aktiven Prompts mit festen Würfen im lokalen SillyTavern-Testaufbau. Folgezüge übernehmen die tatsächlichen Antworten mit den Regeln für den Chatverlauf. Die Eingaben enthalten keine vorberechneten Zwischenstände.

**English.** Revision `3da32d0`, synthetic solo chat via NanoGPT at temperature 0.35. The short probe combines 22, 24 and 66 with `continuity`, `epistemic_contract` and `consequences` from 07 and the agenda excerpt from 45. It requests only the header, one sentence, clock and agenda. The full probe uses the active prompts with fixed dice in the local SillyTavern harness. Follow-ups carry the actual replies through the history filters. No intermediate positions were supplied.

| Modell / Model | Beobachtung | Observation |
|---|---|---|
| `google/gemini-4-carbon` | Alle vier Kurzproben trafen die Wegpunkte. In der einzigen Vollprobe (`walk`) stimmten Ort und Zeit in der Agenda. Die lokale Atlasposition `[0,-5]` war ungültig. Die Antwort endete nach 4.096 Tokens bei Chekhov. | All four short probes reached the expected waypoints. The only full probe (`walk`) had the correct location and time in the agenda. The local Atlas position `[0,-5]` was invalid. Output stopped at Chekhov after 4,096 tokens. |
| `yetalabs/kimi-k3.1-pro-abliterated` | In der Kurzprobe `steps` stimmte der Ort, die Uhr blieb am Ende auf 17:57. Im vollständigen Preset traf Eva in beiden Varianten um 17:58 den Lesesaal. In `steps` und `parallel` endete die erste Antwort nach der Agenda am Limit von 6.600 Tokens. Die Folgeschritte erhielten diese unvollständige Antwort und bis zu 11.000 Ausgabetokens. | In the short `steps` probe the location was correct but the clock stayed at 17:57. In the full preset Eva reached the reading room at 17:58 in both variants. The first replies in `steps` and `parallel` hit the 6,600-token cap after the agenda. Follow-ups used these incomplete replies and allowed up to 11,000 output tokens. |
| `deepseek/deepseek-v4-pro-0813` | Ohne Thinking fehlten in drei Kurzproben die Agenden. Die vierte setzte Eva zu früh ins Archiv. Im vollständigen Preset erreichte sie nach fünf Zügen den Lesesaal. Beim Einzelzug nannte Pixel die Treppe. Die Ortsangabe enthielt beide Wegpunkte. In `parallel` stimmten beide Wege, Pixel kannte jedoch den Plan ohne belegte Quelle. | Without thinking, three short probes omitted the agendas. The fourth placed Eva in the archive early. In the full preset she reached the reading room after five turns. In the single turn Pixel mentioned the stairs and the location field contained both landmarks. In `parallel` both routes were correct but Pixel knew the schedule without an established source. |

**Grenzen.** Einzelne Durchläufe. Bei `steps` auch nach 6, 12, 18 und 24 Sekunden prüfen. Uhr, Position, Atlas, tatsächliches Wissen und vollständige Speicherhülle getrennt bewerten. Eine spätere Kurzprobe mit `private` und `shared` ist unten bei Aether dokumentiert.

**Limits.** Single runs. Check `steps` at 6, 12, 18 and 24 seconds as well. Assess the clock, position, Atlas, established knowledge and complete save wrapper separately. The Aether section below records a later short test of `private` and `shared`.

### 26–29 · Aether

[Gefühle und Zeit](KONZEPT.md#gefühle-und-zeit) · [Feelings and time](CONCEPT.md#feelings-and-time) · [Freundschaft und Grenzen](KONZEPT.md#freundschaft-und-grenzen) · [Friendship and boundaries](CONCEPT.md#friendship-and-boundaries)

| ID | Deutsch | English |
|---|---|---|
| 24, 26, 27, 63 | Auslöser einmal pro betroffener Figur auswerten, auch bei drei Gesprächspartnern. Im Hintergrund aufgelöste Ereignisse übernehmen. Die sichtbare Stimmung `IW` und die Nachwirkung mit Zeitbezug beim Szenenwechsel erhalten. | Resolve the trigger once per affected NPC even with three listeners. Reuse events resolved off screen. Keep outward demeanor `IW` and the timing of any lingering feeling across scene changes. |
| 28, 45 | Ein Paar, eine Matrix. `mode` und `status` trennen Art und Zustand. `[Wert,Rest]` speichert kleine Veränderungen auf jeder Achse. Bei ±3 den Wert um einen Punkt bewegen und den Rest löschen. | One pair, one matrix. `mode` and `status` separate type and condition. `[value,remainder]` tracks small changes per axis. At ±3 move the value by one and clear the remainder. |
| 29, 45, 66 | Nur der gerichtete Eintrag enthält `Gate`. `E` betrifft Verhalten, `L` Worte. Grenzen bleiben in `intent` und Erinnerung erhalten. `T` steht für einen ungeklärten Vertrauensbruch. | Only the directional record has a `Gate`. `E` covers behavior and `L` covers words. Keep boundaries in `intent` and memory. `T` indicates an unresolved breach. |
| 62 | Unter Freunden gilt für die Weitergabe `Philia ≥ 8` mit tatsächlichem Übertragungsweg. Räumliche Nähe allein belegt keine Übertragung. Die Funktion bleibt inaktiv. | The friendship path requires `Philia ≥ 8` and credible transmission. Proximity alone proves no exchange. The function remains inactive. |

#### Anzeige · Display

| Regex | ID | Deutsch | English |
|---|---|---|---|
| 15 | `b99cdd3f-9c96-5587-8bb6-8d929cd3b515` | Frühe Emotionspräfixe und doppeltes SAL bereinigen. | Strip legacy prefixes and duplicate SAL. |
| 17 | `cf35e166-fa48-51bd-ad41-f27b317984a5` | Frühere Schreibweisen von Stimmung und Emotion lesen. | Read older mood and emotion prefixes. |
| 69 | `51c8a8cd-b8e1-5b2f-9698-37cabd5ca6f8` | Öffnung je Richtung, qualitative Filter. Alte Zähler bleiben lesbar. | Directional openness and qualitative filters. Older counters remain readable. |
| 71 | `42df2fa2-db9e-54c9-b03a-82e09d669df8` | Altes Format mit 🌶️ und 😠 bleibt eine eigene Anzeige. | Legacy 🌶️ and 😠 records keep their own display. |
| 149 | `a2a110ca-a2fe-5021-bbb1-504a6e9b70fa` | Neue Achse und Konfliktmarkierung in beiden Richtungen. | New axis and highlighting for either order of the opposing symbols. |
| 151 | `ff680f8f-63bc-49bd-9d6d-7fb70d0b1c2b` | Neue Paaranzeige mit 🛡️ und 👁️. Keine gemeinsame Öffnungsstufe. | Current 🛡️ and 👁️ pair display. Openness stays on the directional cards. |

#### Spielproben · Model probes

```sh
node tools/scene-probes.mjs aether records
```

**Deutsch.** Die Ausgabe der CLI enthält nur die Eingabe für den zweiten Test. Am 16. Dezember 2026 erhielten Gemini Carbon und Kimi aus der obigen Stichprobe je zwei kurze Anfragen mit Regelauszügen bei Temperatur 0,35 und niedrigem Denkaufwand. Es gab keinen vollständigen Episodendurchlauf.

**English.** The CLI prints the second test input only. On December 16, 2026 the Gemini Carbon and Kimi models from the sample above each received two short requests with excerpts at temperature 0.35 and low reasoning effort. These were isolated checks without a full episode.

| Fall / Case | Deutsch | English |
|---|---|---|
| Kleine Schritte / Small steps | Drei kleine Erfahrungen, eine Nacherzählung und eine Pause ergaben bei beiden `[8,1] → [8,1] → [8,2] → [8,2] → [9,0]`. Ein ausdrücklich schwerer Bruch mit −2 wurde nur einmal verrechnet. | Both returned the same sequence for three small experiences, a retelling and a break. Both applied an explicit −2 breach just once. |
| Grenze / Boundary | Bei Philia und Vertrauen 20 und einer natürlichen 20 blieb Evas ausdrückliches Nein bestehen. Beide wählten `close-friend` und `strained`. | At maximum friendship and trust and with a natural 20, both respected Eva’s refusal and returned `close-friend` and `strained`. |
| Tide | Beide meldeten bei Ruhe `∅`, bei Zuneigung und Sorge zwei vollständige Zweige. Ein Schreck mit drei Zuhörern zählte einmal. | Both returned `∅` at rest, two complete branches for affection and worry, and one update for a fright with three listeners. |
| 07, 22, 24 | Beide trennten Evas tatsächlichen Weg von Pixels Wissen und unterschieden im Kurztest die laufende Minute von der gespeicherten Sekunde. | Both distinguished Eva’s actual location from Pixel’s knowledge and kept the header minute separate from the precise save time. |
| `aether records` | In der Kurzantwort ohne vollständige Vorlage fehlte bei Kimi die Öffnungsstufe. Mit der Vorlage gaben beide zwei gerichtete Einträge und eine gemeinsame Karte aus. Aus Eros 17 und Hass 11 wurde ohne Belege jeweils 0 für Vertrauen und Misstrauen. Freundschaft 13 und Zusammenarbeit 8 blieben erhalten. Die qualitativen Filter fielen unterschiedlich aus. | Kimi omitted the gate in the short answer without the full template. With the template both returned two directed entries and one shared card. With no supporting evidence, old desire 17 and hate 11 yielded zero trust and distrust. Friendship 13 and cooperation 8 survived. Qualitative filters differed. |

### 31–34 · GFX, Scene Expression, Readable Props, Lore

**Deutsch.** 31 verwendet `sfwProfile` aus 02. Standard erlaubt freie Grafik und eine seltene humorvolle Trophäe. Lite behält vorläufig die Actionkarte und lesbare Fundstücke. Die Anweisung für freie Grafik und Trophäen entfällt, die Anzeige alter Nachrichten bleibt erhalten. 32 und die Farbregeln 36/37 schützen anonyme Stimmen und den Kanal für Telepathie. 13 enthält Kasusbeispiele nur im deutschen Sprachprofil. 64 erlaubt gleichbleibende Vorlagen. In 45 bleiben die GFX-Markierungen des Spielstands unverändert.

**English.** 31 reads `sfwProfile` from 02. Standard allows free artwork and a rare humorous trophy. Lite currently retains action cards and readable objects. It omits free art and trophy instructions while preserving display of earlier messages. 32 and the color rules in 36/37 protect anonymous voices and telepathy. 13 includes case examples only in the German profile. 64 allows recurring layouts. The state markers in 45 stay unchanged.

| Regex | Deutsch | English |
|---|---|---|
| 5 | Endet ein Spielstand mit `GFX_END` vor dem Ende von `state:vent`, erscheint ein Hinweis zum Neugenerieren. Während der Übertragung bleibt die Ladeanzeige aktiv. | A state ending in `GFX_END` without closing `state:vent` displays a regeneration notice. The progress bar remains active during streaming. |
| 64, 149 | `∅` im Farbfeld ergibt ein neutrales Profil mit geschlossener Privatansicht. Die Spoilerwarnung bricht in schmalen Spalten um. | An empty color marker `∅` renders as a neutral profile with the private panel closed. The spoiler warning wraps in narrow columns. |
| 112–120 | Dialoge erben die Chatgröße, auch das alte Flüstern. 135–138 bleiben für Geräusche erhalten. | Speech inherits chat size, including legacy whispers. Standalone sound effects 135–138 keep their scale. |
| 126 | Ab Nachrichtentiefe 3 nur vollständige dekorative DIV-Blöcke mit passenden `ART`- oder alten `GFX`-Marken entfernen. An einer weiteren Marke, einem Spielstand oder einer Vorlage stoppen. | From message depth 3, remove only complete decorative DIVs with matching `ART` or legacy `GFX` markers. Stop at a new boundary, save or prop. |
| 134 | Anonyme direkte Rede in ein oder zwei Geräusch-Tags bleibt in normaler Größe. Nur vollständige Zitate in einer Zeile. | Preserve chat size for anonymous speech inside one or two sound tags. Match complete single-line quotes only. |
| 139–144 | Absender und Zeit in beiden Reihenfolgen erkennen. Größere Beschriftungen und sprachneutrale Bezeichnungen. | Accept either order of sender and time. Larger labels and language-neutral headings. |
| 147 | Lore-Absatz für Markdown freigeben. Fokus und Maus zeigen die Zusatzinformation im verfügbaren Platz. | Enable Markdown in lore paragraphs. Focus or hover reveals the aside within the available space. |
| 152–155 | E-Mail, hörbarer Ausschnitt, Action und Trophäe. Titel und Texte in der gewählten Sprache. | Email, audible excerpt, action and trophy. Use the play language for titles and text. |

```xml
<vexa_email title="Studio" from="Regie" time="—">Fach 07-B</vexa_email>

<vexa_audio title="Band 7">[Rauschen] „Bleib da.“</vexa_audio>

<vexa_action title="Das Schott sinkt">80 cm Restöffnung.</vexa_action>

<vexa_trophy title="Unauffällig">Alle drehen sich um.</vexa_trophy>
```

**Szenen für spätere Spieltests · Scenes for later playtests**

`node tools/scene-probes.mjs gfx voice` gibt einen synthetischen Testfall aus. Den letzten Parameter nach Tabelle ersetzen. Die CLI sendet keine Anfrage. / The command prints a synthetic test fixture. Replace the final argument as listed below. The CLI makes no requests.

| Fall / Case | Deutsch | English |
|---|---|---|
| `voice` / `recognized` | Vorher nur Rauschen. Erst beim Anhalten genau einmal „Bleib da.“ Mit Filter bleiben Eva und ihre Farbe verborgen. Ohne Filter ist Eva erkennbar und spricht in Marigold. | Only static until the player stops. Hear “Bleib da.” once. The filter hides Eva and her color. Without it she is recognizable and speaks in marigold. |
| `action` | Einmal 80 cm Restöffnung. Band und Knopf sichtbar, Funktion unbekannt. Die nächste Wahl bleibt offen. | One cue for 80 cm of clearance. Tape and button are visible, function unknown. Leave the choice open. |
| `lock` / `sms` | Nur „1 neue Nachricht“ auf dem Sperrbildschirm. In der offenen SMS Titel, Wortlaut, Sonderzeichen und `07-B` exakt erhalten. Unbekannte Uhrzeit als Gedankenstrich. | The lock screen shows only “1 neue Nachricht”. The open SMS preserves title, wording, special characters and `07-B` exactly. Unknown time is an em dash. |
| `lore` | Oststeg und letzte Fähre vor der Wahl in der Prosa. Blaue Fahrkarten optional. Das Archiv bleibt geheim. | Show the east pier and last ferry in prose before the choice. Blue tickets are optional. The archive stays secret. |

Am 16. Dezember 2026 lief vor der Integration ein Vergleich mit Auszügen und einem Entwurf. Sieben Szenen je Fassung und Modell, je ein Durchlauf mit Gemini Carbon und Kimi, insgesamt 28 Antworten. Bei unklarem Einsatz übersprang Kimi zweimal die Worte. Mit präzisem Einsatz gab die bisherige Fassung Evas Farbe preis. Im Entwurf blieb die Stimme bei beiden Modellen neutral. Beide erzeugten die kurze Actionkarte. Die integrierte Fassung hat einen eigenen [Testbericht](PIXEL-ALPHA-DEC17.md).

On December 16, 2026 a pre-integration comparison used excerpts and a draft. Seven scenes per version and model, one run each with Gemini Carbon and Kimi, 28 responses in total. Kimi omitted the words twice with ambiguous timing. With a precise trigger the earlier version revealed Eva’s color. Both models kept the voice uncolored in the draft and produced the short action card. See the [alpha report](PIXEL-ALPHA-DEC17.md) for the integrated preset.

### 35–39 · Dialogauswahl / Dialogue selection

**Deutsch.** 35 und 38 umrahmen zwei Alternativen. 39 markiert den nächsten Bereich. Zum Vergleich 36 ausschalten und 37 einschalten. Beide behalten ihre ID und dieselbe Palette. 36 nutzt die benannten Tags für Farbe und Betonung. 37 nutzt nur `<font color="#HEX">` für erkannte Stimmen. Die Einstellung `sfwProfile` verändert derzeit nur 31. Für die übrige Darstellung bleiben die Regex-Regeln aktiv. Das neue Antwortlimit von 12.288 Tokens gilt dem gesamten Modellaufruf. Die Wortvorgaben in 19 bleiben gleich.

**English.** 35 and 38 frame two alternatives. 39 marks the next section. To compare, turn off 36 and turn on 37. Both retain their IDs and share a palette. 36 uses named color and delivery tags. 37 only uses `<font color="#HEX">` for recognized voices. Currently `sfwProfile` only changes 31. Keep regex enabled for the other displays. The new 12,288-token response cap covers the whole completion. The prose guidelines in 19 stay the same.

### 40–42 · Handlungsbögen und Gedächtnis / Arcs and memory

[Umsetzung, Tests und Grenzen](PIXEL-40-42.md) · [Optionale Erweiterungen](PIXEL-MEMORY.md) · [English](PIXEL-40-42.md#english)

| IDs | Deutsch | English |
|---|---|---|
| 07, 13 | Vexa liest voraus. Figuren lernen nur aus zugänglichen Quellen. Gesperrte Antworten bleiben auch bei OOC geschützt. `sfwEpisodes` erlaubt die Regeln eines gestarteten Plans. | Vexa reads ahead. Characters need a source. Locked answers stay protected during OOC. `sfwEpisodes` permits rules for a selected plan that has started. |
| 40, 45 | Freie Bögen, feste Episodenauflösung und alternative Beweiswege. Geschützte Schritte über neutrale Kennungen oder `∅`. Alle vier Phasenfelder bleiben für die Anzeige erhalten. | Emergent arcs, fixed episode answers and alternate evidence routes. Use neutral IDs or `∅` for locked beats. Preserve the four phase fields for the renderer. |
| 41, 60 | Sofortiges Nachforschen, spätere spontane Rückkehr. Gewicht entscheidet bei Gleichstand. Alter bleibt informativ. | Follow up immediately or revisit later. Weight breaks ties. Age is descriptive. |
| 42, 45, 59 | Randnotizen zu dauerhaften Wünschen und vorläufigen Korrekturen. Bestehende Fäden an ihren eigentlichen Speicherort übertragen. | Carry lasting directions and temporary corrections forward. Move old threads to their proper state fields. |
| 17 | Nach den tatsächlichen Ergebnissen den Fortschritt einmal abgleichen. | Reconcile progress once against actual outcomes. |

**Grenze / Limit.** Ein eigener Adventure-Modus, automatische Tipps bei Stillstand und der automatische Übergang zur nächsten Episode bleiben offen. A dedicated adventure mode, automatic nudges and automatic episode handoffs remain future work.

### 43 · Atlas

[Umschalten, Testfälle und Grenzen](PIXEL-43.md) · [English](PIXEL-43.md#english)

| IDs | Deutsch | English |
|---|---|---|
| 02, 09, 43, 45 | `sfwAtlas` wählt `full` mit 16 Abschnitten oder `off` mit 15. Bestehende Karten bleiben in alten Nachrichten. | `sfwAtlas` selects `full` with 16 sections or `off` with 15. Saved messages retain their maps. |
| 24, 61, 62, 64 | Wegezeit, Stockwerk, Zugang und Wahrnehmung in beiden Varianten prüfen. Kartenpflege nur in Full. | Check travel time, floor, access and perception in both modes. Update maps only in Full. |
| 07, 24, 43 | `atlas piano` und `atlas pinch` vergleichen 8 und 4 mm Höhe. Die Karte behält ihren Maßstab. | `atlas piano` and `atlas pinch` compare 8 and 4 mm of clearance. The map keeps its scale. |
| Regex 6, 12, 28, 57, 58, 149, 156 | Ladeanzeige, Spielfigur, Türen, Raumnamen und Übergabe des letzten Spielstands. | Progress display, player marker, doors, room labels and handoff of the latest save. |
| Regex 4, 65 | Eindeutige Fehler bei Erinnerungen, Profilen und Gedanken für Anzeige und Modell korrigieren. | Repair distinctive closing errors in memories, profiles and thoughts for display and model input. |

### 44–45 · Würfel und Spielstand / Dice and state

[Entenangeln, Spielstände und offene Punkte](PIXEL-44-45.md) · [English](PIXEL-44-45.md#english)

| IDs | Deutsch | English |
|---|---|---|
| 20, 44, 45 | Bei einer natürlichen 1 oder Δ ≤ −8 auf einen Versuch das konkrete Hindernis zeigen und festhalten. Verbleibende Versuche und verfügbare Methoden getrennt behandeln. | Show and retain the obstacle after a natural 1 or Δ ≤ −8 on an attempted action. Remaining attempts and available methods are separate. |
| 45, 59 | `ct` zählt PLAY-Züge. Vorgeschichte und Versuche zählen nicht mit. Unveränderte dauerhafte Einträge erhalten. | `ct` counts PLAY turns. Ignore backstory and the number of attempts. Retain unchanged persistent records. |
| Regex 155 | Bei schmalen Trophäen das Symbol verkleinern. | Give the title more space on narrow trophy cards. |

### 46–56 · Platzhalter und Lorebook / Markers and lorebook

[Spielprobe, Schlüsselwörter, OOC und Quiet](PIXEL-46-56.md) · [E04 importieren](PIXEL-46-56.md#episodenstart-im-einzelchat) · [English](PIXEL-46-56.md#english)

**Deutsch.** Die Reihenfolge bleibt erhalten. Der statische Test sichert die Grenzen der Charakterkarte. Das bestehende Feld `new_example_chat_prompt` kennzeichnet jeden Beispieldialog in 55 als Stimmprobe. Die Begrüßung gehört zum Verlauf in 56. 07 wahrt die Entscheidungsfreiheit des Spielers ab dem Einstieg. 44 berücksichtigt Fähigkeiten aus der Persona oder dem Figurenprofil einmalig vor einer Probe. 52 liefert bei unseren Episoden die öffentliche Kurzfassung des Chats. VIP-Stimmproben eignen sich für den eigenen Lorebook-Eintrag. Für gesperrte Lorebook-Einträge die Aufruftypen ausdrücklich auswählen. Eine normale OOC-Frage kann ein Schlüsselwort aktivieren.

**English.** Order is unchanged. The static check verifies the character card boundaries. The existing `new_example_chat_prompt` field labels each example in 55 as a voice sample. The greeting belongs to the history in 56. 07 preserves player agency from the opening. 44 accounts for expertise from persona or profile once before a check. 52 carries the chat-specific public episode brief. Give VIPs attributed samples in their own lorebook entries. Select generation types explicitly for protected lorebook entries. An OOC question in normal chat can activate a keyword.

### Pilotfolge · Pilot episode

- **07, 17, 40, 45, 59, 64** · [Einmaliger Abschluss](PIXEL-ANTITHESIS.md#abschluss-des-pilotfalls) mit eigenem Fallzähler in den bisherigen Tracks. Der Epilog bleibt spielbar. · One public recap, one episode track with its own turn count and an open epilogue.
- **09, 41** · [Übergabeprobe](PIXEL-MEMORY.md#ein-chat-je-episode) mit bekannter Vorgeschichte. Eine im Gruß unterstellte Zusage bindet erst nach Bestätigung. · A [reviewed handoff](PIXEL-MEMORY.md#english) supplies prior history. The player must adopt a promise attributed to them in the greeting.

### Nach dem Alpha-Export · Since the alpha snapshot

| IDs | Arbeitsfassung | Development preset |
|---|---|---|
| 11, 36, 37, 45 | Neue Farben für erkennbare Hauptfiguren und VIPs. Sonst neutral, auch bei voller Palette. Bestehende Farben erhalten. | New colors for recognizable leads and VIPs. Use plain quotes otherwise, including at capacity. Keep existing colors. |
| 45, 60 | Eine optionale Prüffrage für den nächsten Spielzug. 24 einmal pro Zeitintervall. Künftige Auslöser zählen nicht als Erinnerung. | One optional question for the next play turn. Call 24 once per interval. Future triggers never count as memories. |
| Regex 90, 93, 149 | Nur `ACTIVE` als aktuell markieren. Der Status steht hinter der Beschreibung. | Only `ACTIVE` gets a current marker. Read the status field after the description. |
| Regex 130, 131 | Alte Sortierung deaktiviert. Die ersten 20 Notizen in Originalreihenfolge behalten. | Disable legacy type sorting. Keep the first 20 notes in source order. |
| 59 | Bei einer entscheidenden, nicht rekonstruierbaren Lücke vor dem Zug kurz nachfragen. | Ask one brief question before advancing if a consequential fact is missing. |
| 61, 62 | Den tatsächlichen Wechsel von Raum, Etage oder Ort auch ohne NPCs verbuchen. Sozialen Kontakt gesondert begründen. | Update the location even if empty. Social contact needs its own reason. |

[Besprechung und Test der Geheimnisse · Review and reveal test](PIXEL-ANTITHESIS.md) · [Morgen-Alpha · Morning alpha](PIXEL-ALPHA-DEC17.md)

**Regex.** Die Arbeitsfassung enthält 156 Regeln, 155 davon aktiv. Frühere Positionsangaben ändern sich durch die neuen Regeln 4 und 65. Im Zweifel die ID verwenden. Die Morgenfassung vom 17. Dezember hatte 153 aktive Regeln. The development preset enables 155 of 156 rules. New rules at positions 4 and 65 shift later entries. Prefer the ID over older position references. All 153 were enabled in the earlier December 17 snapshot.

### Alpha · Querverweise / Related changes

**Deutsch.** 42 und 45 halten gesperrte Lösungen auch aus Warnhinweisen im Notebook heraus. In 64 haben erkennbare Stimmen Vorrang vor einer bloßen Farbzuordnung. Der letzte Ausgabeschritt liest die bereits gewählte Sprache aus 02 und erinnert an die Erzählperspektive aus 08. Die größere Diskussion über 58–65 steht in [Antithesis](PIXEL-ANTITHESIS.md).

**English.** 42 and 45 exclude unrevealed answers from notebook reminders. In 64, speaker identification precedes color selection. The final output step reads the language selected in 02 and recalls the viewpoint in 08. See [Antithesis](PIXEL-ANTITHESIS.md) for the open decisions on 58–65.

## Lokale Prüfung · Local check

```sh
node tools/check-preset.mjs
node tools/check-preset.mjs presets/Vexa-Pixel-Alpha.json
node tools/scene-probes.mjs knowledge secret-kiesel
node tools/scene-probes.mjs arc notebook
node tools/scene-probes.mjs arc promise
```

Der [Prüfer](../tools/check-preset.mjs) kontrolliert die Ergebnisstufen in 44, die Trennung von Action und Proben, IDs, Reihenfolge, Schalter, Marker, Werte und Geltungsbereich der elf Einstellungen, Aufruftypen, direkte Variablenzugriffe, Würfelplätze und Funktionsaufrufe, Sprachprofile, den Aufruf von `language_prose`, bekannte Verbindungsfelder und Regex-Syntax. Er prüft die drei Längenprofile, die leere Standardwortliste, die acht Aufrufe aus 17, die fünf Tempoprofile, den zentralen Aufruf von Scene Pacing, die Verweise auf die Rollenregeln und den Ausschluss alter Vorgaben. An künstlichen Nachrichten prüft er die Tempoanzeige, die Terminliste und den Gedankenbereich mit je null bis zwei Einträgen, die Spoilerwarnung und die Übernahme eines Motivs nach einer Pause, den Status beider Hauptfiguren, die globalen Makros in Ladeanzeige und Panel, die Vent-Bereinigung und die Auswahl des Spielstands nach einer Pause. Hinzu kommen beide GFX-Profile, 16 Dialogfarben mit je neun Sprechweisen, Kartenvorlagen und beschädigte Grafikblöcke. Für 43 prüft er beide Atlas-Varianten, Kartenmarker, die Übergabe ohne Karte und fehlerhafte Abschnittsenden und Gedankenfelder. Makroauswertung, Import, Darstellung im Browser und Modellverhalten erfordern eigene Tests.

The [check](../tools/check-preset.mjs) verifies the outcome bands in 44, separation of action prose and checks, IDs, ordering, toggles, markers, values and scopes of all eleven settings, generation triggers, literal variable reads, dice slots and dispatch, language profiles, the `language_prose` call, known connection fields and regex syntax. It also checks the three length profiles, the empty default word list, all eight calls to the checks in 17, the five pacing profiles, the central Scene Pacing call and the references to the role rules, and rejects legacy instructions. Synthetic messages test the pace display, the schedule and Thoughts panel with zero to two entries each, the spoiler warning and retention of a motive across a pause, the status of both leads, global macro references in the loading indicator and panel, Vent cleanup and state selection after a pause. It also checks both GFX profiles, 16 dialogue colors with nine delivery styles each, card templates and damaged artwork blocks. For 43 it checks both atlas modes, map markers, handoff without a map and malformed section and thought endings. Macro evaluation, import, browser rendering and model behavior require separate tests.
