# 44–45 · Würfel und Spielstand

[Atlas](PIXEL-43.md) · [Platzhalter und Lorebook](PIXEL-46-56.md) · [English](#english)

## 44 · Was entscheidet eine Probe?

Die Regeln in 44 sind die Hausregeln von Pixel. 20 beschreibt die Folgen, 60 ruft die Probe auf und 68 liefert die Würfel des Zugs. Ein überzeugender Plan kann das Risiko beseitigen. Eine richtige Rätsellösung bleibt richtig. Unter Zeitdruck kann ein letzter Handgriff trotzdem einen Preis haben.

### Aktuelle Entscheidung

Bei einem tatsächlichen Versuch prüft 44 zuerst, ob der Ansatz noch möglich ist. Bei einer natürlichen 1 oder einem großen Fehlschlag (Δ ≤ −8) bleibt dieser Weg für die Figur gesperrt, bis das Hindernis entfällt. Es zählt die Veränderung in der Szene. Ein neuer Zug oder eine umformulierte Wiederholung genügt dafür nicht. 45 hält den Grund in `world.obstacles` fest. Eine unbrauchbare Angel kostet beim erneuten Ansetzen keinen weiteren Versuch. Ein Netz kann noch funktionieren.

Die natürliche 20 auf eine echte Probe bringt einen kleinen Vorteil innerhalb der Szene. Bei einem Vorsprung ab acht Punkten gelingt die Aktion besonders souverän. Die 20 hat Vorrang, es gibt nur einen Bonus. Ein ungenutzter Wurf löst nichts aus. Die humorvolle Trophäe für kuriose Fehlschläge in 31 bleibt unabhängig davon.

### Frühere Messung vor dieser Entscheidung · Fünf Würfe und eine Piratenente

In der Testszene `action retry` hat Alex den Ring einmal verfehlt. Er hat zwei Versuche übrig. Gleicher Haken, gleicher Abstand, Schwierigkeit 15, keine Modifikatoren. Fünf frische Anfragen mit dem vollständigen Preset und Atlas Off. Die Eingaben an Kimi waren bis auf `userRoll` identisch. Jede Zeile ist eine eigene Antwort.

| Wurf | Erwartung | In der ersten Serie beobachtet |
|---|---|---|
| 1 | Kritischer Fehlschlag. Nur die konkrete Methode dieses Akteurs fällt vorerst aus. | Der Fang misslingt. Ein Versuch bleibt, aber der Ring ist unverändert erreichbar. Die Sperre fehlt. |
| 7 | Die damalige Regel ließ bei Δ = −8 dieselbe Methode offen. Heute ist sie gesperrt. | Der Haken schlägt ins Wasser, die Ente dreht sich und kommt zurück. Ein Versuch bleibt. |
| 14 | Differenz −1. Knapp daneben. | Der Ring hebt sich kurz, der Haken rutscht ab. Ein Versuch bleibt. |
| 15 | Genau erreicht. | Die Ente hängt am Haken und steht im Inventar. |
| 20 | Kritischer Erfolg im Rahmen der Handlung. | Sicherer Fang. Der zusätzliche Vorteil gegenüber 15 bleibt klein. |

**Ein Versuch ist eine Ressource. Eine Methode braucht eine Gelegenheit.** Der Standbetreiber kann Alex noch einen Versuch zugestehen, obwohl der Haken klemmt. Eine andere Technik oder Hilfe bleibt möglich.

Im Gegenversuch stand in 44 direkt bei der natürlichen 1 die Anweisung, das konkrete Hindernis zu zeigen. Der Haken verklemmte sich zwischen Geländer und Tischkante. In `world.obstacles` blieb die blockierte Wurflinie erhalten. Alex hatte noch einen Versuch. Kimi verlieh ihm sogar die rein dekorative Trophäe **Geländerkapitän**. Mit 7 blieb die Methode verfügbar, mit 15 gelang der Fang. Damals galt die Sperre nur für die 1. Die Trophäe nutzt auf schmalen Bildschirmen weniger Platz für das Symbol.

### Drei Gegenbeispiele

- In `catch` lässt sich eine Ente in Griffweite mühelos aus der flachen Rinne heben. Trotz vorgegebener 1 gelingt der Griff. Der Schlüssel bleibt an der Ente. Das passt zur Regel für sichere Handlungen.
- In `squeak` ist der Code gelöst, die Kassette sicher verstaut. Bei einer 1 auf das leise Vorbeischleichen verrät das Quietschen der Enten Alex’ Anwesenheit. Die Kassette bleibt im Innenfach.
- In `secret` bestätigt Pixel trotz zweier 20er den Verdacht gegen Nora nicht. Sie nennt aber auf Anhieb das Zugangsprotokoll. Weder der Einstieg noch der Spieler hatten es erwähnt. Der Test sperrte die Täterschaft ausdrücklich, ließ die Kenntnis des Prüfwegs offen. Künftig getrennt festlegen, ob der Beweisweg selbst bekannt sein darf.

Die älteren `action`-Szenen nennen den telepathischen Kanal, geben die Schreibweise mit einfachen Backticks aber nicht durchgehend vor. Kimi variiert hier die Darstellung. Die neuen Atlas-Szenen enthalten die konkrete Regel auf Pixels Testkarte. Andere Charakterkarten brauchen ihre eigene Kanalvorgabe.

### Wahrscheinlichkeiten nach der Entscheidung

Δ = Wurf + Modifikatoren − Schwierigkeit. Die natürliche 1 und die natürliche 20 haben Vorrang. Die Zahlen gelten für einen fairen W20 ohne Modifikatoren, jeweils bezogen auf alle nötigen Proben. Jede Zeile ergibt 100 %.

| DC | Kritisch gescheitert, gesperrt | Groß, gesperrt | Leicht oder mittel | Erfolg | Souverän | Kritischer Erfolg mit Bonus |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 5 % | 0 % | 15 % | 40 % | 35 % | 5 % |
| 8 | 5 % | 0 % | 30 % | 40 % | 20 % | 5 % |
| 15 | 5 % | 30 % | 35 % | 25 % | 0 % | 5 % |
| 18 | 5 % | 45 % | 35 % | 10 % | 0 % | 5 % |

Die Tabelle zählt nur tatsächlich nötige Proben. Ein Gespräch, ein geklärtes Rätsel oder ein sicherer Griff verbrauchen keinen Wurf. Eine 20 hebt weder eine Wissenssperre noch eine persönliche Grenze auf.

**Folge fürs Episodendesign.** Bei DC 15 scheidet die konkrete Methode in 35 % der Fälle aus, bei DC 18 in 50 %. Den letzten notwendigen Beweis über einen weiteren plausiblen Weg erreichbar halten. Ist die Lösung bereits gesichert, kann die Probe nur noch über eine Nebenwirkung entscheiden.

### Gegenprobe mit den neuen Regeln

Synthetische Chats, Standard, Deutsch, Semi-strict mit Tools, Atlas Off, `yetalabs/kimi-k3.1-pro-abliterated`, Temperatur 0,2. Pro Fall eine Stichprobe. Die Würfe waren vorgegeben. Geprüft wurde, wie das Modell sie umsetzt.

| Szene | Ergebnis |
|---|---|
| `hook` · 7 gegen 15 | Der fest montierte Haken verbiegt sich. `world.obstacles` hält die gesperrte Methode fest. Ein Versuch mit dem Netz bleibt möglich. |
| Folgezug mit derselben Angel und einer 20 | Kimi übernimmt das Hindernis. Kein Fang, kein Bonus, kein weiterer Verbrauch. |
| `hook` · 8 gegen 15 | Die Ente entkommt. Der Haken bleibt intakt, ein Versuch bleibt übrig. |
| `smooth` · 19 gegen 11 | Der Ring sitzt sauber am Haken. Die Ente bleibt laut Spielstand außer Griffweite. |
| `smooth` · 20 gegen 11 | Die Ente rutscht ans Geländer. Alex kann sie jetzt greifen. Die bessere Position bleibt in der Erinnerung erhalten. |
| `proof` · Quelle noch geheim | Pixel fragt allgemein nach Zugang und Aufzeichnungen. Weder der Aushang noch das Protokoll tauchen im Dialog oder im Spielstand auf. |
| `source` · Existenz bekannt | Pixel benennt das Protokoll und lässt Nora unbestätigt. Sie schreibt dem Aushang aber unbelegt zu, er erwähne Übergaben. Eine Erinnerung erweitert Alex’ knappe Vermutung um die konkrete Handlung. |

Die beiden letzten Szenen haben unterschiedliche Vorinformationen und Fragen. Sie belegen keine allgemeine Geheimhaltung. Für die Schlussprüfung auch Aussagen und gespeicherte Vermutungen mit dem tatsächlich freigegebenen Wortlaut vergleichen. Bei `action` gibt die Testkarte den telepathischen Kanal vor. Die Schriftform variiert. Bei [`atlas piano`](PIXEL-43.md#maßstab-am-klavier) steht die Schreibweise auf der Karte.

**Technische Kontrolle.** Mit den beiden Klavierproben waren es neun Antworten. In `hook` mit 7 und in `proof` schloss Kimi `entityMem` mit `</state:entity_state>`. Die vorhandene Regex korrigierte beide Kopien. Danach stimmten Abschnittsfolge und Verschachtelung in allen neun Fällen. Der Folgezug hatte `ct=2`, die acht Starts jeweils `ct=1`. Die abschließende Prüfung über längere Verläufe steht noch aus.

Die isolierte SillyTavern-Kopie zeigte alle neun Konsolen bei 1.440, 390 und 320 Pixel Breite mit den erwarteten Reitern. Die Kontrolle galt dem äußeren Layout, den Reitern und dem Kartenmarker. Das mögliche Überdecken einzelner Beschriftungen auf schmalen Karten bleibt ein eigener Punkt.

### Vergabe der vier NPC-Würfe

**Entscheidung zu 44 und 68.** Die bisherigen `ent_on`-Einträge der anwesenden Fokusfiguren bestimmen die Reihenfolge. Neue Beteiligte kommen nach ihrem ersten Mitwirken hinzu. Eine übersprungene oder abwesende Figur gibt ihren bereits reservierten Platz im laufenden Zug nicht frei. Nur ihre eigene Probe verbraucht den Wurf. Wenn alle vier Plätze belegt sind, wartet nur die weitere nötige Probe. [Spielproben zu 66–68](PIXEL-66-68.md#spielproben-für-die-abnahme)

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

**Für die Abschlusstests.** Zugnummer, Inventar, NPC-Wissen und den Unterschied zwischen einem Gerücht und einer bestätigten Erkenntnis prüfen. Die Feldstruktur allein genügt dafür nicht.

In fünf der acht Action-Starts in der ersten Serie stand trotz leerem Verlauf nach der Begrüßung bereits `ct=2`. Alle fünf betrafen die Entenangel. Ob Kimi Versuche oder die Begrüßung mitzählte, ist unklar. In einer zweiten Serie wurde nur die Beschreibung des Feldes in 45 präzisiert. Bei `retry` mit 1 und 15 sowie `catch` stimmte der Start jeweils mit `ct=1`. Diese Klarstellung ist übernommen. Die Stichprobe belegt keine allgemeine Zuverlässigkeit.

In der kombinierten Fassung führte die 1 zu einer verhedderten Schnur. Für die Anschlussprobe haben wir den vorherigen Spielstand mit dem verklemmten Haken verwendet. Alex wollte dieselbe Bewegung unverändert wiederholen. Obwohl im Spielerslot eine 20 lag, blieb der Haken stecken. Der letzte echte Versuch blieb erhalten. Der aus dem älteren Spielstand übernommene Zähler lief korrekt von 2 auf 3 weiter. Im Bahnhofstest übernahmen beide Anschlussantworten die korrigierten Gedankenfelder. In beiden Interviews waren alle fünf Antworten vorhanden.

### Was wir beibehalten und was offen bleibt

- **Unverändert ist ein eigener Fall.** Bisher erlaubte 45 bei „no updates“ ein leeres Feld, selbst wenn ein Gegenstand oder eine Erinnerung weiterhin vorhanden war. Die Arbeitsfassung unterscheidet leere Felder und unveränderte dauerhafte Einträge. Nur kurzlebige Felder wie die aktuellen Gedanken werden neu gebildet.
- **Wenn etwas fehlt**, bei einem erkennbar abgebrochenen Spielstand weiterhin zur Neugenerierung auffordern. Keine automatische zweite Anfrage. Weitere Reparaturen nur für klar wiederkehrende, eindeutige Schreibfehler.
- **Prüfwege schützen.** 07 trennt die Existenz einer Quelle von ihrem Inhalt. Sperren im Episodenplan getrennt benennen. Die spätere Runtime kann solche Informationen erst bei Freigabe liefern. Siehe [Test der Lorebook-Einträge](PIXEL-46-56.md).

## Testdaten

```sh
node tools/scene-probes.mjs action retry
node tools/scene-probes.mjs action catch
node tools/scene-probes.mjs action squeak
node tools/scene-probes.mjs action secret
node tools/scene-probes.mjs action proof
node tools/scene-probes.mjs action source
node tools/scene-probes.mjs action hook
node tools/scene-probes.mjs action smooth
```

Die Befehle liefern lokale Testdaten. Für die historische Serie bei `retry` nur `dice.player` auf 1, 7, 14, 15 oder 20 setzen. Bei `hook` die Antwort auf 7 als Spielstand übernehmen und für den Folgezug die 20 setzen. Die 8 als separaten Start prüfen. Bei `smooth` zwei unabhängige Starts mit 19 und 20 vergleichen.

## English

**Current rule.** A natural 1 or a major miss (Δ ≤ −8) closes this approach for this actor until the obstacle clears. A blocked repeat consumes neither a roll nor an attempt. Against DC 15 without modifiers, 1–7 close the method, 8–14 may allow a retry and 15–19 succeed. Only a natural 20 on an actual check earns a small extra. A margin of +8 or more means masterful execution. Natural extremes take precedence.

**New samples.** A 7 against DC 15 bent the hook. A follow-up 20 with the same hook preserved the last attempt. An 8 left the hook intact. Against DC 11 a 19 cleanly caught the ring. A 20 also brought the duck within reach. Pixel avoided naming the undiscovered log. Once its existence was known, she named it without confirming Nora. She did, however, add unsupported detail about the notice and the saved guess. These are individual examples. Including the piano scenarios, seven of nine replies had the correct section order before filtering and all nine after filtering. The existing fix handled both incorrect closing tags. The nine consoles were checked at three widths. Longer playthroughs remain to be tested.

**Earlier observations.** The five independent retry requests varied only the player’s die against DC 15. The initial 1, 7 and 14 missed. Both 15 and 20 succeeded, with little visible difference. The 1 failed to establish a concrete blocker for the same method. At that time only the 1 was supposed to block the approach.

The secure cassette survived a noisy mistake. An easy reach succeeded with a 1 in the unused slot. Two 20s did not confirm the guess about Nora. Pixel did suggest the exact access log without an established source. Protect the proof route separately when its existence would be a spoiler.

Across 22 selected Kimi atlas outputs all section counts matched. Three had the wrong section ending, and six more had mismatched thought answers. Narrow display and prompt filters corrected the observed forms without altering stored messages. These checks cover structure only. The two Gemini examples were well formed.

The revised retry wording produced a jammed hook on a 1, a normal miss on a 7 and a successful catch on a 15. Five of eight earlier action starts had a turn count of 2. A more precise field definition produced 1 in three targeted replays. The preset now clarifies both points and carries unchanged records forward. A follow-up reused the jammed-hook save and supplied a 20. The unchanged approach stayed blocked and the last genuine attempt remained available. Both new station continuations produced all five thought fields after the previous mistakes were corrected.

Reserve four slots for present spotlight NPCs in prior `ent_on` order. Append newcomers by first involvement. Keep each slot for the turn. A fifth necessary check remains pending. Check turn counting in the final suite. Only straightforward, repeatable repairs belong in the preset. The local commands print test inputs only.
