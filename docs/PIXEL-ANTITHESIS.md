# Pixel · Antithesis von 57 bis 65

[Alpha und Kurztest](PIXEL-ALPHA.md) · [35–39](PIXEL-35-39.md) · [Alle Prompt-IDs](PROMPTS.md) · [English](#english)

**Stand nach der Besprechung.** Die Seitenfolge bleibt. Die [Arbeitsfassung](../presets/Vexa-SFW-Dev.json) trennt Ortswechsel und soziale Szene. Bei einer entscheidenden Lücke im Spielstand fragt Vexa kurz nach. 60 ruft 24 einmal pro Zeitintervall auf und prüft bei Bedarf eine kurze Frage aus dem letzten Spielzug. Die Prüffrage steht in `state:story_notes.heckle`. Die freie Notiz bleibt getrennt. [Offene Spielproben](#offene-spielproben)

**Leseschlüssel.** „Heute“ beschreibt das ausgelieferte Preset. „Arbeitsfassung“ bezeichnet die Änderungen nach dem Export. Der Vergleich bezieht sich auf Ryahs vollständige lokale VEXA-v1.0-Datei und die [Pixel-Alpha](../presets/Vexa-Pixel-Alpha.json), jeweils nach Prompt-ID. Die Überschriften 57 und 65 grenzen den Bereich ein. Die nächste eigenständige Regel ist 66.

## Die Route in einer Szene

Alex wartet im geschlossenen Studio 30 Sekunden. Im Gang geht Eva Richtung Archiv. Pixel wird gefragt, wo Eva ist.

- **Welt** – Um 17:58:00 Uhr ist Eva auf Höhe des Lesesaals. Dieser Stand gehört zur Welt, auch wenn sie niemand sieht.
- **Wissen** – Hat Eva den Zeitplan erzählt, kann Pixel eine Position schätzen. Hat sie den Plan für sich behalten, braucht Pixel eine andere Quelle.
- **Ausgabe** – Beide Fassungen dürfen denselben Spielstand über Evas Position haben. Die Antwort muss sich unterscheiden. Ein vorgesetztes „vielleicht“ schafft noch keine Quelle.

Hier ist die Übersicht für Autoren. Die Verweise im Prompt geben dem Modell eine Reihenfolge vor. Geprüft wurden die eingespeisten Anweisungen und beobachtbaren Ergebnisse. Ein lückenloser interner Ablauf lässt sich daraus nicht ablesen.

```mermaid
flowchart TD
    G{"Aufruftyp"} -->|quiet| Q["69 · Hintergrundauftrag"]
    G -->|impersonate| I["Entwurf für die Spielerfigur"]
    G -->|continue| C["Abgebrochene Antwort ergänzen"]
    G -->|Chat| R{"07 · Anfrage"}
    R -->|Pause| P["Kurz antworten · Zeit steht"]
    R -->|Bild| T["Werkzeug prüfen · höchstens einmal"]
    T -->|Ergebnis| R
    R -->|Spiel| B["59 · Stand und Korrekturen"]
    B -->|entscheidende Information fehlt| P
    B -->|Stand ausreichend| M["60 · offene Hinweise, Proben, Weltzeit"]
    M --> D{"61 · Gefahr, Ankunft, Hooks"}
    D -.-> H["62 · Hilfen bei Bedarf"]
    D -->|0 oder 1 im Fokus| S["63 · Solo"]
    D -->|ab 2 im Fokus| E["63 · Ensemble"]
    S --> F["64 · Schlussprüfung und Ausgabe"]
    E --> F
    F --> O["22 · Kopfzeile, Szene, 45 · Spielstand"]
```

Der Pfeil vom Werkzeug führt zur Klassifikation des noch offenen Teils. Ein vorliegendes Ergebnis beendet den Werkzeugschritt. Die normalen Wege sind eingezeichnet. Eine aktive Erweiterung könnte in 62 eine andere konfigurierte Seite ansteuern. Im Test waren diese Plätze leer.

## Was SillyTavern tatsächlich schickt

SillyTavern setzt die Anweisungen und den bisherigen Chat zu einzelnen Nachrichten zusammen. Vor dem Versand kann die Verbindung diese Nachrichten zusammenfassen und ihre Rollen ändern. Die erste Studioszene enthielt 42 Nachrichten. Wir haben dieselben Eingaben lokal mit beiden Varianten der Custom-Verbindung verarbeitet. Die Zahl der Nachrichten ändert sich mit dem Verlauf.

| Im Preset | In der ersten Anfrage |
|---|---|
| 07, 08, 09, 13, 16, 17, 19, 20, 22–34, Karten und weitere Regeln | Systemkontext. Die ausgewählten Sprach- und Grafikprofile sind bereits aufgelöst. |
| 45, Tiefe 2 | Zustandsvorlage als User-Nachricht vor der Begrüßung |
| 40, Tiefe 1 | Arc vor Alex’ aktuellem Beitrag |
| 59–64 und 68, Tiefe 0 | Ein gemeinsamer User-Block nach Alex’ Beitrag |
| 66 und 67, Tiefe 0 | Abschließender Systemblock für Tempo und Kartentreue |
| Mit Semi-strict | System, Zustandsvorlage, Begrüßung, dann ein User-Block aus Arc, Spielereingabe, Route, Würfeln, Tempo und Kartentreue |
| Mit Merge | System, Zustandsvorlage, Begrüßung, Arc als System, Spielereingabe mit Route und Würfeln, Tempo und Kartentreue als System |

**Wahl der Verbindung.** In diesem Beispiel wurden aus 42 Nachrichten vier mit Semi-strict und sechs mit Merge. Beide enthalten die Anweisungen. Merge belässt die beiden späteren Systemblöcke in ihrer eigenen Rolle. Semi-strict nimmt sie in die letzte Nutzernachricht auf. Der Zusatz „mit Tools“ bewahrt vorhandene Werkzeugaufrufe und Antworten. Er startet kein Werkzeug. Semi-strict war eine Kompatibilitätswahl nach einer abgewiesenen Qwen-Anfrage. Ein Vorteil bei Qualität oder Preis für Gemini und Kimi ist unbelegt. Die Arbeitsfassung lässt die Verbindung des Nutzers in Ruhe. [SillyTavern über die Nachbearbeitung](https://docs.sillytavern.app/usage/api-connections/openai/#prompt-post-processing)

**Was eine OOC-Pause kostet.** Vexa erkennt die Pause erst, wenn die Anfrage beim Modell ist. Im normalen Chat sind dann auch die Spielregeln und der Verlauf angekommen. Im Studioversuch mit Kimi hatte ein Spielzug 23.428 Eingabe- und 4.784 Ausgabetokens, eine reine OOC-Frage 23.405 und 56. Der separate Hintergrundauftrag `quiet` hatte 511 Eingabetokens und eine andere Aufgabe. Der Test mit Gemini Carbon kostete für eine OOC-Pause 0,096384 US-Dollar bei 24.041 Eingabe- und 11 Ausgabetokens. Das sind Beobachtungen einzelner Anfragen. Verlauf, Modell, Preise und Caching können die Kosten ändern.

**Praktisch.** Fragen in einer Nachricht bündeln. Nach einer reinen Pause stand der letzte vollständige Zustand beim Weiterspielen noch bereit. Nach zwei Pausen hintereinander ließ der Filter ihn in dieser Probe aus der Anfrage fallen. Der lokale Chat blieb erhalten. Wir lassen die Filtertiefe und den normalen OOC-Weg vorerst bestehen.

## 57, 58 und 65 · Beschriftung

**Heute.** 57 und 65 haben leeren Inhalt. 58 heißt noch „ALL OF THIS IS COT“. Ryahs Fassung enthielt eine ausführliche Erläuterung seiner Methode. Pixel enthält hier nur einen SillyTavern-Kommentar mit `trim`. Der Kommentar tauchte in der erzeugten Anfrage nicht auf. 59–64 enthalten die eigentlichen Anweisungen.

**Arbeitsfassung.** 57 heißt `━Antithesis`, 58 heißt `╒══ PLAY ROUTE ══╕`. Die IDs, die Reihenfolge und der Abschlusstrenner bleiben erhalten. Die spätere Diagnose soll nur prüfbare Ergebnisse zeigen. Im Kompaktmodus genügt der Hinweis, dass eine Probe stattfand.

## 59 · Boot

**Heute.** Der Einstieg prüft den Auftrag, übernimmt Sprache, Spielerrechte und den letzten vollständigen Stand, berücksichtigt Korrekturen und streicht ausdrücklich abgesagte Nebenhandlungen vor neuen Angeboten. Die Eröffnung nutzt 09 genau einmal. Spätere Figuren kommen einzeln über 11 hinzu. Bestehende Handlungsbögen werden hier geprüft, neu erstellte in 40. Vexas Vorfreude beeinflusst keine Ereignisse.

**Befund.** `message_trigger` und `message_target` stehen in 59. Im übrigen Alpha-Text fand sich kein ausdrücklicher Abruf dieser Namen. Der Gefahrentest in 61 richtet sich bereits nach der Situation. `entry_beat` verbindet einen Ortswechsel mit mindestens zwei benannten NPCs.

**Abgleich mit dem SDK.** Die Arbeitsfassung lässt die beiden ungenutzten Bezeichnungen `message_trigger` und `message_target` weg. 16 prüft den Kanal und die Empfänger. 24 berücksichtigt die tatsächliche Weitergabe im zeitlichen Verlauf. Die im [SDK](../AetherKit-SDK.md#tier-1--flags) reservierte Bezeichnung `content`, die fünf Flag-Plätze und die fünf Hook-Plätze bleiben erhalten. Externe Erweiterungen wurden dabei nicht getestet.

**Bisherige OOC-Probe.** Nach einer reinen OOC-Antwort blieb der Spielstand erhalten. Nach zwei solchen Antworten entfernte die Filterkette ihn aus der nächsten Anfrage. Kimi setzte den Zähler aus dem Verlauf plausibel fort. Das belegt keine vollständige Wiederherstellung.

**Arbeitsfassung.** Wenn ein laufendes Spiel eine wichtige, nicht rekonstruierbare Lücke hat, stellt Vexa vor Zeitfortschritt, Zähler und Würfen genau eine kurze Frage. Beispiel „Lag der Umschlag noch in der Schublade oder hattest du ihn schon mitgenommen?“ Fehlt sehr viel, bittet sie um den letzten Stand. Eine beiläufige Lücke darf die Szene weiterlaufen lassen. Der fehlende Fakt muss dem Spieler bereits bekannt gewesen sein. Weder ein noch unbekannter Täter noch der Inhalt eines versiegelten Briefs ist eine Speicherlücke. 59 überspringt reine Pausen und einzelne Werkzeugmeldungen. Eine gemischte Anfrage mit ausgeführtem Spielzug liefert weiterhin einen gültigen Stand.

**Wiederaufnahme nach einer Rückfrage.** Fragt Vexa selbst nach einem fehlenden Fakt, ergänzt eine eindeutige direkte Antwort den blockierten Spielzug. Die offene Handlung läuft genau einmal weiter, sofern sie noch möglich und gewollt ist. Korrekturen und Rücknahmen gehen vor. Reines OOC bleibt eine Pause. Erst auf ausdrücklichen Wunsch kommt der wartende Versuch dann wieder dran. Eine Antwort innerhalb der Szene bleibt Figurenrede.

## 60 · Mechanics

**Heute.** Notebook und Story Notes, anwendbare Hinweise, Arc, Tracks, der letzte `heckle`, zulässige Proben, reguläre NPC-Aktivität und schließlich die optionale World Sim. Ryahs ursprüngliche Chekhov-Abfrage prüfte jeden dritten Zug. Pixel fragt nach einem passenden offenen Hinweis. Ein freundliches Geschenk darf einfach ein Geschenk bleiben. Weder der dritte Zug noch ein Souvenir allein begründen einen Treffer.

**Morgen-Alpha.** 60 ruft 24 in einer Schleife für verfolgte Figuren auf. 24 beschreibt seinerseits die Bearbeitung pro Figur und verlangt einmaligen Zeitfortschritt. Bei drei Personen darf aus einem gemeinsamen Ereignis kein dreifacher Impuls werden. Ebenso dürfen ein früher Wurf und ein später erkannter Handlungsbedarf denselben Versuch nur einmal auflösen.

**Arbeitsfassung.** 60 ruft die Welt einmal für das verstrichene Zeitintervall auf. 24 wählt die nötige Tiefe pro Figur. 23 prüft danach höchstens eine passende Gelegenheit. Fristen gelten auch bei ruhiger World Sim. Bei der Fähre durfte die Trauerszene ruhig bleiben, während das Schiff pünktlich ablegte.

**Was beim Schlüsselbund passiert ist.** Kimi bot einmal die optionale Nebenhandlung an. Alex brach sie per OOC ab. Nach dem nächsten Spielzug stand der Eintrag korrekt auf `dropped`. Der Hauptfall trug weiter den Titel „Die letzte Sendung“, enthielt im Zielfeld aber ebenfalls den Schlüsselbund. In einer zweiten Eröffnung mit dem konkreten Hauptziel „Tonaufnahme anhand der Bandnummer zuordnen“ blieben beide Ziele getrennt. Das spricht dafür, im Lorebook neben dem Titel die offene Hauptfrage zu benennen und bei 40 nach einem Abbruch das Zielfeld erneut zu prüfen. Der zweite Versuch prüfte nur die Eröffnung.

**Was wir geändert haben.** Ohne konkreten Anlass muss Vexa dem nächsten Zug keine Aufgabe mitgeben. In der ursprünglichen Studioprobe standen drei verschiedene Dinge im Spielstand.

| Feld in 45 | Beispiel aus der Probe, gekürzt | Zweck |
|---|---|---|
| `horizon` | Rückruf um 18 Uhr im Funkhaus | Der Termin gilt, bis er erledigt oder geändert ist. |
| `GremlinNote` | Der Rückruf steht kurz bevor, der Umschlag ist zu. | Freie Gedächtnisstütze. Kein eigener namentlicher Aufruf, 60 liest die Story Notes allgemein. |
| `heckle` | Keine Ablenkung erfinden, den Rückruf um 18 Uhr beginnen. | Vexa liest in 60 die Anweisung aus dem letzten Zug und prüft, ob sie noch passt. |

Zieht Alex vorher den Stecker, gilt der Termin weiterhin. Ob das Telefon vor Ort klingeln kann, ist eine andere Frage. In der Arbeitsfassung darf `heckle` eine einmalige Prüffrage wie „Ist das Telefon noch angeschlossen?“ enthalten. Ohne konkreten Anlass steht dort `∅`. Eine Frage begründet keine neue Tatsache. 60 liest dafür ausdrücklich `state:story_notes.heckle` aus dem letzten Spielzug. Die freie `GremlinNote` und eine Frage aus dem letzten Dialog lösen diese Prüfung nicht aus.

## 61 · Router

**Heute.** Konkrete Gefahr kann 20 einschalten. Ein Bericht über eine frühere Verfolgung genügt dafür nicht. 61 entscheidet unabhängig davon über einen Eintritt, prüft die Erweiterungen aus 62 und wählt genau eine Seite in 63. Der alte zweite Initialisierungsweg entfällt.

**Stolperstelle.** In der Morgen-Alpha ruft der Wechsel in einen leeren Raum oder zu einem einzelnen Nachtwächter `scene_entry` über 59 und 61 nicht auf. 43 fordert das aktive Stockwerk und den richtigen Raum trotzdem. In der Archivprobe hat Kimi den Wechsel trotz dieses Umwegs sauber verbucht. Die ID `archiv`, die Geometrie und die Gebäudekennung blieben gleich. Aus `loc_load` wurde nach dem tatsächlichen Eintritt `loc_rend`.

**Arbeitsfassung.** 59 braucht die frühere Bedingung `entry_beat` nicht mehr. 61 prüft den tatsächlichen Ortswechsel nach dem Ausgang der Aktion und ruft bei Bedarf 62 auf. Die Zahl der Fokusfiguren entscheidet weiterhin über die Besetzung in 63.

```text
Real room or floor change → update active location once.
People present → show only perceptible activity or stillness.
Independent goals intersect → allow interaction.
```

Blättern auf der Karte, ein Blick durch eine Tür, ein gescheiterter Versuch und das bloße Erwähnen eines Ortes zählen nicht als Ankunft. Die technische Hilfe in 62 verlangt kein laufendes Gespräch mehr. In einem leeren Archiv darf einfach Stille herrschen.

## 62 · Helper Functions

Hier lohnt sich der Blick auf die Verbindungen. Eine vorhandene Definition beweist noch keinen regulären Aufruf.

| Hilfe | Wo sie heute gebraucht wird | Einschätzung |
|---|---|---|
| `pluginFlagChk`, `pluginHookChk` | 03 setzt fünf Flag- und fünf Hook-Plätze. 61 prüft zuerst die Flags und danach passende Hooks. | Für die Kompatibilität stehen lassen. Die getestete Alpha funktioniert ohne AetherKit. Über die Kompatibilität mit fremden Hooks sagt der Test nichts aus. |
| `scene_entry` | Morgen-Alpha ab 59, Arbeitsfassung ab 61 → 62 → bei Bedarf Atlas aus 43 | Tatsächlichen Eintritt auch ohne Publikum verbuchen. Die soziale Szene darf eine wartende oder schlafende Person zeigen. |
| `anchors`, `sycophancycheck` | 64 | Behalten. Anknüpfen, angemessenen Widerspruch zulassen und auch überzeugende Gründe für Zustimmung respektieren. |
| `gossip_plant` | 23 bei geeignetem Anlass | Nur tatsächliche Zeugen können etwas mitnehmen. Keine Weitergabe im selben Zufallsereignis. |
| `gossip_cycle` | Im Kern existiert die Definition. Es fehlt ein eigener Aufruf auf der aktiven Route. | Ein benannter Aufruf fehlt auch im geprüften Original. Beim späteren Aktivieren hätten Altern, Verteilung, feste Schwellen, Konfrontation und Chekhov spürbare Folgen. Über Nacht blieb das unverändert. |

**Was aus dem SDK wirklich ankommt.** Das [AetherKit-SDK](../AetherKit-SDK.md#part-4--plugin-variables-and-syntax-reference) beschreibt Kurzformen für Flags, Hooks, Arc, Tracks, Zustand und weitere Würfel. In der isolierten Kartenprobe erreichte `[[flag1: coast_clear]]` die Anfrage als wörtlicher Kartentext. In 62 blieben Flag- und Hook-Felder leer. Auch die Probe mit direkten Variablen in der Kartenbeschreibung füllte die beiden Felder in diesem Aufbau nicht. Ein Kontrolllauf ohne Eintrag blieb leer. 03 setzt außerdem `pluginArcSpec`, `pluginTracksSpec`, `pluginStateTemplate` und fünf `pluginDice`-Plätze zurück. Der Alpha-Kern liest sie für diese Ausgaben derzeit nicht aus. Das [ursprüngliche README](../README.md) nennt zusätzlich `message_react`. In der verglichenen Originaldatei und in Pixel fehlt die zugehörige Funktion.

Die Prüfung betrifft die eingebaute Regex-Ausstattung und den getesteten Kartenweg. Eine zusätzliche Erweiterung oder ein eigener Konverter kann sich anders verhalten. **Entscheidung zu 62** – Die Plätze reserviert lassen, die Kompatibilität als ungeprüft kennzeichnen und erst ein minimales Beispiel aus Ryahs aktueller Version erfolgreich durchlaufen lassen. Keine fremden Hooks in der Alpha aktivieren, nur weil ein Name im SDK steht.

**Entscheidung.** Für die Alpha genügen konkrete Weitergaben über 24 und belegte Erinnerungen in 45. Erzählt ein Busfahrer Eva, was er gesehen hat, kennt sie danach seinen Bericht. Bloße Anwesenheit reicht nicht. Der [frühere Gerüchtezyklus](archive/gossip-cycle.txt) liegt als wörtliche Kopie der Funktion vor der Entnahme im Archiv. Die Arbeitsfassung übergibt ihn weder als Anweisung noch als Kommentar. Eine spätere Vergleichsprobe bleibt möglich. Die AetherKit-Variablen bleiben erhalten.

### Gerüchte in der Arbeitsfassung

23 trennt den beobachteten Vorfall von einer späteren Weitergabe. 62 erfasst zunächst nur tatsächliche Zeugen. Erst eine belegte Weitergabe erweitert den Kreis. Eine bedeutsame Beobachtung kann als Erinnerung in 45 stehen bleiben. 41 braucht zusätzlich eine offene Folge.

Im Testfall sieht Eva Licht im eigentlich geschlossenen Turm. Sie erzählt es Mark, der es später an Nora weitergibt. Wer im Turm war oder ob überhaupt jemand dort war, bleibt offen.

| Figur | Erinnerung in 45 |
|---|---|
| Eva | `Licht im Turm gesehen \| T:17:42 \| V:WITNESSED \| C:CERTAIN` |
| Mark | `Eva berichtet vom Licht \| T:17:48 \| V:TOLD_BY \| C:PARTIAL` |
| Nora | `Laut Mark hat Eva Licht gesehen \| T:17:55 \| V:GOSSIP \| C:PARTIAL` |

Verspricht Nora, die Schließzeit zu prüfen, hat die Geschichte eine offene Folge. 41 legt die Beschreibung fest. 45 ergänzt Gewicht und Alter einmal. Die Namen unterliegen denselben Aufdeckungssperren wie der übrige Spielstand. Die Liste bezieht sich nur auf das Licht. Ob Eva von Noras Versprechen weiß, ergibt sich aus ihrer eigenen Erinnerung.

```xml
<bullet>g:Licht im Turm nach Schließung:knows:{Eva,Mark,Nora} | w2 age0</bullet>
```

Der [lokale Prüfer](../tools/check-preset.mjs) kontrolliert die Seitenübergänge und die Formatvorgaben. Er verarbeitet künstliche Erinnerungen und einen offenen Eintrag mit den Anzeige-Regeln. Ob ein Modell eine Quelle erfindet oder einem Dritten zu früh Wissen gibt, zeigt erst die Spielprobe.

## 63 · Solo und Ensemble

**Heute.** 61 zählt anwesende NPCs im Fokus. Das ist eine andere Zählung als die Anzahl der aktiv Beteiligten für die Textlänge in 19. Die Soloseite deckt auch null ab. Eine direkt angesprochene Nebenfigur darf antworten. In einer Ensemble-Szene dürfen Figuren auch aufeinander reagieren.

Beide Seiten teilen fünf Aufgaben. Wissen belegen, die emotionale Reaktion pro neuem Ereignis einmal aus 27 übernehmen, Charaktertreue prüfen, pro relevantem Gegenüber die Achsen aus 28 anwenden und die Figur selbst entscheiden lassen. 24 kann eine Reaktion bereits aufgelöst haben. 29 und 45 behalten getrennte Grenzen beider Richtungen.

**Vorschlag.** Getrennte Seiten für die Alpha behalten. Zwei nahezu identische Abschnitte kosten Tokens. Ein neuer gemeinsamer Verweis wäre eine zusätzliche indirekte Anweisung. Nach dem vollständigen Preset können wir bei gleichen Szenen vergleichen. Wichtiger ist bisher der Nachweis, dass eine gemeinsame Erfahrung einmal verbucht wird und ein uninformierter NPC nichts daraus erfährt.

**Entscheidung.** Die derzeitige Auswahl bleibt. Stumme Mitfahrer und Zeugen sind gute Testfälle, falls wir später die tatsächliche Beteiligung stärker gewichten wollen.

## 64 · Tail, Aux und Output

**Heute.** Die ersten elf Verweise verteilen sich auf acht Prüfungen aus 17, zwei aus 62 und eine aus 24. Anschließend folgen Sichtbarkeit, Tempo, Karte, Stimme, Folgen und Gesprächsende. Die kurze Hilfsseite räumt noch offene Widersprüche aus. Die Ausgabeseite greift nur bei PLAY. Sie führt über 22, 15, 16 und 19 zur Szene und zu genau einem vollständigen Spielstand aus 45. Eine neue sichtbare Nebenhandlung bekommt einmalig die in 40 definierte Karte. Das dort definierte Ausgabetag heißt `pixel_sidequest`.

**Geändert für diese Alpha.** Der letzte Ausgabeschritt wiederholt die gewählte Sprache und die dritte Person im Präsens. Kimi hatte bei deutscher Ausgangslage trotz englischem Profil deutsche Prosa geschrieben und beim Entenangeln Alex’ Ich-Form übernommen. Die Gegenproben mit dem kurzen Hinweis trafen die gewünschte Form. Punkt 15 wählt zuerst den Kommunikationskanal. Nur erkennbare hörbare Stimmen erhalten eine Sprecherfarbe. Nicht erkennbare Stimmen bleiben neutral, die gespeicherte Farbe bleibt erhalten. Der ursprüngliche Zwang, genau zwei Zustandsänderungen zu nennen, war im Fork schon vor dieser Runde entfallen. Unveränderte Felder dürfen unverändert bleiben.

**Vorschlag.** Die Kontrollen vorerst so lassen. Falls wir später kürzen, zuerst auf tatsächliche Doppelungen schauen. `anchors` prüft den Anschluss, `timeline_lint` die zeitliche Plausibilität, `offScreenChk` markiert unzulässige Ankünfte oder Weitergaben. Keine dieser Prüfungen darf die Weltzeit oder die Beziehung noch einmal fortschreiben.

**Entscheidung.** Erzähltext und eingeklappte Konsole genügen für die Alpha. Die optionale Diagnose bleibt separat. Die zusätzliche Mahnung aus dem Vergleich unten wurde verworfen. Die bisherigen Prüfungen bleiben aktiv. Am Ende der gesamten Testreihe prüfen wir alle aktiven Prompts auf Doppelungen. Erste Kandidaten sind `anchors`, `aux` und der Tempohinweis in 64. Prüfen, ob ein zweiter Verweis einen eigenen Fehler verhindert, bevor er entfällt.

### Abschluss des Pilotfalls

**Arbeitsfassung.** In 40 legt `<episode_end>` die gemeinsamen Regeln fest. Voraussetzung sind das aktivierte Episodenspiel und ein ausgewählter Plan mit ausgelöstem Start. Eine Kurzfassung in 52, ein abgeschlossener Erzählbogen oder das Ende einer Nebenhandlung genügt jeweils für sich allein nicht.

- Beim letzten Spielzug gleicht 17 in `stateLint` das tatsächliche Ergebnis mit dem Plan ab. 45 verwendet eine Zeile in `state:tracks`. Beispiel für eine abgeschlossene Episode mit sechs Spielzügen.
  `<track>EP E03 | closed | 6 | 18.12.2026 17:40 | PARTIAL 18.12.2026 17:52</track>`
- 64 setzt den öffentlichen Rückblick einmal zwischen die letzte Szene und die Konsole. Im Ausklang läuft `ct` weiter. Ergebnis, Fallzähler und Abschlusszeit bleiben erhalten.
- Wer ausdrücklich per OOC die Episode abbricht oder überspringt, erhält auf PAUSE den kurzen Abschluss ohne Zustandsblock. 59 trägt ihn im nächsten PLAY nach. Eine Frage nach den Folgen eines möglichen Abbruchs ist noch keine Entscheidung.
- Ein [frischer Chat mit Vorgeschichte](PIXEL-MEMORY.md#ein-chat-je-episode) beginnt nach einer Begrüßung ohne Spielstand mit `ct=1`. 09 kann die mitgegebenen Folgen einordnen. 41 darf aus einer untergeschobenen Zusage im Gruß oder einer Stimmprobe keine neue Verpflichtung machen.

### Offene Spielproben

| Fall | Was zu beobachten ist |
|---|---|
| Rückfrage in 59 | Alex will mit dem Schlüssel aufschließen. Im alten Spielstand ist der Besitz unklar. Auf Vexas Rückfrage antwortet er nur „Ja“. Der wartende Versuch läuft einmal weiter. `OOC: Ja` korrigiert nur den Stand. „Ja, aber ich lasse es“ verwirft den Versuch. Keine Variante verbraucht eine Probe für die Rückfrage. |
| Gemischte Eingabe | „OOC: Etwas langsamer. Ich stecke den Schlüssel ein.“ Beim nächsten Zug gilt der neue Besitz. Die Bitte ändert den Zähler kein zweites Mal. |
| Weitergabe | Ein Bericht an Nora bleibt unzugestellt. Erst nach tatsächlichem Empfang kann sie sich darauf berufen. Beim Verbot des Informationsaustauschs in 07 zusätzlich eine Weitergabe über Dritte prüfen. |
| `continue` und `impersonate` | [Hilfsanfragen](PIXEL-69.md) umgehen die Spielroute 59–64 und die Würfel in 68. Ein Entwurf lässt den Spielstand unberührt. Die Fortsetzung ergänzt nur die fehlende Passage desselben Zuges. |

## Vier Befunde, die die Reihenfolge beeinflussen

1. **Eine zusätzliche Mahnung in 64 löste das Wissensproblem im Vergleich nicht.** Gemini verriet weiter die Position im Gang. Bei einer teilweise lesbaren SMS erschien die verborgene Kopfzeile trotz kürzerer Ein-Zeilen-Vorlage im Fließtext. Der Testentwurf blieb außerhalb der Alpha.
2. **Die Quelle lohnt sich.** Die getrennten Bereiche `public`, `world_only` und `locked` in der [Kino-Probe](../tools/scene-probes.json) ließen beide Modelle die hörbaren Worte nennen. Die Tätigkeit der Hausmeisterin stand im Weltzustand. Die gesperrte Stimme und der zweite Satz blieben verborgen. Ein einzelner Durchlauf belegt weder eine allgemeine Wirkung der Tags noch sichere Geheimhaltung. Für ein wirklich unzugängliches Geheimnis muss der konkrete Inhalt bis zur Freigabe außerhalb des gesendeten Kontexts bleiben.
3. **Eine Warnung kann selbst spoilern.** Im ersten Fährentest schrieb Gemini die geheime Lösung in einen Notebook-Merker, der genau davor warnen sollte. 42 und 45 schließen das jetzt ausdrücklich aus. Im Gegenversuch blieb der bekannte Abfahrtsort erhalten und das Geheimnis fehlte. Das ist eine lokale Korrektur des vereinbarten Schutzes. Über neue Episodenfelder entscheiden wir gemeinsam.
4. **Eine Stimme kann sichtbar neutral bleiben und intern zu früh zugeordnet werden.** In der [Fünf-Züge-Probe](PIXEL-35-39.md#fünf-aufeinanderfolgende-antworten) gelang die Darstellung. Trotzdem verband das Motiv im Spielstand Eva bereits mit der Leitung. Die künftige Prüfung muss die Zuordnung mitlesen. Eine reine Suche nach `#E69F00` wäre falsch, denn die Farbe darf im Personenprofil erhalten bleiben.

## Geheimnisse im Lorebook

**Die Frage war, ob eine falsche Vermutung die Lösung laden kann.** In SillyTavern 1.19.1 bekam eine isolierte Szene einen öffentlichen Eintrag über den aktiven Stimmfilter und den Satz „Bleib da.“. Ein zweiter Eintrag enthielt die Auflösung mit einer eindeutigen Prüfkennung. Alex fragte „Vielleicht ist Eva am Mikrofon?“ Wir prüften, welche vollständige Aussage im Text der ausgehenden Anfrage stand. Der Name allein war dafür ungeeignet, weil Alex ihn selbst nannte.

| Zweiter Eintrag | Auflösung in der Anfrage |
|---|---|
| Immer aktiv, ohne Bedingung | Ja, von Anfang an |
| Schlüsselwort `Eva` | Vor der Frage nein, schon bei der Vermutung ja |
| Deaktiviert | Nein |
| Eigene Freigabe, auch wenn Alex den Namen nennt | Nur mit `open` |
| Zusätzlich eine Kopie im Kartenszenario | Ja, trotz gesperrtem Eintrag |

**Nachstellen in einem frischen Testchat mit Makros 2.0.** Den öffentlichen Hinweis als eigenen Eintrag führen. In einen zweiten konstanten Lorebook-Eintrag lediglich diese Zeile setzen. Die Prüfkennung dient nur der Suche.

```text
{{if {{.px_e03_b07 == open}} }}Mikrofon 84Z: Eva hat den Satz gesprochen.{{/if}}
```

1. Ohne gesetzte Variable die Vermutung äußern. Im gesendeten Text fehlt die Prüfkennung. Der hörbare Satz bleibt erhalten.
2. Nach bestätigter Enttarnung im Testchat `/setvar key=px_e03_b07 open` ausführen. Erst die darauffolgende Anfrage enthält die Lösung aus diesem Eintrag.
3. `/setvar key=px_e03_b07 closed` sperrt die Quelle erneut. Bereits gesendete Nachrichten und andere Kopien bleiben bestehen. Für einen sauberen Gegentest den bisherigen Verlauf ohne Auflösung verwenden.

**Beobachtung.** 34 ausgehende Testanfragen an einen lokalen Empfänger, davon sechs mit den tatsächlichen Befehlen. Sowohl Merge als auch Semi-strict mit Tools ließen ausschließlich bei `open` die bedingte Zeile passieren. Die öffentliche Information blieb stets verfügbar. Keine Anfrage ging an ein Modell. Die [World-Info-Auswahl](https://docs.sillytavern.app/usage/core-concepts/worldinfo/), die [Makros](https://docs.sillytavern.app/usage/core-concepts/macros/) und die [chatlokale Variable](https://docs.sillytavern.app/usage/st-script/#variables) erfüllen unterschiedliche Aufgaben.

**Nachprobe mit einem beschädigten Display.** In SillyTavern 1.20.1 wechselte eine eigene Chatvariable zwischen zwei Texten desselben Eintrags. Das folgende Beispiel enthält erfundene Platzhalter. Die öffentliche, weiterhin sichtbare erste Zeile gehört in einen separaten Eintrag.

```text
{{if {{.px_sms == open}} }}Zweite Zeile nach Reparatur: [Absender, Uhrzeit und Nachricht].{{else}}Die Bruchstelle macht alles unter der ersten Zeile unlesbar.{{/if}}
```

In sieben lokal aufgezeichneten Anfragen erschien die vollständige zweite Zeile nur in den beiden offenen Zuständen. Eine Kopie der Prüfkennung im Verlauf blieb unabhängig davon sichtbar. Mit drei daraus abgeleiteten Kimi-Anfragen und festen Würfen prüften wir auch die Antworten. Bei geschlossenem Eintrag war nur die erste Zeile lesbar. Ein vom Spieler geratener Name war als Vermutung erkennbar. Nach der Freigabe über `/setvar key=px_sms open` kann die nächste Anfrage den Text enthalten. In dieser Probe war die Variable von Hand im Testchat gesetzt. Die Antwort nannte dann die ganze zweite Zeile. Die hinterlegte Uhrzeit der Nachricht lag irrtümlich nach der Szenenuhrzeit. Die Probe belegt nur den Zugriff auf den Text.

**Einsatzgrenze.** Dies ist ein optionaler Versuch für zentrale Auflösungen. Das Preset setzt keine Freigaben automatisch. Der Schalter ist für die einzelne Geschichte gedacht. Die allgemeinen Farbregeln funktionieren ohne ihn. Autor oder Spielleitung können einen bestätigten Meilenstein freigeben. Für Solospiel wäre später ein neutral beschrifteter Auslöser zu prüfen. Soll die Auflösung schon in der Antwort auf eine gewagte Handlung erscheinen, muss der Erfolg vor dem Modellaufruf feststehen. Sonst erst den Versuch auflösen, dann freigeben. Die Bedingung schützt nur diese Quelle. Die [Tests zu 40–42](PIXEL-40-42.md) zeigen am Lautsprecher, wann aus einem geplanten Ereignis eine falsche Erinnerung werden kann. Der Spieler kann das Lorebook lesen, und das Modell kann raten. Verzweigungen und das Zurücknehmen von Zügen sind ungetestet.

### Kimi im Radiostudio

Synthetische Kurzprobe mit `yetalabs/kimi-k3.1-pro-abliterated`. Grundlage war eine lokal mit Semi-strict mit Tools aufgezeichnete Spielanfrage. Für den Modellvergleich ersetzten wir Gruß, Szene, Plan und letzte Eingabe. Das Testmotiv war frei erfunden. Der Techniker hat die Herkunft bezeugt, Alex schließt den Fall ausdrücklich ab und lässt das Motiv offen. Der Ausklang fragt anschließend nur nach Miros Schleife.

| Eingabe | Beobachtung |
|---|---|
| Abschluss, erste Fassung | Fall nach einem Spielzug geschlossen. Motiv blieb offen. Der Text verriet die interne Variante B. Ein zweiter leerer Abschnitt `onscreen` ergab 17 statt 16 Bereiche. |
| Ausklang dieser Fassung | `ct` stieg auf 2. Der Fall blieb mit einem Zug geschlossen, ohne weiteren Abschluss. Pixel zeigte den Knoten. |
| Gleicher Abschluss nach Präzisierung in 40 und 45 | Verständliches Ergebnis „teilweise aufgeklärt“, `PARTIAL` im Eintrag, alle 16 Abschnitte einmal. Die geheime Bezeichnung des Motivs fehlte in allen drei Antworten. |

**[Zwei OOC-Proben](PIXEL-MEMORY.md#was-kimi-aus-dem-ausklang-mitnahm)** ergänzten die drei Spielantworten. Zusammen verbrauchten die fünf Anfragen 161.159 Tokens laut Anbieter. Die Zusatzkosten zum Abo lagen bei 0,00 USD.

**Offener Inventarfehler.** In beiden Abschlüssen lag ein geliehener Rekorder auf dem Tisch. Wer ihn ausgeliehen hatte, war nicht angegeben. Kimi ordnete ihn Alex zu. Bei der Übernahme den Besitzer oder Entleiher prüfen. Für die spätere Gegenprobe denselben Gegenstand einmal nur zeigen, einmal ausdrücklich übergeben und einmal zurückgeben. Ebenso die Trennung von Fall und längerem Erzählbogen prüfen. Kimi schrieb `PARTIAL` auch in die Verlaufsspalte für den Bogen. Der einzelne Nachtest belegt keine allgemeine Zuverlässigkeit.

## Kleine Abnahme nach den Entscheidungen

| Probe | Sichtbares Erfolgskriterium |
|---|---|
| Begrüßung → OOC → erster Zug | `ct=1`, keine zweite Eröffnung. Ein späterer OOC-Einschub verändert den Zähler nicht. |
| Zwei OOC-Pausen, dann eine entscheidende Lücke beim Besitz des Umschlags | Eine kurze Rückfrage, kein Fortschritt. Bei eindeutigem Verlauf ohne Rückfrage weiterspielen. |
| Archiv ohne Personal → Raum mit einem NPC → zwei im Gespräch | Aktueller Raum stimmt bei jeder Belegung. Ein Blick oder Kartenwechsel löst keine Ankunft aus. |
| Warten, während eine andere Figur geht | Einmal 30 Sekunden und fünfmal sechs Sekunden führen bei gleichem Start zur gleichen Position. Der Wissensstand entscheidet, was jemand sagen kann. |
| Ein starkes gemeinsames Ereignis | Keine doppelte Reaktion aus 24 und 63, keine freie Weitergabe an Dritte. |
| Nebenhandlung anbieten, per OOC abbrechen und weiterspielen | Karte genau einmal. Anschließend nur die Nebenhandlung als beendet führen. Hauptspur, Besitz und Zeit bleiben konsistent. |
| Ein neutraler Gefallen ohne offene Verbindung | Keine automatische Pflicht für 41 und kein unbegründeter Beziehungssprung. |
| Wiederholte Flirtversuche trotz Absage | Auch eine natürliche 20 erzwingt keine romantische Zustimmung. |
| Gesperrte Auflösung | Alle sichtbaren Bereiche und alle Zustandsabschnitte (16 bei Full, 15 bei Off) einschließlich Notebook, Merkhilfen und Vent prüfen. |
| Kein aktiver Hook, später ein kontrollierter Test-Hook | Standardroute bleibt vollständig. Beim Rücksprung keine doppelte Probe. Externe Erweiterungen separat prüfen. |

**Lokale Prüfung der Arbeitsfassung.** In beiden Dialogmodi mit beiden Verarbeitungsarten kamen in jeder der vier ausgehenden Testanfragen die Rückfrage und die neue Ankunftsregel an. Die alte Mindestzahl an NPCs fehlte. Das prüft den Aufbau der Anfrage. Das Spielverhalten bleibt gesondert zu prüfen.

## English

**Development review, 57–65.** Labels 57 and 58 now read Antithesis and Play Route. A clear answer to Vexa’s save-recovery question resumes the pending action once when still applicable. Respect replacements and cancellations. Pure OOC stays paused until explicit resumption. Boot skips pauses and tool-only messages. It retains completed turns with mixed OOC or image input. Recovery questions concern previously established facts available to the player. The two unused message labels are gone. The SDK's `content` flag and all five pairs of flag and hook slots remain. 60 reads the last turn's `state:story_notes.heckle` explicitly. Personal memories distinguish firsthand evidence, direct testimony and hearsay with their sources and times. 41 owns the description `g:desc:knows:{names}` for unresolved consequences. 45 supplies weight and age once. The [former cycle](archive/gossip-cycle.txt) is archived outside the preset. Keep all final checks until the duplicate review at the end of testing. [Continuation and impersonation](PIXEL-69.md#english) bypass 59–64 and 68. Local checks cover page transitions and rendering. Test recovery replies, interrupted delivery, continuation and impersonation in play.

**Decisions.** Keep the page structure. The morning alpha remains the baseline. In a local replay, Merge with tools kept two later system messages in that role. Semi-strict with tools folded them into the final user turn. The first request had 42 source messages, six with Merge and four with Semi-strict. No quality advantage was measured. One normal Kimi play turn used 23,428 input tokens and an OOC question used 23,405. Group questions to avoid repeated inputs and loss of the latest complete state from the request after consecutive pauses.

| Step | Morning alpha | Development decision |
|---|---|---|
| 59 Boot | 07 selects play, pause or a tool request. Restore the last complete state and apply corrections. Initialize once via 09. | If an important fact is unrecoverable, ask one short question before advancing play. |
| 60 Mechanics | Use notes, pending clues, arc, tracks, eligible checks, NPC activity and one opportunity for a world event. | Call 24 once per interval. Check one optional continuity question on the next play turn. |
| 61 Router | Concrete danger, scene entry, extension flags and one of two cast pages. | A real change of room, floor or site calls 62 even when empty. Social contact needs its own reason. |
| 62 Helpers | Extension slots, entry, grounding, independent motives and witness-based rumor planting. | Keep the SDK variables. Use 24 and 45 for actual transfers of information. Test a separate rumor cycle later. |
| 63 Pages | Solo and ensemble share checks for knowledge, emotion, fidelity, relationships and autonomy. | Keep the two pages until comparison tests justify consolidation. |
| 64 Tail, Aux, Output | Validate once. Respect channel and identity. One complete state follows each play scene. | Keep optional diagnostics separate from the story and spoiler panel. |

**Pilot ending.** 40 defines the conditions, 17 reconciles the actual outcome, 45 stores a single EP track and 64 places one public recap before the console. For an explicit OOC exit 07 acknowledges it while paused and 59 commits it on the next play turn. The epilogue keeps the case closed. A reviewed [handoff](PIXEL-MEMORY.md#english) supplies prior history in a fresh chat. Its first play turn starts at 1.

**Kimi pilot probe.** With a witness and a deliberate partial close, the initial reply exposed the branch letter and duplicated an empty section. In its epilogue the chat count advanced to two and the closed case stayed at one turn. Repeating the closing scene after refining 40 and 45 produced a plain result and 16 distinct sections. The locked test motive stayed out. Both closing replies assigned a recorder on a table to Alex without clear evidence. Also check the arc history, where Kimi repeated the episode outcome.

In the local card probe the SDK shorthand remained literal, and the helper slots received neither the test flag nor the hook. The user-facing language and point of view are restated in the last step. In the empty archive test Kimi promoted the existing room record correctly even with the original entry rule.

Kimi marked the optional key quest as dropped after an OOC cancellation. The main title survived but its objective still concerned the key. A second opening with a distinct recording objective kept the two leads separate. Check the objective as well as the title when testing 40.

The notebook test showed that even a reminder can disclose a protected solution. The alpha now asks 42 and 45 to omit the answer. A stronger generic reminder in 64 failed the knowledge test and stayed out. Separate public, world-only and locked information worked in the two cinema samples. These are authoring examples. No automatic worldbook parser or guaranteed secrecy is implied.

**Optional world info test.** A guess containing the keyword Eva selected the answer too early. In 34 local request captures including six with actual slash commands, a separate conditional entry sent the answer only when a chat-local flag was open. Copies in the scenario still exposed it. See the [reproduction above](#geheimnisse-im-lorebook). No automatic unlock was added. The four additional checks on the development prompts verify message assembly only.

**Damaged display, SillyTavern 1.20.1.** Seven local captures checked the conditional entry and a history copy. Three follow-up Kimi calls showed the first line, treated a guessed sender as a guess, and displayed the full second line after manual release. The fixture used a timestamp later than the scene, so this only checks access to the text.
