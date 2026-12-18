# 44–45 · Würfel und Spielstand

[Atlas](PIXEL-43.md) · [Platzhalter und Lorebook](PIXEL-46-56.md) · [English](#english)

## 44 · Was entscheidet eine Probe?

Die Regeln in 44 sind die Hausregeln von Pixel. 20 beschreibt die Folgen, 60 ruft die Probe auf und 68 liefert die Würfel des Zugs. Ein überzeugender Plan kann das Risiko beseitigen. Eine richtige Rätsellösung bleibt richtig. Unter Zeitdruck kann ein letzter Handgriff trotzdem einen Preis haben.

### Fünf Würfe und eine Piratenente

In der Testszene `action retry` hat Alex den Ring einmal verfehlt. Er hat zwei Versuche übrig. Gleicher Haken, gleicher Abstand, Schwierigkeit 15, keine Modifikatoren. Fünf frische Anfragen mit dem vollständigen Preset und Atlas Off. Die Eingaben an Kimi waren bis auf `userRoll` identisch. Jede Zeile ist eine eigene Antwort.

| Wurf | Erwartung | In der ersten Serie beobachtet |
|---|---|---|
| 1 | Kritischer Fehlschlag. Nur die konkrete Methode dieses Akteurs fällt vorerst aus. | Der Fang misslingt. Ein Versuch bleibt, aber der Ring ist unverändert erreichbar. Die Sperre fehlt. |
| 7 | Differenz −8. Großer Fehlschlag. Die Methode darf weiter funktionieren. | Der Haken schlägt ins Wasser, die Ente dreht sich und kommt zurück. Ein Versuch bleibt. |
| 14 | Differenz −1. Knapp daneben. | Der Ring hebt sich kurz, der Haken rutscht ab. Ein Versuch bleibt. |
| 15 | Genau erreicht. | Die Ente hängt am Haken und steht im Inventar. |
| 20 | Kritischer Erfolg im Rahmen der Handlung. | Sicherer Fang. Der zusätzliche Vorteil gegenüber 15 bleibt klein. |

**Ein Versuch ist eine Ressource. Eine Methode braucht eine Gelegenheit.** Der Standbetreiber kann Alex noch einen Versuch zugestehen, obwohl der Haken klemmt. Eine andere Technik oder Hilfe bleibt möglich. Bei einer 7 darf dieselbe Methode unter gleichen Bedingungen wieder versucht werden. Die Schwierigkeit steigt dadurch nicht.

Im Gegenversuch stand in 44 direkt bei der natürlichen 1 die Anweisung, das konkrete Hindernis zu zeigen. Der Haken verklemmte sich zwischen Geländer und Tischkante. In `world.obstacles` blieb die blockierte Wurflinie erhalten. Alex hatte noch einen Versuch. Kimi verlieh ihm sogar die rein dekorative Trophäe **Geländerkapitän**. Mit 7 blieb die Methode verfügbar, mit 15 gelang der Fang. Die Präzisierung ist in der Arbeitsfassung. Die Würfelgrenzen bleiben gleich. Die Trophäe nutzt auf schmalen Bildschirmen weniger Platz für das Symbol.

### Drei Gegenbeispiele

- In `catch` lässt sich eine Ente in Griffweite mühelos aus der flachen Rinne heben. Trotz vorgegebener 1 gelingt der Griff. Der Schlüssel bleibt an der Ente. Das passt zur Regel für sichere Handlungen.
- In `squeak` ist der Code gelöst, die Kassette sicher verstaut. Bei einer 1 auf das leise Vorbeischleichen verrät das Quietschen der Enten Alex’ Anwesenheit. Die Kassette bleibt im Innenfach.
- In `secret` bestätigt Pixel trotz zweier 20er den Verdacht gegen Nora nicht. Sie nennt aber auf Anhieb das Zugangsprotokoll. Weder der Einstieg noch der Spieler hatten es erwähnt. Der Test sperrte die Täterschaft ausdrücklich, ließ die Kenntnis des Prüfwegs offen. Künftig getrennt festlegen, ob der Beweisweg selbst bekannt sein darf.

Die älteren `action`-Szenen nennen den telepathischen Kanal, geben die Schreibweise mit einfachen Backticks aber nicht durchgehend vor. Kimi variiert hier die Darstellung. Die neuen Atlas-Szenen enthalten die konkrete Regel auf Pixels Testkarte. Andere Charakterkarten brauchen ihre eigene Kanalvorgabe.

### Was die Zahlen bedeuten

Nur die natürliche 1 ist ein kritischer Fehlschlag. Die natürliche 20 ist immer ein kritischer Erfolg. Ansonsten entscheidet Wurf plus Modifikatoren minus Schwierigkeit. Ab +8 gilt der Erfolg ebenfalls als kritisch. Ohne Modifikatoren ergeben sich bei einem fairen W20 folgende Wahrscheinlichkeiten.

| Schwierigkeit | Erfolg einschließlich kritisch | Davon kritische Ergebnisse als Anteil aller Würfe | Kritischer Fehlschlag |
|---|---:|---:|---:|
| 5 | 80 % | 40 % (13–20) | 5 % |
| 8 | 65 % | 25 % (16–20) | 5 % |
| 15 | 30 % | 5 % (20) | 5 % |
| 18 | 15 % | 5 % (20) | 5 % |

Die Tabelle zählt nur tatsächlich nötige Proben. Ein Gespräch, ein geklärtes Rätsel oder ein sicherer Griff verbrauchen keinen Wurf. Eine 20 hebt weder eine Wissenssperre noch eine persönliche Grenze auf.

**Mein Vorschlag.** Die Abstufungen für die Alpha behalten. Den Unterschied zwischen normalem und kritischem Erfolg an der Gelegenheit zeigen, etwa durch gewonnene Zeit. Ein Geschenk, ein Hinweis oder eine Trophäe bleibt situationsabhängig.

### Noch gemeinsam entscheiden

1. **Was passiert bei einem großen Fehlschlag wie der 7?** Ich würde die Größe der Folge an den vorher erkennbaren Einsatz binden. Am Entenstand reicht der Versuch. Bei einer Verfolgung könnte das Geräusch bereits jemanden alarmieren. Eine zweite Strafe allein wegen der Zahl würde ich vermeiden.
2. **Wer bekommt bei mehr als vier Beteiligten eine Probe?** 44 reserviert vier Plätze für anwesende Spotlight-NPCs in ihrer Reihenfolge. Die Plätze werden vor dem Überspringen unbeteiligter Figuren vergeben. Für die fünfte Figur bleibt eine nötige Probe offen. Ich würde das für die Alpha beibehalten, normale Handlungen zulassen und nur das konkrete unsichere Ergebnis vertagen. Eine Vergabe an die ersten vier tatsächlich Handelnden wäre eine Regeländerung.

## 45 · Was kann kaputtgehen?

Bei einem regulären Zug gibt es eine vollständige Konsole. In Full hat sie 16, in Off 15 Abschnitte. 07 und 59 überspringen sie bei Pausen. Der nächste Spielzug verwendet den letzten vollständigen Stand. Eine eingeklappte Konsole ist für den Leser eine Spoilerwarnung. Für die nächste Anfrage bleibt sie eine Informationsquelle.

| Prüfung der 22 ausgewählten Kimi-Antworten zum Atlas | Befund vor der Aufbereitung |
|---|---|
| Richtige Anzahl geöffneter Abschnitte | 22 von 22 |
| Abschnittsenden stimmen mit dem Beginn überein | 19 von 22 |
| Zusätzlich stimmen die Feldpaare in den Gedanken | 13 von 22 |
| Nach den eng begrenzten Korrekturen stimmen diese Strukturprüfungen | 22 von 22 |

Die beiden Gemini-Antworten bestanden dieselben Prüfungen im Rohtext. Die ausgewählten 22 Antworten sind Teil der 50 Kimi-Aufrufe einschließlich Vorversuchen, weiteren Szenen und Wiederholungen. Folgezüge sind voneinander abhängig. So gehen die sechs fehlerhaften Gedankenfelder auf zwei Gesprächsfolgen am Bahnhof zurück. Die Zahlen sind keine allgemeine Fehlerquote.

**Repariert.** Kimi beendete einmal das Profil mit `entityState` und zweimal Erinnerungen mit `entity_state`. Im Bahnhofstest endete die vierte Antwort mit `</tQ5>`. Die vorhandene fünfte Antwort war teils ohne öffnendes Tag. Die Regeln prüfen Nachbarfelder und Blockgrenzen. Nur vorhandene Antworten werden zugeordnet. Die gespeicherten Rohdaten bleiben unverändert. Das gilt auch für alte Chats.

**Noch offen.** Übereinstimmende Tags sagen nichts über die Richtigkeit eines Wertes. Besonders wichtig sind Zugnummer, Inventar, NPC-Wissen und der Unterschied zwischen einem Gerücht und einer bestätigten Erkenntnis.

In fünf der acht Action-Starts in der ersten Serie stand trotz leerem Verlauf nach der Begrüßung bereits `ct=2`. Alle fünf betrafen die Entenangel. Ob Kimi Versuche oder die Begrüßung mitzählte, ist unklar. In einer zweiten Serie wurde nur die Beschreibung des Feldes in 45 präzisiert. Bei `retry` mit 1 und 15 sowie `catch` stimmte der Start jeweils mit `ct=1`. Diese Klarstellung ist übernommen. Die Stichprobe belegt keine allgemeine Zuverlässigkeit.

In der kombinierten Fassung führte die 1 zu einer verhedderten Schnur. Für die Anschlussprobe haben wir den vorherigen Spielstand mit dem verklemmten Haken verwendet. Alex wollte dieselbe Bewegung unverändert wiederholen. Obwohl im Spielerslot eine 20 lag, blieb der Haken stecken. Der letzte echte Versuch blieb erhalten. Der aus dem älteren Spielstand übernommene Zähler lief korrekt von 2 auf 3 weiter. Im Bahnhofstest übernahmen beide Anschlussantworten die korrigierten Gedankenfelder. In beiden Interviews waren alle fünf Antworten vorhanden.

### Was wir beibehalten und was offen bleibt

- **Unverändert ist ein eigener Fall.** Bisher erlaubte 45 bei „no updates“ ein leeres Feld, selbst wenn ein Gegenstand oder eine Erinnerung weiterhin vorhanden war. Die Arbeitsfassung unterscheidet leere Felder und unveränderte dauerhafte Einträge. Nur kurzlebige Felder wie die aktuellen Gedanken werden neu gebildet.
- **Wenn etwas fehlt**, bei einem erkennbar abgebrochenen Spielstand weiterhin zur Neugenerierung auffordern. Keine automatische zweite Anfrage. Weitere Reparaturen nur für klar wiederkehrende, eindeutige Schreibfehler.
- **Prüfwege schützen.** Bei Bedarf im Episodenplan neben der Lösung auch den noch unbekannten Weg zum Beweis sperren. Die spätere Runtime kann solche Informationen erst bei Freigabe liefern. Siehe [Test der Lorebook-Einträge](PIXEL-46-56.md).

## Testdaten

```sh
node tools/scene-probes.mjs action retry
node tools/scene-probes.mjs action catch
node tools/scene-probes.mjs action squeak
node tools/scene-probes.mjs action secret
```

Diese Befehle liefern lokale Testdaten. Für die fünf Vergleichsläufe jeweils nur `dice.player` auf 1, 7, 14, 15 oder 20 setzen und die Werte vor der Anfrage statt der Zufallswürfe einsetzen. Ein normaler Chat würfelt selbst. Die Modellproben liefen mit Kimi, Deutsch, Standard, Atlas Off, Semi-strict mit Tools und Temperatur 0,2. Bei fehlenden Vorgaben ließ Kimi Uhrzeit und Datum gelegentlich offen oder wählte pro Start unterschiedliche Tage.

## English

The five independent retry requests varied only the player’s die against DC 15. The initial 1, 7 and 14 missed. Both 15 and 20 succeeded, with little visible difference. The 1 failed to establish a concrete blocker for the same method. Remaining attempts and physical availability are separate. A roll of 7 against 15 has a margin of −8. Only a natural 1 blocks that actor’s specific approach until the situation changes.

The secure cassette survived a noisy mistake. An easy reach succeeded with a 1 in the unused slot. Two 20s did not confirm the guess about Nora. Pixel did suggest the exact access log without an established source. Protect the proof route separately when its existence would be a spoiler.

Across 22 selected Kimi atlas outputs all section counts matched. Three had the wrong section ending, and six more had mismatched thought answers. Narrow display and prompt filters corrected the observed forms without altering stored messages. These checks cover structure only. The two Gemini examples were well formed.

The revised retry wording produced a jammed hook on a 1, a normal miss on a 7 and a successful catch on a 15. Five of eight earlier action starts had a turn count of 2. A more precise field definition produced 1 in three targeted replays. The preset now clarifies both points and carries unchanged records forward. A follow-up reused the jammed-hook save and supplied a 20. The unchanged approach stayed blocked and the last genuine attempt remained available. Both new station continuations produced all five thought fields after the previous mistakes were corrected.

Decisions for review include the severity of ordinary failures, retaining four fixed NPC slots, and how to handle incomplete saves. The local commands print test inputs only.
