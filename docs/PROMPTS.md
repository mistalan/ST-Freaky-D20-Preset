# Prompt-Inventar · Prompt inventory

[Konzept](KONZEPT.md) · [Concept](CONCEPT.md) · [Vexa-SFW-Dev.json](../presets/Vexa-SFW-Dev.json) · [VEXA-v1](https://github.com/Ryah/ST-Freaky-D20-Preset/releases/tag/VEXA-v1)

## Deutsch

**Technischer Ausgangsstand · kein fertiges SFW-Release.** Diese Arbeitskopie enthält noch die bisherige Persona, die deutsche Sprachvorgabe sowie alte Aether-, Kampf- und Anzeigetexte. Das zweisprachige Spielverhalten und die Episodenmechanik sind Konzeptziele.

Ryahs vollständiges SillyTavern-Preset liefert die allgemeinen Einstellungen, acht dynamische Marker und 143 eingebettete Regex-Regeln. Der Prompt-Manager-Export `Vexa-v1.1-Deutsch-Abenteuer-Fix.json` liefert die Prompttexte und die Reihenfolge. Die zwölf deaktivierten Platzhalter `Bereinigt 01` bis `12` entfallen in Definitionen und Reihenfolge. Die 60 übrigen Definitionen stimmen nach ID mit dem früheren Abenteuer-Export überein. Bei `Combat` haben wir zusätzlich das Feld `enabled` an den ausgeschalteten Eintrag der Reihenfolge angeglichen. Der Text bleibt bis zur Überarbeitung unverändert.

Die Tabelle zeigt den Startstand im globalen Profil `100001`. Maßgeblich ist die **ID**, die Position dient nur zur Orientierung. `On` zählt auch leere Trenner und dynamische Marker. Die Vergleichsspalte bezieht sich auf Ryahs VEXA-v1. Die 20 geänderten Texte und zwei zusätzlichen Blöcke stammen bereits aus der Abenteuerfassung.

## English

**Development baseline · pending SFW review.** This working copy still includes the existing persona, German language instruction and legacy relationship, combat and display text. Bilingual play and episodes are design goals.

Ryah’s full SillyTavern preset supplies the general settings, eight dynamic markers and 143 embedded regex rules. The adventure fix supplies the prompts and their order. Removing the twelve disabled placeholders from both lists leaves 60 definitions matching the earlier adventure export by ID. The `Combat` definition now mirrors the disabled toggle in the prompt order. Its text is unchanged.

This snapshot uses global order `100001`. Track prompts by **ID** as positions can change. `On` includes dividers and dynamic markers. The comparison is against Ryah’s VEXA-v1. The adventure version already contained the 20 text changes and two additions.

## Reihenfolge · Order

| # | Prompt | Type | State | vs. v1 | ID |
|---:|---|---|---|---|---|
| 01 | ━Config | Divider | On | Same | `01a138a1-2123-7001-a505-ea3ccad61a67` |
| 02 | DO NOT DISABLE - System Vars | System | On | Text | `01a138a1-2123-7002-9d45-11da92d981d2` |
| 03 | Internal States Themes + Styling | System | On | Same | `01a138a1-2123-7003-b96d-6930f2335bfe` |
| 04 | NPC↔NPC Tracking Toggle | System | Off | Text | `01a1d1f7-6958-7000-b6d4-d0233d13999e` |
| 05 | ━System | Divider | On | Same | `01a138a1-2123-7004-a512-aec4ab4b2913` |
| 06 | Rigid Rules | System | On | Text | `01a138a1-2123-7006-97e9-8310313533d3` |
| 07 | POV | System | On | Same | `01a138a1-2123-7007-aed2-eb6e8a323711` |
| 08 | First Turn Init | System | On | Same | `01a138a1-2123-7005-83bc-9db829137f4a` |
| 09 | Realistic Bold NPCs | System | On | Text | `01a138a1-2123-7008-acc7-e4e5b2a59b02` |
| 10 | HQ NPC Creation | System | On | Same | `01a138a1-2123-7009-8881-1a7b970515d1` |
| 11 | ━Prose | Divider | On | Same | `01a138a1-2123-700a-8dbb-e2fcaeeccea3` |
| 12 | German Language & Voice | System | On | New | `35be7b21-558e-4e46-9406-01a5c1be3bb4` |
| 13 | Anti-Parrot/Anti-Echo | System | On | Same | `01a138a1-2123-7012-a45d-d28c3494158d` |
| 14 | Prose Rules | System | On | Same | `01a138a1-2123-700b-81bd-b46eb93c9de7` |
| 15 | NPC Voice | System | On | Text | `01a138a1-2123-700c-b881-867ce28c14a2` |
| 16 | Prose Lint Functions | System | On | Text | `01a1b855-924b-7000-9dd8-86ea3e1b3d5f` |
| 17 | Banned Vocab | System | On | Same | `01a138a1-2123-700d-a73a-6c980c196cfc` |
| 18 | Output Length | System | On | Same | `01a138a1-2123-700e-8fbb-227d2868d8ff` |
| 19 | Combat | System | Off | Toggle | `01a138a1-2123-700f-8ce4-757c0a001c8f` |
| 20 | ━World/Off-Screen | Divider | On | Same | `01a138a1-2123-7013-8308-6a06547963ec` |
| 21 | Time Header | System | On | Same | `01a138a1-2123-7014-b64f-85ac1ee60d49` |
| 22 | World Sim | System | On | Text | `01a19f3b-6560-7000-8e3d-8e4ec8ad866f` |
| 23 | World Turns | System | On | Same | `01a138a1-2123-7015-a1d0-c286a9cd11e1` |
| 24 | ━Aether Family | Divider | On | Same | `01a138a1-2123-7016-83a6-2732b3453143` |
| 25 | Aether Sola | System | On | Text | `01a138a1-2123-7017-99ce-f13573d1d0c4` |
| 26 | Aether Tide | System | On | Text | `01a138a1-2123-7018-ac93-2147ba57b2de` |
| 27 | Aether Matrix | System | On | Text | `01a138a1-2123-7019-a63c-19c9a574f4d3` |
| 28 | Aether Dam | System | On | Same | `01a138a1-2123-701a-82d3-523337b378a9` |
| 29 | ━Extras/Enhancements | Divider | On | Same | `01a138a1-2123-701b-879a-21d76fa27a8e` |
| 30 | GFX Engine | System | On | Text | `01a138a1-2123-701c-a799-50e7c3147ecb` |
| 31 | Scene Expression | System | On | Same | `01a1af5f-4c01-7000-b078-087fa4799a47` |
| 32 | Readable Props | System | On | Same | `01a1af5f-b110-7000-80dd-1c5f8b5a6a50` |
| 33 | Lore Definitions | System | On | Same | `01a1af60-23f6-7000-af97-5278d408a56d` |
| 34 | ╒══ PICK ONE ══╕ | Divider | On | Same | `01a1d1cc-cd34-7000-82e4-1453342063dd` |
| 35 | Colored Dialogue + Tone Tags (Regex Required) | System | On | Text | `01a138a1-2123-7011-8c18-bcc9782fa701` |
| 36 | Colored Dialogue (LEGACY - No Regex Required) | System | Off | Same | `01a138a1-2123-7010-95c1-e9efa5822d89` |
| 37 | ╘══════════════╛ | Divider | On | Same | `01a1d1cc-eb77-7000-9c1e-0f03c2b9da3a` |
| 38 | ━Internal States | Divider | On | Same | `01a138a1-2123-7022-9a7a-2cd9f6facf3c` |
| 39 | ARC Engine | System | On | Same | `01a138a1-2123-7023-8eb7-70c880cfd0b6` |
| 40 | Chekhov's Gun | System | On | Same | `01a138a1-2123-7024-84c7-55bb7197f477` |
| 41 | 📒 GM's Notebook | System | On | Same | `01a138a1-2123-7025-aeb0-a4532689891c` |
| 42 | 🌍 Atlas | System | On | Same | `01a1432f-0c7e-7000-a1a6-cf93f9b34dd8` |
| 43 | D&D Sim | System | On | Same | `01a138a1-2123-7026-a69a-aa140b961fdd` |
| 44 | Internal States Template | User | On | Text | `01a138a1-2123-7027-a6e6-2b54afa6bcb4` |
| 45 | ━Markers | Divider | On | Same | `01a138a1-2123-7028-9dec-189ce7823087` |
| 46 | World Info (Before) | Marker | On | Same | `worldInfoBefore` |
| 47 | User Persona | Marker | On | Same | `personaDescription` |
| 48 | character_card | System | On | Same | `01a138a1-2123-702b-92f5-4815719a5493` |
| 49 | Char Description | Marker | On | Same | `charDescription` |
| 50 | Char Personality | Marker | On | Same | `charPersonality` |
| 51 | Scenario | Marker | On | Same | `scenario` |
| 52 | /character_card | System | On | Same | `01a138a1-2123-702d-b299-0c8984cff3b2` |
| 53 | World Info (After) | Marker | On | Same | `worldInfoAfter` |
| 54 | Example Messages | Marker | On | Same | `dialogueExamples` |
| 55 | Chat History | Marker | On | Same | `chatHistory` |
| 56 | ━Chain of Thought | Divider | On | Same | `01a138a1-2123-7033-b90b-375379086879` |
| 57 | ╒══ ALL OF THIS IS COT ══╕ | System | On | Text | `01a1d1ce-5e8f-7000-b25f-e20e5b760650` |
| 58 | Antithesis - Boot | User | On | Text | `01a138a1-2123-7035-bc48-3003c00f10c4` |
| 59 | Antithesis - Mechanics | User | On | Same | `01a138a1-2123-7036-b552-8bf36d3eb226` |
| 60 | Antithesis - Router | User | On | Text | `01a138a1-2123-7037-9ee4-b577bcac95d3` |
| 61 | Antithesis - Helper Functions | User | On | Same | `01a138a1-2123-7038-8207-f5c2fc795f6d` |
| 62 | Antithesis - Pages | User | On | Text | `01a138a1-2123-7039-8742-d0e6af5aef71` |
| 63 | Antithesis - Tail/Output | User | On | Text | `01a138a1-2123-703a-a835-3fbb29fd60db` |
| 64 | ╘═════════════════╛ | Divider | On | Same | `01a1d1d3-3243-7000-8de9-71f5f21db305` |
| 65 | Slow Pacing | System | Off | New | `157af29f-a896-46b7-93b0-9bc4452d8580` |
| 66 | Gemini Pacing Nerf | System | On | Text | `01a1bd0f-d6af-7000-b1b2-73bc78f9e34d` |
| 67 | 🎭 Card Fidelity 🃏 | System | On | Text | `01a1af3c-9889-7000-8f72-455dee49753e` |
| 68 | Dice Rolls | User | On | Same | `01a138a1-2123-7034-85b4-ef6bd8f5014c` |

## Erste Prüfrunde · First review

| # | Deutsch | English |
|---|---|---|
| 01 | `━Config` ist ein leerer Abschnittstrenner. Er bleibt zur Orientierung erhalten. | Keep the empty section divider for navigation. |
| 02 | System Vars initialisiert 45 Werte. Würfe, Paarbeziehungen und Erweiterungen haben hier ihre Ausgangswerte. Vor dem Kürzen Leser und Schreiber prüfen. | System Vars initializes 45 values. Check readers and writers for dice, relationships and extension hooks before pruning. |
| 03 | Die globalen Variablen für Theme und Stil erreichen die Regex-Regeln `01 - Streaming Guard` und `03 - Wrapper`. Mit beiden Profilen prüfen. | The theme and style globals feed the streaming guard and wrapper. Test both profiles. |
| 04 | NPC↔NPC bleibt optional. Bei ausgeschaltetem Modul müssen `dualPairTracking` und `dualDamTracking` im Template 44 leer bleiben, auch nach einem Wechsel. | NPC↔NPC stays optional. When disabled, both tracking slots in template 44 must remain empty even after a toggle. |
| 06 | Erster erzählerischer Regelblock. Persona, Sprache, Wissen und Szenenabschluss gemeinsam mit 12, 14, 44, 58 und 63 prüfen. | First narrative rules. Check persona, language, knowledge and scene endings against 12, 14, 44, 58 and 63. |

## Lokale Prüfung · Local check

```sh
node tools/check-preset.mjs
```

Der [Prüfer](../tools/check-preset.mjs) kontrolliert IDs, Reihenfolge, Schalter, Marker, direkte Variablenzugriffe, bekannte Verbindungsfelder und Regex-Syntax. Er testet den Vent-Cleaner mit einer künstlichen Nachricht. Import, Anzeige und Modellverhalten erfordern eigene Tests.

The [check](../tools/check-preset.mjs) verifies IDs, ordering, toggles, markers, literal variable reads, known connection fields and regex syntax. It tests the Vent cleaner on synthetic text. Import, rendering and model behavior require separate tests.
