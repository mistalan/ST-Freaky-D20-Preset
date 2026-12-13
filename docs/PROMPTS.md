# Prompt-Inventar · Prompt inventory

[Konzept](KONZEPT.md) · [Concept](CONCEPT.md) · [Vexa-SFW-Dev.json](../presets/Vexa-SFW-Dev.json) · [VEXA-v1](https://github.com/Ryah/ST-Freaky-D20-Preset/releases/tag/VEXA-v1)

## Deutsch

**Entwicklungsstand · kein fertiges SFW-Release.** Vexas Persona und die deutsche und englische Sprachwahl sind eingebaut. Spieltests, die Überarbeitung von Aether und Kampf, die Übersetzung fester Anzeigen und die Episodenmechanik stehen noch aus.

Ryahs vollständiges SillyTavern-Preset liefert die allgemeinen Einstellungen, acht dynamische Marker und 143 eingebettete Regex-Regeln. Der Prompt-Manager-Export `Vexa-v1.1-Deutsch-Abenteuer-Fix.json` liefert die Prompttexte und die Reihenfolge. Die zwölf deaktivierten Platzhalter `Bereinigt 01` bis `12` entfallen in Definitionen und Reihenfolge. Die 60 übrigen Definitionen stimmten vor der ersten Überarbeitung nach ID mit dem früheren Abenteuer-Export überein. Bei `Combat` haben wir zusätzlich das Feld `enabled` an den ausgeschalteten Eintrag der Reihenfolge angeglichen. Der Text bleibt bis zur Überarbeitung unverändert.

Die Tabelle zeigt die aktuelle Reihenfolge im globalen Profil `100001`. Maßgeblich ist die **ID**, die Position dient nur zur Orientierung. `On` zählt auch leere Trenner und dynamische Marker. Die Vergleichsspalte bezieht sich auf Ryahs VEXA-v1. Die Abenteuerfassung brachte 20 Textänderungen und zwei zusätzliche Blöcke mit. Im Fork kommen die User Settings hinzu.

## English

**Work in progress · pending SFW review.** The preset includes Vexa’s persona and a choice of English or German. Playtests, Aether and combat revisions, fixed interface labels and episode mechanics remain on the roadmap.

Ryah’s full SillyTavern preset supplies the general settings, eight dynamic markers and 143 embedded regex rules. The adventure fix supplies the prompts and their order. After removing the twelve disabled placeholders from both lists, the 60 remaining definitions initially matched the earlier adventure export by ID. The `Combat` definition now mirrors the disabled toggle in the prompt order. Its text is unchanged.

The table follows the current global order `100001`. Track prompts by **ID** as positions can change. `On` includes dividers and dynamic markers. The comparison is against Ryah’s VEXA-v1. The adventure version already contained 20 text changes and two additions. The fork adds User Settings.

## User Settings

In **⚙️ User Settings** jeweils den letzten Wert der Makrozeile ändern. SillyTavern setzt bei jeder Auswertung sieben Einstellungen im Chat (`setvar`) und zwei globale Werte für die Anzeige (`setglobalvar`). Sprachprofil, Farbpalette und Stil sind angebunden. Die übrigen sechs Spieloptionen folgen schrittweise. So schaltet `off` den Atlas noch nicht ab.

In **⚙️ User Settings**, edit the last value on each macro line. SillyTavern sets seven chat-local preferences (`setvar`) and two global display values (`setglobalvar`) on each pass. The language profile, palette and style are connected. We’ll connect the other six preferences module by module. For now, `off` does not yet disable the atlas.

| Variable | Vorgabe · Default | Auswahl · Choices | Zuständiges Modul · Target |
|---|---|---|---|
| `sfwLanguage` | `de` | `de`, `en` | Rigid Rules, Language & Voice |
| `sfwProfile` | `standard` | `standard`, `lite` | NPC simulation, GFX, Internal States |
| `sfwAtlas` | `full` | `full`, `off` | Atlas |
| `sfwLength` | `standard` | `compact`, `standard`, `extended` | Output Length |
| `sfwVent` | `normal` | `normal`, `compact` | Vent |
| `sfwEpisodes` | `enabled` | `enabled`, `disabled` | Episodes |
| `sfwHints` | `enabled` | `enabled`, `disabled` | Episode hints |
| `frankenSIM.mainTheme` | `Sola` | 04 · Colors, `custom` | Internal States (global) |
| `frankenSIM.mainStyle` | `Afterglow` | 04 · Styles | Internal States (global) |

**Anzeige.** Prompt 04 behält die Anleitung, die alten Stilnamen und die Liste der eigenen Farben unter `frankenSIM.custom.*`. Prompt 02 setzt beide globalen Vorgaben für alle Chats, die diese Schlüssel lesen. Nach einer Änderung Prompt 02 erneut auswerten und das Panel neu anzeigen lassen. Die Auswahl direkt im Panel gilt nur für diese Ansicht.

**Display.** Prompt 04 retains the guide, legacy style names and the list of custom colors under `frankenSIM.custom.*`. Prompt 02 sets both global defaults for every chat that reads those keys. After editing, run prompt 02 again and re-render the panel. Dropdown choices apply only to that view.

`sfwAtlas` kennt nur `full` und `off`. Die optionale Runtime könnte später die Kartenpflege in `full` übernehmen. `sfwEpisodes` erlaubt Episoden, ein Spiel ohne Episodenplan bleibt frei. Die Reasoning-Stufe gehört zum Modellprofil. Aus System Vars entfallen fünf ungenutzte Initialisierungen. Direkte Vorgaben für die Modellausgabe prüfen wir separat.

`sfwAtlas` accepts only `full` and `off`. A future optional runtime could manage the map in `full`. Enabling episodes still allows free play without an episode plan. Reasoning effort belongs in the model profile. We removed five unused initializers from System Vars. Direct instructions about model output remain under separate review.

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
| 08 | POV | System | On | Same | `01a138a1-2123-7007-aed2-eb6e8a323711` |
| 09 | First Turn Init | System | On | Same | `01a138a1-2123-7005-83bc-9db829137f4a` |
| 10 | Realistic Bold NPCs | System | On | Text | `01a138a1-2123-7008-acc7-e4e5b2a59b02` |
| 11 | HQ NPC Creation | System | On | Text | `01a138a1-2123-7009-8881-1a7b970515d1` |
| 12 | ━Prose | Divider | On | Same | `01a138a1-2123-700a-8dbb-e2fcaeeccea3` |
| 13 | Language & Voice | System | On | New | `35be7b21-558e-4e46-9406-01a5c1be3bb4` |
| 14 | Anti-Parrot/Anti-Echo | System | On | Same | `01a138a1-2123-7012-a45d-d28c3494158d` |
| 15 | Prose Rules | System | On | Text | `01a138a1-2123-700b-81bd-b46eb93c9de7` |
| 16 | NPC Voice | System | On | Text | `01a138a1-2123-700c-b881-867ce28c14a2` |
| 17 | Prose Lint Functions | System | On | Text | `01a1b855-924b-7000-9dd8-86ea3e1b3d5f` |
| 18 | Banned Vocab | System | On | Same | `01a138a1-2123-700d-a73a-6c980c196cfc` |
| 19 | Output Length | System | On | Same | `01a138a1-2123-700e-8fbb-227d2868d8ff` |
| 20 | Combat | System | Off | Toggle | `01a138a1-2123-700f-8ce4-757c0a001c8f` |
| 21 | ━World/Off-Screen | Divider | On | Same | `01a138a1-2123-7013-8308-6a06547963ec` |
| 22 | Time Header | System | On | Same | `01a138a1-2123-7014-b64f-85ac1ee60d49` |
| 23 | World Sim | System | On | Text | `01a19f3b-6560-7000-8e3d-8e4ec8ad866f` |
| 24 | World Turns | System | On | Same | `01a138a1-2123-7015-a1d0-c286a9cd11e1` |
| 25 | ━Aether Family | Divider | On | Same | `01a138a1-2123-7016-83a6-2732b3453143` |
| 26 | Aether Sola | System | On | Text | `01a138a1-2123-7017-99ce-f13573d1d0c4` |
| 27 | Aether Tide | System | On | Text | `01a138a1-2123-7018-ac93-2147ba57b2de` |
| 28 | Aether Matrix | System | On | Text | `01a138a1-2123-7019-a63c-19c9a574f4d3` |
| 29 | Aether Dam | System | On | Same | `01a138a1-2123-701a-82d3-523337b378a9` |
| 30 | ━Extras/Enhancements | Divider | On | Same | `01a138a1-2123-701b-879a-21d76fa27a8e` |
| 31 | GFX Engine | System | On | Text | `01a138a1-2123-701c-a799-50e7c3147ecb` |
| 32 | Scene Expression | System | On | Same | `01a1af5f-4c01-7000-b078-087fa4799a47` |
| 33 | Readable Props | System | On | Same | `01a1af5f-b110-7000-80dd-1c5f8b5a6a50` |
| 34 | Lore Definitions | System | On | Same | `01a1af60-23f6-7000-af97-5278d408a56d` |
| 35 | ╒══ PICK ONE ══╕ | Divider | On | Same | `01a1d1cc-cd34-7000-82e4-1453342063dd` |
| 36 | Colored Dialogue + Tone Tags (Regex Required) | System | On | Text | `01a138a1-2123-7011-8c18-bcc9782fa701` |
| 37 | Colored Dialogue (LEGACY - No Regex Required) | System | Off | Same | `01a138a1-2123-7010-95c1-e9efa5822d89` |
| 38 | ╘══════════════╛ | Divider | On | Same | `01a1d1cc-eb77-7000-9c1e-0f03c2b9da3a` |
| 39 | ━Internal States | Divider | On | Same | `01a138a1-2123-7022-9a7a-2cd9f6facf3c` |
| 40 | ARC Engine | System | On | Same | `01a138a1-2123-7023-8eb7-70c880cfd0b6` |
| 41 | Chekhov's Gun | System | On | Same | `01a138a1-2123-7024-84c7-55bb7197f477` |
| 42 | 📒 GM's Notebook | System | On | Same | `01a138a1-2123-7025-aeb0-a4532689891c` |
| 43 | 🌍 Atlas | System | On | Same | `01a1432f-0c7e-7000-a1a6-cf93f9b34dd8` |
| 44 | D&D Sim | System | On | Same | `01a138a1-2123-7026-a69a-aa140b961fdd` |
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
| 57 | ━Chain of Thought | Divider | On | Same | `01a138a1-2123-7033-b90b-375379086879` |
| 58 | ╒══ ALL OF THIS IS COT ══╕ | System | On | Text | `01a1d1ce-5e8f-7000-b25f-e20e5b760650` |
| 59 | Antithesis - Boot | User | On | Text | `01a138a1-2123-7035-bc48-3003c00f10c4` |
| 60 | Antithesis - Mechanics | User | On | Same | `01a138a1-2123-7036-b552-8bf36d3eb226` |
| 61 | Antithesis - Router | User | On | Text | `01a138a1-2123-7037-9ee4-b577bcac95d3` |
| 62 | Antithesis - Helper Functions | User | On | Same | `01a138a1-2123-7038-8207-f5c2fc795f6d` |
| 63 | Antithesis - Pages | User | On | Text | `01a138a1-2123-7039-8742-d0e6af5aef71` |
| 64 | Antithesis - Tail/Output | User | On | Text | `01a138a1-2123-703a-a835-3fbb29fd60db` |
| 65 | ╘═════════════════╛ | Divider | On | Same | `01a1d1d3-3243-7000-8de9-71f5f21db305` |
| 66 | Slow Pacing | System | Off | New | `157af29f-a896-46b7-93b0-9bc4452d8580` |
| 67 | Gemini Pacing Nerf | System | On | Text | `01a1bd0f-d6af-7000-b1b2-73bc78f9e34d` |
| 68 | 🎭 Card Fidelity 🃏 | System | On | Text | `01a1af3c-9889-7000-8f72-455dee49753e` |
| 69 | Dice Rolls | User | On | Same | `01a138a1-2123-7034-85b4-ef6bd8f5014c` |

## Erste Prüfrunde · First review

| # | Deutsch | English |
|---|---|---|
| 01 | `━Config` ist ein leerer Abschnittstrenner. Er bleibt zur Orientierung erhalten. | Keep the empty section divider for navigation. |
| 02 | Sieben lokale und zwei globale Werte vor System Vars setzen. Bei Profilwechsel und Rückkehr die Werte beider Bereiche prüfen. | Set seven local and two global values before System Vars. Check both scopes when switching profiles and back. |
| 03 | System Vars initialisiert 40 Werte. Würfe, Paarbeziehungen und Erweiterungen haben hier ihre Ausgangswerte. Vor dem Kürzen Leser und Schreiber prüfen. | System Vars initializes 40 values. Check readers and writers for dice, relationships and extension hooks before pruning. |
| 04 | Reine Anleitung. Von `Sola` und `Afterglow` zu `Catppuccin Frappé` und `IDE Inspector` wechseln und zurück. `01 - Streaming Guard` und `03 - Wrapper` müssen die Werte aus 02 lesen. | Guide only. Switch from `Sola` and `Afterglow` to `Catppuccin Frappé` and `IDE Inspector` and back. The streaming guard and wrapper must read the values from 02. |
| 05 | Separater Schalter im Prompt Manager, standardmäßig aus. Aus → Ein → Aus im selben Chat prüfen. | Separate Prompt Manager toggle, off by default. Test off → on → off in the same chat. |
| 06 | `━System` trennt Konfiguration und Spielregeln. Unverändert. | Keep `━System` as the divider between configuration and play rules. |
| 07 | Erster erzählerischer Regelblock. Persona, Sprache, Wissen und Szenenabschluss gemeinsam mit 13, 15, 45, 59 und 64 prüfen. | First narrative rules. Check persona, language, knowledge and scene endings against 13, 15, 45, 59 and 64. |

### 05 · NPC↔NPC Tracking Toggle

**Deutsch.** Prompt 03 leert beide Variablen vor jedem Durchlauf. Ist 05 aktiv, fordert 45 in jeder Spielantwort alle Beziehungen zur Spielerfigur und wichtige Beziehungen zwischen NPCs an (`dualPairTracking`, `state:pair`). Für wichtige Verbindungen erfasst `dualDamTracking` in `state:dam` die Offenheit pro Richtung. Nora kann einem Kollegen etwas anvertrauen, während er ihr gegenüber verschlossen bleibt. Die Beziehung darf stabil bleiben.

Bei ausgeschaltetem Prompt 05 entfallen beide Zusatzanweisungen. NPCs können weiter miteinander agieren und das Modell darf Beziehungen festhalten. Beim Prüfen von 09 und 24 die Simulation von der Ausgabe in 45 trennen. Die vier Anzeige-Regeln 22, 24, 25 und 27 lesen weiterhin dasselbe Format.

**English.** Prompt 03 clears both variables on each pass. With 05 enabled, 45 requests all ties to the player character and key NPC relationships every turn (`dualPairTracking`, `state:pair`). For key connections, `dualDamTracking` records openness in each direction in `state:dam`. Nora might confide in a colleague who stays guarded with her. A relationship may remain stable.

Disabling 05 removes both extra instructions. NPCs can still interact and the model may record relationships. When reviewing 09 and 24, distinguish simulation from the records in 45. Display rules 22, 24, 25 and 27 still read the same format.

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

## Lokale Prüfung · Local check

```sh
node tools/check-preset.mjs
```

Der [Prüfer](../tools/check-preset.mjs) kontrolliert IDs, Reihenfolge, Schalter, Marker, Werte und Geltungsbereich der neun Einstellungen, direkte Variablenzugriffe, Sprachprofile, den Aufruf von `language_prose`, bekannte Verbindungsfelder und Regex-Syntax. An künstlichen Nachrichten prüft er die globalen Makros in Ladeanzeige und Panel sowie die Vent-Bereinigung. Makroauswertung, Import, Darstellung im Browser und Modellverhalten erfordern eigene Tests.

The [check](../tools/check-preset.mjs) verifies IDs, ordering, toggles, markers, values and scopes of all nine settings, literal variable reads, language profiles, the `language_prose` call, known connection fields and regex syntax. Synthetic messages test the global macro references in the loading indicator and panel, as well as Vent cleanup. Macro evaluation, import, browser rendering and model behavior require separate tests.
