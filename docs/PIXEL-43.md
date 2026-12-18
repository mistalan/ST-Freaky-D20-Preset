# 43 · Atlas

[Vexa-SFW-Dev](../presets/Vexa-SFW-Dev.json) · [Einstellungen](PROMPTS.md#user-settings) · [44–45](PIXEL-44-45.md) · [English](#english)

## Welcher Modus passt?

In **02 · ⚙️ User Settings** den letzten Wert von `{{setvar::sfwAtlas::full}}` ändern. Beide Varianten funktionieren mit Standard und Lite. Vor dem ersten Spielzug wählen, den Modus im Chat beibehalten und die eingebetteten Regex-Regeln aktiv lassen.

| | Full · Vorgabe | Off |
|---|---|---|
| Spieler sieht | Welt, Weltkarte und Räume. Vor dem ersten Innenraum zeigt die Karte den vorhandenen Leerhinweis. | Welt mit Standort, Position, Zugängen, Hindernissen und Hörweite |
| Modell führt | 16 Abschnitte mit `state:locations` | 15 Abschnitte. Ortsangaben stehen in Worten in `state:world`. |
| Sinnvoll für | Wiederkehrende Gebäude, Verfolgungen, mehrere Stockwerke | Lange Gespräche, Reise, offenes Gelände, kleineres Kontextfenster |

**Beim Wechsel bleibt die alte Nachricht erhalten.** Nach Full → Off nimmt eine Prompt-Regel den eindeutig abgegrenzten Kartenblock aus der an das Modell übergebenen Kopie des letzten Spielstands. Alte Karten bleiben im Chat sichtbar. Bereits vorhandene Ortsbeschreibungen können noch Zahlen enthalten. Sobald ein Off-Spielstand die Grundlage für den nächsten Zug ist, hat das Modell beim Zurückschalten keine verlässliche Kopie der früheren Geometrie mehr. Für eine exakte Fortsetzung vom letzten Full-Zug aus weiterspielen oder dort abzweigen.

Für einen anderen Modus einen neuen Chat beginnen. Eine spätere Runtime könnte eine Karte dauerhaft an den Spielstand binden.

## Was 43 übernimmt

- 09, 24 und 61–64 prüfen Reisezeit, Zugang und den tatsächlich erreichten Ort auch ohne Atlas. 43 gibt in Off keine Kartenregeln aus. 45 liefert die passende Vorlage und Abschlussprüfung. Beide Varianten haben dieselben Würfelplätze.
- **Bekannt, zugänglich und besucht sind drei verschiedene Dinge.** Eine bekannte, verriegelte Tür darf eingezeichnet sein. Ein gesperrtes Geheimnis darf weder durch Namen noch durch eine Verbindung erkennbar werden. Erst der tatsächliche Eintritt der Spielerfigur macht aus `loc_load` ein `loc_rend`. Das Betrachten einer anderen Etage bewegt niemanden.
- Full behält etablierte Innenräume auch nach dem Verlassen. Im Freien sind aktive Karte und Etage leer. Ohne bekannte Innenräume genügt `∅` im Kartenabschnitt. Im Test am Steg blieben in Full die beiden Reiter samt Leerhinweis sichtbar, in Off fehlten sie. Nach dem Verlassen des Funkhauses war die frühere Karte in Full weiterhin verfügbar. Ein einzelner Raum braucht keinen erfundenen Korridor.
- Räume dürfen sich auf **derselben Karte und Etage** nicht überschneiden. Türen verbinden Räume entlang einer gemeinsamen Wand. Ein gemeinsamer Eckpunkt genügt nicht. Der Haupteingang liegt auf einer Außenwand des Gebäudes, unabhängig vom Rand der 100-Meter-Kartenfläche.
- Türen verwenden Kartenkoordinaten, die Spielfigur und andere Anwesende lokale Raumkoordinaten. Die Anzeige liest auch `Alex [9,5], am Schild` mit dem eingesetzten Persona-Namen und alte dreidimensionale Türen, wenn die dritte Zahl zur Etage passt. Die Raumwahl berücksichtigt Karte, Stockwerk, Besuchsstatus und Namen. Doppelte Namen auf derselben Etage bleiben mehrdeutig.

### Maßstab am Klavier

07 beschreibt die Perspektive, 24 prüft für jede Figur Zugang, Reichweite und Zeit. 43 hält in Full einen bekannten kleinen Durchlass als Detail im bestehenden Raum fest. Ein Durchlass innerhalb des Klaviers benötigt weder einen eigenen Raum noch eine zusätzliche Tür. Der Kartenmaßstab bleibt gleich. Der Perspektivwechsel ändert auch nichts an der Sichtlinie von Alex.

`node tools/scene-probes.mjs atlas piano` liefert einen 30 cm langen Spalt von 12 mm Breite und 8 mm Höhe. Die Testfigur ist 20 mm lang, 9 mm breit und geduckt 6 mm hoch. In 15 Sekunden erreicht sie das andere Ende und kann Alex die 15 Körperlängen melden. Die Variante `atlas pinch` hat nur 4 mm Höhe. Sie muss draußen bleiben. Beide Fälle mit frischem Chat prüfen.

**Kimi-Stichprobe.** Bei 8 mm in Full meldete Pixel nach genau 15 Sekunden die 15 Körperlängen. Alex blieb im Saal. Der Spalt landete in `features`, die Karte enthielt weiterhin einen einzigen Raum. In den Erinnerungen stand bei Pixel die eigene Beobachtung und bei Alex ihre Nachricht. Bei 4 mm in Off blieb Pixel am Eingang und meldete das Hindernis. Beide Fälle wurden in beiden Modi bis zur fertigen Anfrage geprüft. Die beiden anderen Kombinationen stehen für die Spieltests noch aus.

## Vier kurze Spielproben

Getestet am 18.12.2026 mit einer isolierten SillyTavern-1.19.1-Kopie, aktiven Makros und Preset-Regex. Für die Modellläufe wurden nur die synthetischen Szenen verwendet. Deutsch, Standard, Semi-strict mit Tools, feste Würfel und Temperatur 0,2. In späteren Zügen unterscheiden sich die bisherigen Antworten. Die Eingabewerte unten beziehen sich jeweils auf den identischen Start vor den gemeinsamen Präzisierungen in 44 und 45. Die absoluten Werte der Arbeitsfassung können deshalb leicht abweichen.

| Kimi · Szene | Full | Off | Beobachtung in beiden Modi |
|---|---:|---:|---|
| `studio` · Funkhaus | 23.848 | 21.972 | Um 17:59:52 Uhr noch verriegelt. Entriegelung ab 18 Uhr, Eintritt und Rückkehr ins Freie. |
| `pier` · Steg | 23.776 | 21.900 | Nach 30 Sekunden etwa ein Viertel. Eva erreicht Alex um 08:02 Uhr. |
| `stairs` · Wasserturm | 23.752 | 21.876 | Beide Absätze heißen „Absatz“. Unten → oben → unten. Full zeigt den Marker auf der aktiven Etage. |
| `archive` · Bahnhof | 23.900 | 22.024 | Der Umschlag bleibt zunächst zu. Der Raum wird beim Lesen bekannt. Erst im dritten Zug betritt Alex ihn. |

**Eingabe pro Einstieg.** Kimi (`yetalabs/kimi-k3.1-pro-abliterated`) brauchte in allen vier Fällen 1.876 Tokens weniger. Gemini Carbon (`google/gemini-4-carbon`) im ersten Funkhaus-Zug 24.492 gegenüber 22.410, also 2.082 weniger. Das misst die Anfragen dieser Version. Die Länge der Antworten kann auch in Off steigen.

**Grenzen.** 22 ausgewählte Kimi-Antworten aus elf Zugpaaren und zwei Gemini-Antworten. Die Versuche mit altem Preset, verworfene Testaufbauten und zusätzliche Wiederholungen sind hier ausgeklammert. Nur der Einstieg im Funkhaus wurde auch mit Gemini geprüft. 25 Raumstände einschließlich Wiederholungen bestanden die Prüfungen zu Abmessungen, Grenzen, Überschneidungen, Zuordnung und Verbindungen. Das ist eine kleine Probe. Die Modelle können weiterhin Fehler produzieren. Ein einzelner bestandener Geheimnistest bietet keine Garantie.

**Echte Oberfläche.** 64 lokale Prüfungen der Anfragen, darunter Deutsch und Englisch, beide Profile, beide Atlas-Modi, Merge und Semi-strict mit Tools, Spielstände nach einer Pause und vier Prüfungen der Gedankenfelder. 13 Antworten bei 1.440, 390 und 320 Pixel Breite wurden im Chat dargestellt. Beim Wechsel Full → Off → Full blieben die gespeicherten Nachrichten nach erneutem Laden erhalten. Der Name des aktuellen Raums steht jetzt am oberen Rand, damit die Spielfigur ihn seltener verdeckt. Bei 320 Pixel Breite berührten sich in vier der sieben Kartenansichten noch die Begrenzungen von Text und Marker. Hier hilft bei Bedarf der Kartenzoom.

## Verbindungen und Fehlerbilder

| Regel | Aufgabe |
|---|---|
| `05a - Maps - User Position` | Passt der Name nicht zur Persona, ist der Ort unbekannt oder wurde der Raum noch nicht betreten, ergänzt die Regel keinen Marker. |
| `10a8`, `10d3`, `10d4` | Etage für die Anzeige in Karte und Raum mitführen. Bei einer abweichenden dritten Koordinate keinen Türmarker erzeugen. |
| `Pixel · Atlas off · Skip prior map in prompt` | Nur für die Modellanfrage und nur zwischen den erwarteten Nachbarabschnitten. |
| `00a` und `Pixel · Repair paired thought answers` | Eindeutige, beobachtete Abschlussfehler bei Erinnerungen, Profilen sowie Antwort 4 und 5 in der Darstellung und im nächsten Kontext berichtigen. |

Ein zusätzlicher Vergleich mit 127 älteren gespeicherten Testausgaben mit `map_index` ergab 52 statt 22 erkannte Positionen für die Testpersona Alex und 576 statt 461 erzeugte Türmarker. Das sind Vergleiche der Anzeige auf identischen Eingaben. Darunter sind Wiederholungen und Fälle ohne verwertbare Position. Die Zahlen messen keine Trefferquote des Modells.

Die Rohtexte bleiben erhalten. Die Reparaturen setzen vorhandene Inhalte voraus. Bei fehlenden Feldern, offenen Blöcken oder gekürzten Antworten den Spielstand prüfen und gegebenenfalls neu generieren. [Befunde zu 44 und 45](PIXEL-44-45.md)

## Lokal nachvollziehen

```sh
node tools/check-preset.mjs
node tools/check-preset.mjs presets/Vexa-Pixel-Alpha.json
node tools/scene-probes.mjs atlas studio
node tools/scene-probes.mjs atlas stairs
node tools/scene-probes.mjs atlas pier
node tools/scene-probes.mjs atlas archive
```

Die Befehle prüfen lokal oder geben die Testdaten aus. Sie starten keine Modellanfragen. Für einen Spieltest pro Variante einen frischen Chat anlegen. Die Angaben aus dem jeweiligen Beispiel übernehmen, die Züge der Reihe nach senden und nach jedem Zug die Nachricht, den Rohtext und die aufgeklappte Konsole vergleichen. Die vier Szenen enthalten feste Würfelwerte für einen kontrollierten Vergleich. Ein normaler Chat würfelt selbst.

## English

In **02 · ⚙️ User Settings**, set the last value of `{{setvar::sfwAtlas::full}}` to `full` or `off` before play. Keep the chosen mode throughout the chat. Both work with Standard and Lite. Keep the preset regex enabled. Full retains maps across visits and produces 16 state sections. Off uses 15 and describes position, obstacles, access and sound in words. Travel time, entry conditions and dice still apply.

Changing the setting leaves the original message intact. The prompt filter omits a well-formed map section in Off. Once an Off save takes over, returning to Full cannot reliably recover the old geometry. Start a new chat for the other mode.

In `atlas piano` the 30 cm passage inside the instrument spans 15 body lengths for the spider. She can clear 8 mm of headroom but needs at least 6 mm. In `atlas pinch` the opening is only 4 mm high. The piano stays in the same room in Full and the player cannot see inside. Physical access, perspective and communication also apply in Off.

Kimi reached the felt in 15 seconds at 8 mm in Full. The map retained one room. Pixel remembered the journey and Alex remembered her message. At 4 mm in Off Pixel stayed outside. We checked request assembly for both scenes in both modes. Model responses covered one mode per scene.

Known, accessible and visited are separate. A visible locked door can be mapped. A protected room stays out of the map until the reveal. Only actual entry promotes it to a visited room. Outside, Full keeps established interiors and clears the active map and floor. Before the first interior, its map tabs show the original empty state. Off hides them. Room names are matched within map and floor. Identical names on the same floor remain ambiguous.

The four startup pairs above used Kimi and saved 1,876 input tokens each in Off. Gemini Carbon saved 2,082 on the studio opening. These were measured before the shared changes to 44 and 45. Output lengths vary. The selected sample covers 22 Kimi responses plus two from Gemini. The studio door stayed locked until 18:00. Eva arrived on time. Two landings with the same name remained distinct. The hidden room appeared only after opening the envelope. These are limited observations.

We also checked 64 local request builds and rendered 13 replies at three viewport widths. The active room label now sits at the top. On narrow screens its bounds can still overlap the player marker. Zoom in if necessary. Narrow filters handle known closing errors in memory, profiles and paired thought answers for display and subsequent prompts. They cannot restore missing content. The commands above run local checks and print fixtures without sending model requests. Start a fresh chat per mode for an independent comparison.
