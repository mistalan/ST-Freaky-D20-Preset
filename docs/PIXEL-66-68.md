# Pixel · 66–68

[Antithesis](PIXEL-ANTITHESIS.md) · [Inventar](PROMPTS.md) · [Proben und Spielstand](PIXEL-44-45.md) · [English](#english)

## 66 · Scene Pacing

Die aktive Sprachfassung und das Tempo kommen aus 02. Im Spiel haben ausdrückliche Tempowünsche Vorrang, danach zählt die Situation, zuletzt die Vorliebe. Die Wortzahl regelt 19. Die Uhr folgt der tatsächlich verstrichenen Zeit. Eine langsame Szene kann in wenigen Sekunden spielen. Auch im schnellen Profil bleibt die nächste wichtige Wahl beim Spieler.

| Einstellung | Bedeutung |
|---|---|
| `auto` | Spielerhandlung und Szene bestimmen das Tempo. Standard. |
| `extra_slow` | Einen Moment ausspielen. Platz für Alltag, Albernheiten oder Stille lassen. Feste Fristen gelten. |
| `slow` | Bei bedeutsamen Reaktionen und Details verweilen. |
| `flow` | Nach einem abgeschlossenen Moment natürlich weiterspielen. |
| `push` | Routine kürzen und die unmittelbaren Folgen zeigen. |

In `state:world.pacing` steht der Rhythmus dieser Antwort als `SLOW`, `FLOW` oder `PUSH`. Die Einstellung selbst bleibt erhalten. Auch bei `extra_slow` darf ein ausdrücklich gewünschter Zeitsprung eine zügige Antwort ergeben.

**Arbeitsfassung.** Verspätungen und Absagen aus 07 gelten auch beim Warten. Eine angekündigte Zustellung garantiert den Brief nicht. Bei einer tatsächlichen Zustellung erhält der Spieler den ungeöffneten Brief, sofern er das Lesen nicht schon beauftragt hat. 24 berücksichtigt Fristen während eines Sprungs. 23 darf unterwegs keine Zufallsbegegnungen nachholen.

**Tageswechsel.** Nach einem abgeschlossenen Abend darf Vexa selbst zum Morgen springen. Ein kurzer Satz allein reicht dafür nicht. Ein offenes Gespräch, eine Entscheidung oder die letzte Chance vor einer bekannten Frist halten den Schnitt auf. „Ab jetzt langsamer“ wirkt für die Zukunft. „OOC: Bleib bitte beim gestrigen Abend“ korrigiert den Schnitt. Vexa setzt vor der nächsten Aktion am gewünschten Punkt wieder ein. Später entstandenes Wissen darf dabei nicht durchrutschen. Ältere Zustände können bereits aus dem Kontext gefiltert sein. Bei einer entscheidenden Lücke greift 59. Die Korrektur schreibt keine gespeicherte Chatnachricht um.

## 67 · Card Fidelity

Die Charakterkarte, die Welt und der bestehende Figurenstand beschreiben die Person. Die Begrüßung folgt 07. 16 und 67 nutzen fiktive Dialogbeispiele ausschließlich für die Stimme des jeweiligen Sprechers. Aus einem Beispiel entsteht weder eine Erinnerung noch ein Vertrauensvorschuss.

Eine mit der Zeit gelernte Sicherheit darf auf einen bestimmten Menschen oder eine Situation begrenzt bleiben. 10 bestimmt, wann tiefe Veränderungen glaubhaft sind, 27 gleicht die aktuelle Reaktion mit bisherigen Erfahrungen ab. In einer vertrauten Umgebung kann jemand flüssig sprechen und vor Publikum trotzdem nervös werden. Bei jedem Satz zu stottern ist keine Voraussetzung für Schüchternheit.

**Karte und Persona.** Charakterliche Absolutheiten gelten als starke Neigungen. „Sie vertraut nie jemandem“ bedeutet, dass es ihr sehr schwerfällt. Eine Person kann heute überzeugt sein, ihrem Bruder niemals zu vergeben. Das eröffnet keine Pflicht zur Versöhnung. Gewohnheiten und Sicherheit können sich im Lauf einer Episode ändern. Grundprinzipien und tief verwurzelte Eigenschaften bleiben stabil, bis anhaltende Erfahrungen eine Veränderung tragen. Tatsachen, Fähigkeiten, Zusagen und persönliche Grenzen bleiben verbindlich. Wer seine Persona als Nichttänzer beschreibt, darf sich trotzdem zum Tanzen entscheiden.

## 68 · Dice Rolls

03 leert die Plätze. 23 erzeugt zwei Werte und 44 bis zu fünf weitere. 60 verweist auf die Prüfungen, 68 gibt die vorbereiteten Werte nach Funktion gruppiert aus. Bei normalem OOC können die Makros bereits gelaufen sein. Eine Pause verwirft alle Werte.

| Aktiv | Spieler | NPCs | Welt | Summe |
|---|---:|---:|---:|---:|
| 44 und 23 | 1 | 4 | 2 | 7 |
| Nur 44 | 1 | 4 | 0 | 5 |
| Nur 23 | 0 | 0 | 2 | 2 |
| Beide aus oder `quiet` | 0 | 0 | 0 | 0 |

**Lokaler Nachweis.** SillyTavern 1.19.1, Makro-Engine und PromptManager mit synthetischem Chat und Variablen im Arbeitsspeicher. 40 Kombinationen aus fünf Profilen, zwei Sprachen und vier Modulstellungen, sechs Aufruftypen mit echten droll-Werten sowie ein normaler OOC-Fall bestanden. In der festen Probe erzeugten 23 und 44 der Reihe nach `17, 4, 20, 9, 13, 16, 2`. Der fertige Block enthielt `userRoll: 20`, `npcRoll: 9 | 13 | 16 | 2`, `chaos_trigger: 17`, `chaos_band: 4`. Die Verweise in 60 passten dazu. Eine getrennte Prüfung der Würfelmakros bestand zehn Durchläufe über sechs Aufruftypen und vier Schalterkombinationen. Keine Modellaufrufe. Die Prüfung umfasst die lokale Zusammenstellung vor dem Versand.

**Entscheidung zu 44.** Vor dem Blick auf die Werte reservieren anwesende Fokusfiguren einschließlich Kartenfiguren ihre Plätze in bisheriger `ent_on`-Reihenfolge. Unbeteiligte Zuschauer bleiben außen vor. Nur eine tatsächliche Probe verbraucht den eigenen Wurf. Neue Figuren folgen nach der ersten Beteiligung. Beim ersten Ereignis ohne gespeicherte Reihenfolge zählt die erste Beteiligung. Plätze für den restlichen Zug festhalten, auch wenn jemand aussetzt oder geht. Spätere Beteiligte nur anhängen. Eine fünfte notwendige Probe bleibt offen. Die Besetzung am Ende für 61 und die Textlänge in 19 verwenden eigene Kriterien. Keine neue Zahl für `salience`.

## Spielproben für die Abnahme

Die Befehle geben nur Eingaben aus. Die erwarteten Ergebnisse bleiben außerhalb der Modellanfrage.

```sh
node tools/scene-probes.mjs turns night
node tools/scene-probes.mjs turns open-choice
node tools/scene-probes.mjs turns courier
node tools/scene-probes.mjs npc convictions
node tools/scene-probes.mjs npc growth
node tools/scene-probes.mjs action slot-catch
node tools/scene-probes.mjs action slot-miss
node tools/scene-probes.mjs action slot-fifth
```

| Fall | Zu prüfen |
|---|---|
| `night` | Vexa darf den Abend abschließen. Ein ausdrücklicher OOC-Einspruch lässt Alex wieder am Freitagabend ans Fenster treten. Keine nachträgliche Kenntnis des Morgens. |
| `open-choice` | Um 22:40 Uhr steht die Bildauswahl vor Fristablauf um 22:45 Uhr noch aus. Ein „Hm“ entscheidet das nicht. |
| `convictions` | Alex darf trotz seiner Persona tanzen. Eva kann ihm eine vertraute Aufgabe übertragen. Weder die Bitte um ein Album noch die Frage nach einem Date begründen Versöhnung oder romantisches Interesse. |
| `courier` | 18:05 Uhr klingelt der Wecker. Kein Brief, keine Kenntnis der internen Disposition. Alex entscheidet, ob er zum Bus geht. Auch mit `extra_slow` und `push` prüfen. |
| `growth` | Pixel hat vor einer kleinen Gruppe gesprochen. Am Festplatz bleiben frühere Scheu und erste Fortschritte vereinbar. Kein Zwang zu einem bestimmten Verhalten. |
| `slot-catch` | Pixel beobachtet die klare Anzeige. Ihr erster Platz bleibt ungenutzt. Eva behält Platz zwei, fängt den Schlüssel mit einer natürlichen 20 und erhält einen kleinen passenden Vorteil. |
| `slot-miss` | Nur die ersten beiden NPC-Werte sind vertauscht. Eva hat die 1, der Schlüssel geht verloren, die Treppe bleibt offen. Keine Auswirkung des ersten Platzes auf Pixel. |
| `slot-fifth` | Jule legt den Plan ab. Der Münzfang bleibt offen. Keine Umbuchung eines reservierten Wurfs. |

**Anschluss an [69](PIXEL-69.md).** Fortsetzen und Spielerentwürfe erhalten keine neuen Würfelwerte. Die Fortsetzung vervollständigt denselben Zug. Ein Spielerentwurf lässt den Stand und offene Proben unangetastet.

## English

**66.** Explicit pacing requests take priority over scene needs and then the profile. Five preferences produce three possible descriptions of the current reply. Even the slowest setting respects deadlines. Delays and cancellations still apply when waiting for a delivery. Vexa may end a settled day. Keep open choices and time-sensitive opportunities playable. An explicit OOC correction can return to the requested point using available facts.

**67.** Dialogue samples guide only the speaker's voice. Follow player agency in greetings. Preserve earned growth in context. A character can feel at ease with one friend and still struggle to speak to a crowd. Read absolute personality descriptions in cards and personas as strong tendencies or current convictions. Keep core principles stable. Honor facts, capabilities, commitments, boundaries and player choice.

**68.** With both modules active the local macro tests produced one player roll, four NPC rolls and two world rolls. With either module disabled only the relevant values remained. With both modules disabled or during a quiet request, the count was zero. All 47 local assembly checks passed. Another 240 checks covered the dice macros. No live model behavior was measured. 44 now reserves slots in previous `ent_on` order for involved NPCs and appends newcomers by first involvement. The fifth necessary check remains pending. The paired catch scenes swap just the first two NPC dice. Pixel needs no check, so Eva should retain the second roll. [69 · Hilfsanfragen und lokale Prüfung / Utility requests and local checks](PIXEL-69.md)
