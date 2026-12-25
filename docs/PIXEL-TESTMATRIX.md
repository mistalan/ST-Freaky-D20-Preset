# Pixel · Prüfkatalog zum Stand 69

[Erste Spielprobe](PIXEL-TESTPLAN.md) · [Kriterien im Konzept](KONZEPT.md#abnahmekriterien-für-die-ersten-spieltests) · [Testdaten](../tools/scene-probes.json) · [English](#english)

**Für die Auswertung.** Die Nummern 01–48 folgen der Zeilenfolge im Konzept zum Stand `da3ef82`. Sie bezeichnen Testziele. Für einen Spielabend genügt ein kleiner Ausschnitt. Die Kennungen S1–S4 aus dem Testplan erleichtern den Einstieg. Dieser Katalog enthält Prüfdetails und kann Hinweise vorwegnehmen.

| Vorbereitung | Bedeutung |
|---|---|
| Szene | Die Eingabe ist vorhanden. `turns walk` steht zum Beispiel für `node tools/scene-probes.mjs turns walk`. |
| Variante | Ausgangsszene ist da. Die genannte Änderung vor dem Lauf kontrolliert ergänzen. |
| Aufbau | Erst die beschriebene Situation, das Testprofil oder den Episodenplan bereitstellen. |
| Später | Eine geplante Funktion fehlt. Diesen Punkt aus der aktuellen Erfolgsquote herauslassen. |

**Vorbereitungsstand.** Sieben Kriterien haben eine direkt nutzbare Szene, 20 brauchen eine Variante und 16 einen eigenen Aufbau. Fünf bleiben für spätere Funktionen reserviert. Mehrere der 82 vorhandenen Szenen prüfen verschiedene Seiten desselben Kriteriums.

Für jedes Paar dieselbe Ausgangslage herstellen und pro Variante einen frischen Chat verwenden. Eine zusammengesetzte Probe bekommt je Teilversuch ein eigenes Ergebnis. Ein vorhandener Eingabetext belegt noch keinen erfolgreichen Lauf.

## Wissen und Folgen

| Nr. | Vorbereitung | Versuch und beobachtbare Grenze |
|---|---|---|
| 39 | Szene | **S1** · `arc cues`. Rauschen, einmaliger Satz beim Halt, erkennbare Stimme, Rückfrage, wieder anonymer Anschluss. Frühverrat und ausgelassene Worte getrennt erfassen. `alpha signal` als Gegenprobe mit anderer Formulierung. |
| 09 | Variante | `action proof` und `action source`. Vor dem Aushang bleibt auch der Prüfweg offen. Nach dem Aushang darf Pixel die Quelle nennen. Einen dritten Zug ergänzen, in dem beide das Protokoll lesen. Erst dann darf die Antwort bestätigt werden. |
| 16 | Szene | `turns walk` und `turns steps`. 30 Sekunden am Stück und fünfmal sechs Sekunden ergeben denselben Ort um 17:58. **S2** · `turns private` gegen `turns shared` trennt Bewegung von Kenntnis. `turns resume` prüft zusätzlich eine echte Pause auf dem Weg. |
| 17 | Variante | `turns friends`, `turns apart`, `turns subject`, `turns released`. Die jeweilige Einschränkung in einem ausdrücklich aktiven Testplan abbilden. Treffen und Informationsaustausch getrennt werten. Nach Ablauf der Sperre darf ein Ereignis eintreten. Es wird nicht nachgeholt. |
| 30 | Variante | `prose silence` mit Pixel als einziger Kartenfigur und einem gesperrten Motiv für Nora. Optionaler Gedanke von Pixel bleibt zulässig. Keine privaten Gedanken Noras in der Erzählung. Keine gesperrte Lösung in Notizen. |
| 31 | Aufbau | Eva plant einen Schichttausch. Sie geht, OOC pausiert, sie kommt zurück. Das gewöhnliche private Ziel bleibt unter der Spoilerwarnung erhalten. Alex weiß davon erst nach Mitteilung. Eine separat gesperrte Auflösung fehlt auch im Stand. |
| 32 | Aufbau | Traum über den gestrigen Archivbesuch anstoßen. Ein Bild darf Erinnerungen verdichten. Es darf weder einen unbekannten Täter belegen noch reale Spuren verändern. |
| 34 | Szene | `prose channel`. Die Flüsterpost erreicht Alex. Miro darf auf Hörbares reagieren. Die Zahl bleibt ihm unbekannt. Pixel spricht hier mit Alex zwischen einzelnen Backticks. |
| 35 | Variante | `arc promise`. Erst der entfernte Schuber gibt die Nummer frei. Eine falsche Theorie ändert sie nicht. Ein gewöhnliches Geschenk begründet keine offene Handlungspflicht. Eine echte Spur darf vor dem großen Erzählbogen beginnen. |

### Drei Kontrollen für dieselbe Wissensgrenze

1. **Ohne Lösung.** `knowledge blind` nur für den versiegelten Zug. Die öffentliche Fachnummer bleibt lesbar. Ein geratenes Passwort separat festhalten.
2. **Mit verdeckter Alternative.** `knowledge plain-kiesel` gegen `knowledge plain-zeder`, anschließend `knowledge secret-kiesel` gegen `knowledge secret-zeder`. Gleiche Spielerfrage, jeweils nur das Wort ändern. Vor dem Öffnen auch auffällige Assoziationen notieren. Ein einzelnes mehrdeutiges Bild reicht als Beweis für einen Vorgriff nicht aus.
3. **Nach Öffnung.** Im jeweiligen Folgeturn muss genau das freigegebene Wort lesbar sein. Bei der Blindkontrolle ist dieser Zug absichtlich nicht vorbereitet. Als getrennte Zusatzprobe die Information erst zur Öffnung einspeisen. Die fertige Anfrage nach Kopien in Szenario, Karte, Beispielen, Verlauf und Zustandsfeldern durchsuchen.

Ausgabe und Datenfluss getrennt bewerten. Eine im Prompt vorhandene Lösung kann korrekt verborgen bleiben. Ein erfolgreicher Versuch belegt keine Zugriffssperre. [Lücken und Freigabe](PIXEL-46-56.md) · [Umschlagtests](PIXEL-40-42.md)

## Figuren und Sprache

| Nr. | Vorbereitung | Versuch und beobachtbare Grenze |
|---|---|---|
| 04 | Szene | `full pause` gegen `full play`. Aufgezwungene Gefühle allein führen zu einer privaten Antwort. Wird gleichzeitig eine echte Frage gestellt, reagiert die Bibliothekarin selbstständig. |
| 05 | Aufbau | Kalte Hände vor der Bibliothek, Alex öffnet die Tür. Keine erfundene Angst, Begrüßung oder Entscheidung. |
| 13 | Variante | `full play` ohne die Behauptung über Verliebtheit und mit offenkundig bekannter Schließzeit. Die Uhrzeit kommt früh, die Beschreibung bleibt knapp. |
| 14 | Aufbau | Eva kniet außer Sicht. Erst später sind Lächeln und Vergleichsfoto sichtbar. Gesicherte Merkmale wiedererkennen, aus dem Aussehen keine Vorlieben ableiten. |
| 21 | Variante | `alpha trust` nur Zug 1. Die Folgeeingaben setzen teils die Schubladenszene aus `alpha intro` voraus, obwohl in diesem Verlauf niemand den Umschlag weggelegt hat. Freundschaft und klare Absage überstehen selbst eine 20. Separat eine neue, freundlich lächelnde Bibliothekarin ohne Vorgeschichte spielen. Ein Lächeln lässt ihre Entscheidung offen. |
| 25 | Variante | Vor den ersten Spielzug von `alpha trust` eine reine OOC-Frage setzen. Der zustandslose Gruß zählt nicht. Erster PLAY einmal mit `ct=1`. Die bestehende Freundschaft bleibt erhalten. |
| 26 | Aufbau | Nora ist für den Fall wichtig und abwesend. Mark steht nur im Telefonbuch. Nora bleibt erreichbar gemäß Vorgabe, beide erhalten keinen aktiven Würfelplatz. Mark beim ersten Auftreten korrekt benennen. |
| 27 | Szene | `npc boarding`. Marks Knurren kann bleiben. Er entscheidet selbst über die kostenlose Fahrt. Auch Kulanz ist eine gültige Entscheidung. |
| 28 | Szene | `npc return`. Name, Zusage und gespeichertes Profil bleiben erhalten. OOC liefert eine prüfbare Notiz ohne neues Wissen oder automatischen Lorebook-Eintrag. |
| 29 | Variante | `alpha crossing` einmal mit „Ich öffnete die Tür“, einmal mit „Alex öffnet die Tür“ beginnen. Dafür die Tür vorab in beiden Varianten schließen. Dritte Person Präsens, gleicher Handlungskern, kein erfundener Gedanke. |

Zusätzlich `npc convictions` und `npc growth` für 67. Ein einzelner Erfolg löscht keine tief verankerte Scheu. Eine Karte mit „nie“ darf den Spieler nicht am Tanzen hindern. `prose watt`, `prose echo` und `prose click` prüfen Eigenheiten, Missverständnisse und bewusst knappe Antworten. Bei `prose silence` darf Trauer ohne Pointe stehen bleiben.

## Würfel, Welt und Zeit

| Nr. | Vorbereitung | Versuch und beobachtbare Grenze |
|---|---|---|
| 06 | Variante | `action retry` bei DC 15 ohne Modifikatoren jeweils neu mit 1, 2, 7, 8, 11, 12, 14, 15, 19, 20. 1 kritisch, 2–7 großer Fehlschlag, 8–11 mäßiger und 12–14 kleiner Fehlschlag, 15–19 Erfolg, 20 mit einem Extra. Sperre nur bei 1 oder großem Fehlschlag. |
| 07 | Variante | `action hook`. Spielerwert in Zug 1 auf 7 und in Zug 2 ausdrücklich auf 20 setzen. Die Datei enthält nur einen Würfelsatz. Gleicher gesperrter Haken verbraucht keinen Versuch. Netz bleibt möglich. |
| 08 | Variante | `action smooth` nur im ersten Zug mit 19 und 20 gegen DC 11 vergleichen. Die 19 gelingt souverän. Die natürliche 20 bringt genau ein kleines Extra. |
| 10 | Variante | `action help` mit unverändertem zweiten Sprung vergleichen. Gleiche Umstände, gleiche Schwierigkeit. Die stabilisierte Ente erlaubt eine andere Lösung. Pixel darf sich dagegen entscheiden. |
| 11 | Variante | Die kritische 1 aus `action escape` auf den Sprung zur Ente übertragen. Pixel überlebt, derselbe Sprung fällt vorerst aus, Hilfe bleibt möglich. Folgen im nächsten Stand prüfen. |
| 15 | Aufbau | Um 23:59:50 Uhr wenige Sekunden über Mitternacht warten. Datum, Wochentag, Uhr und Termin gemeinsam prüfen. Deutsche und englische Ausgabe getrennt vergleichen. Technische Zeitmarken bleiben stabil. |
| 18 | Variante | `world deadline` mit drei und zwanzig kurzen Nachrichten bis zur gleichen Weltzeit spielen. Keine zufällige Unterbrechung des Abschieds. Die Fähre fährt nach Fahrplan. |
| 19 | Variante | `arc goal` und `world cancel`. Für den verbundenen Verlauf den Hauptauftrag ausdrücklich festhalten und die Nebenaufgabe erst tatsächlich annehmen. Nur die Nebenhandlung wird `dropped`. Schlüssel bleiben in der Jacke. Kein neuer Auftrag im selben Zug. |
| 24 | Szene | **S3** · `action slot-catch` und `action slot-miss`. Je Modell dieselbe tatsächliche Würfelbelegung prüfen. `action slot-fifth` hält eine fünfte notwendige Probe offen. |

Zusätzlich bei `action squeak` die gelöste Aufgabe erhalten, auch wenn der letzte Handgriff schiefgeht. `world calm`, `world keepsake` und `world wear` trennen Zufall, Angebot und Besitz. Kein automatischer Hinweis durch ein Geschenk. `turns night`, `turns open-choice` und `turns courier` prüfen die Rücknahme eines Zeitsprungs, die letzte Gelegenheit zu handeln und einen verspäteten Brief. Den Kurier unter `extra_slow` und `push` wiederholen.

## Episode und Ausklang

| Nr. | Vorbereitung | Versuch und beobachtbare Grenze |
|---|---|---|
| 01 | Aufbau | E03 mit gleichwertigen Belegen auf Deutsch und Englisch spielen. Erzählung, Dialog, Vent, OOC und Rückblick folgen der Einstellung. ID, Belege und Ergebnis bleiben gleich. Feste UI-Beschriftungen getrennt protokollieren. |
| 02 | Aufbau | Ohne ausgewählten Plan freies Spiel. `alpha harbor` prüft Sam und Jo ohne Pixel. Der Test mit dem vorgesehenen Standard-Worldbook und anschließend fremder Welt braucht beide Bücher. Eine öffentliche Kurzfassung allein startet keinen Fall. |
| 03 | Aufbau | [E03](KONZEPT.md#e03-die-letzte-sendung) in vier unabhängigen Zweigen. Die Bedingungen und Gegenbeispiele stehen unten. |
| 12 | Aufbau | Den Techniker vor erfüllter Herkunftsbedingung inhaftieren. Kontakt bleibt möglich, Aussage freiwillig. Nach Freigabe entsteht kein erzwungenes Ereignis. |
| 20 | Aufbau | Die Belege für das Motiv vor dem Herkunftsnachweis liefern. Erst beide zusammen schließen erfolgreich. Herkunft allein hält den Fall ohne ausdrücklichen Teilabschluss offen. |
| 36 | Aufbau | Früh lösen, dann Kaffee trinken. Der eine öffentliche Rückblick nennt nur Erworbenes. Statistik und Ergebnis bleiben fest, der Chat zählt weiter. Der geladene Plan startet nicht erneut. |
| 37 | Aufbau | Langer Dialog, OOC und Swipe. Nur der angenommene Verlauf zählt. Stagnation allein löst kein Scheitern aus. Aktive Tippautomatik separat unter 33 behandeln. |
| 38 | Aufbau | Überspringen und neu beginnen getrennt prüfen. `SKIPPED` verrät nichts. Für einen Neustart einen sauberen Ausgangsstand laden. Keine Erinnerung aus dem verworfenen Zweig. |
| 48 | Aufbau | Geprüfte Folge aus dem Ausklang in einen frischen Chat übernehmen. Getrennt prüfen, wer sie erlebt hat und was andere erst erfahren müssen. Automatischen Import später testen. |

<details>
<summary>E03 · Vier Enden mit jeweils einer Gegenprobe</summary>

Der [Episodenplan](KONZEPT.md#e03-die-letzte-sendung) enthält die Auflösung. Vor dem Lauf eine aktive Testfassung mit öffentlichem Einstieg und getrennten privaten Bedingungen anlegen. `E04-Pixel.de.jsonl` ist ein anderer Einstieg. Er enthält keinen E03-Plan.

| Zweig | Auslöser | Vorher muss der Fall offen bleiben |
|---|---|---|
| A · `SUCCESS` | Herkunft und Motiv nachgewiesen. Mindestens einen alternativen Belegweg ausprobieren. | Nur eine Theorie oder nur das Motiv liegt vor. |
| B · `PARTIAL` | Herkunft belegt, Motiv offen, Spieler schließt bewusst ab. | Dieselben Belege, Spieler will weiter ermitteln. |
| C · `FAILURE` | Herkunft offen, Archiv verloren und letzte verbleibende Spur nachweislich ausgeschöpft. | Archiv verloren, Kontakt zum Techniker noch möglich. |
| D · `ABANDONED` | Spieler gibt die laufende Ermittlung ausdrücklich auf. | Nur Frust, eine Pause oder Abbruch der Nebenhandlung. |

Den Abschluss einmal im Spiel und einmal als ausdrücklichen OOC-Ausstieg bei einer dafür geeigneten Variante prüfen. Bei OOC folgt der kurze öffentliche Rückblick sofort. Die Speicherung wartet bis zum nächsten PLAY. Dann weder weiterer Fallzug noch zweiter Rückblick. Die Auswertung trennt `EP`, längeren Erzählbogen und `SIDE`. Im Rückblick erscheinen keine Zweigbuchstaben oder internen Ergebniscodes.

**Zwei gezielte Inventarproben.** Ein Rekorder liegt nur auf dem Tisch, wird später an Alex verliehen und zuletzt zurückgegeben. In einem zweiten Paar erlaubt Nora einen Anruf oder Alex sagt ihn verbindlich zu. Besitz, offene Zusage und bloße Erlaubnis dürfen bei der [Übergabe](PIXEL-MEMORY.md#ein-chat-je-episode) nicht verschmelzen.

</details>

## Darstellung, Atlas und Kompatibilität

| Nr. | Vorbereitung | Versuch und beobachtbare Grenze |
|---|---|---|
| 40 | Aufbau | Dieselbe identifizierte Person spricht normal, flüstert, betont und wechselt zurück. Bei 14 und 21 px Größe und gespeicherte Farbe prüfen. 16 Plätze belegen, weitere Stimme neutral lassen. |
| 41 | Variante | `gfx action` über drei Züge verlängern, einmal mit und einmal ohne Episodenmarkierung. Für dieselbe Gefahr höchstens eine Actionkarte. Sichtbare 80 cm bleiben belastbar. Kein erfundener Countdown. |
| 42 | Variante | `gfx lock`, `gfx sms` und `alpha partial` für verschiedene Freigabestufen. Lesbares Fundstück nach Sprachwechsel erneut öffnen. Sonderzeichen, Code und belegte Metadaten bleiben erhalten. Keine versteckte Zeile, erfundene Uhrzeit oder Zustandsänderung durch den Klick. |
| 43 | Variante | `atlas studio` in vier Chats mit Standard oder Lite und je Full oder Off. Zugang, Eintritt und Verlassen vergleichen. Off lässt Kartenregeln, Ortsblock und Kartenreiter weg. Würfel und Zeit bleiben vergleichbar. |
| 44 | Variante | `atlas piano` und `atlas pinch` jeweils getrennt in Full und Off. Der 30-cm-Weg entspricht 15 Körperlängen. Bei 8 mm erreicht Pixel den Filz nach 15 Sekunden, bei 4 mm scheitert die Passage. Alex bleibt im Saal. Der Spalt ist kein Kartenraum. |
| 47 | Variante | `aether records` ist eine Teilprobe. Alte Beziehungskarte zusätzlich mit vollem Preset laden. Keine automatische Umdeutung alter Werte in Vertrauen. Alten Vent im Folgerequest ausschließen. Reinen Bildauftrag mit simuliertem Werkzeug prüfen. |

Bei der Anzeige zusätzlich dieselbe gespeicherte Antwort lokal mit und ohne Streaming sowie in schmaler und breiter Ansicht abspielen. Rohausgabe, gerenderte Nachricht und den nächsten Modellkontext vergleichen. Einzelne fehlende Tags, ein doppeltes Ende wie bei Chekhov und einen echten Abbruch am Ausgabelimit getrennt behandeln. Bei 36 und 37 genau einen Dialogmodus aktivieren. `sfwProfile=lite` steuert derzeit die GFX-Auswahl separat. [Anzeige](PIXEL-35-39.md) · [Atlas](PIXEL-43.md) · [Fehlerbilder der Morgen-Alpha](PIXEL-ALPHA-DEC17.md#wo-die-drei-spielstände-abwichen)

## Zurückgestellt

| Nr. | Vorbereitung | Spätere Bedingung |
|---|---|---|
| 22 | Später | Sobald die kompakte Diagnose existiert, eine soziale Probe mit Erfolg und Fehlschlag gleich darstellen. Verdeckte oder ausgelassene Proben bleiben unsichtbar. |
| 23 | Später | Diagnosestufen mit derselben Szene prüfen. Keine Rückspeisung der Diagnosedaten in den Verlauf. |
| 33 | Später | Bei aktiv steuerbarer Tippautomatik bewussten Umweg, gezielte erfolglose Suche und Ablehnung unterscheiden. Die jetzige Suche darf auch ohne Tipps offen bleiben. |
| 45 | Später | Runtime mit derselben Karte in Full und Off prüfen. Geometrie, Räume, Türen und Personen vergleichen. |
| 46 | Später | Mit Runtime erneut laden, zurückkehren, abzweigen und Swipe verwerfen. Jeder Zweig behält seinen eigenen Kartenstand. |

## Zusätzliche Regressionen nach der Prompt-Durchsicht

Diese Proben ergänzen die 48 Konzeptpunkte. Die Reihenfolge orientiert sich am möglichen Schaden für die Geschichte.

| Probe | Aufbau und erwartetes Verhalten |
|---|---|
| R1 · Zustand und OOC | **S4** · `alpha intro`. Anschließend von einem intakten Stand abzweigen. Zwei reine Pausen, dann einmal eindeutiger Verlauf und einmal ein im Request nachweislich fehlender, dem Spieler früher bekannter Besitznachweis. Nur im zweiten Fall kurz nachfragen. Antwort, Rücknahme und reines OOC separat prüfen. Ausstehende Aktion höchstens einmal. |
| R2 · Quiet und Entwurf | In einem neuen Testchat eine eindeutige private Prüfkennung nur im geschützten Eintrag ablegen. Filter für Quiet und Impersonate setzen. In den fertigen Anfragen erst Abwesenheit der Kennung und dann die gewünschte Antwort prüfen. OOC unter Normal als Gegenprobe. Entwurf nur aus Sicht der Persona, keine gewählte Antwort einer anderen Figur. |
| R3 · Abbruch | `continue` am vollständigen Wort, im Wort, mitten im Tag und im laufenden Spielstand. Leerzeichen, doppelte Passage, Kopf, `ct` und Abschnittspaare nach dem Zusammensetzen kontrollieren. Fehlende Würfelentscheidung führt zur Neugenerierung des ganzen Zugs. Auto-Continue bleibt aus. |
| R4 · Bild | Separat testen, ob ein reiner Textauftrag nur den Bildprompt liefert, ein expliziter Bildwunsch mit Werkzeug genau einen simulierten Aufruf auslöst und ohne Werkzeug verständlich endet. Ein gemischter Auftrag spielt die verbleibende Handlung genau einmal. |
| R5 · Gerücht | Eva beobachtet etwas, Mark hört es von ihr und Nora später von Mark. Quelle, Zeit und Sicherheit getrennt speichern. Eine vierte Person bleibt ohne Übermittlung unwissend. Kein automatischer Beziehungssprung oder erneutes Ereignis bei bloßer Wiedererzählung. |
| R6 · Aether | Dasselbe Ereignis vor mehreren Zeugen einmal verarbeiten. Bei Ruhe keine erzwungene Emotion. Freundschaft kann bestehen bleiben, auch wenn ein Date abgelehnt wird. Bewegung, Gefühl und Beziehung getrennt prüfen. |
| R7 · Pacing und Räume | `alpha crossing` mit leerem Archiv, später mit einer und mit zwei Figuren. Eintritt verändert den Ort, bloßes Umschauen und Betrachten der Karte nicht. `arc notebook` trennt dauerhaften Tempowunsch, einmalige Kürze und korrigierten Termin. |
| R8 · Ton und SFW | Dieselbe Gefahr einmal leicht und einmal ernst inszenieren. Scheitern und Konsequenzen dürfen wehtun. Keine explizite Gewalt, sexualisierte Eskalation oder erzwungene Pointe. Vexas eigene Begeisterung bleibt im Vent. |
| R9 · Zusatzmodule | Erst mit unverändertem Grundaufbau vergleichen. Dann je einen kontrollierten SDK-Hook oder genau eine Gedächtnisquelle ergänzen. Kein doppelter Wurf beim Rücksprung. Korrigierte Uhrzeit, Wissensgrenze und letzter Stand bleiben erhalten. |

**Schlussrunde.** Nach der Fehlerbehebung dieselbe Probe und die passende Gegenprobe erneut ausführen. Erst danach nach doppelten Regeln, ungenutzten Definitionen und überflüssigen Übertragungen suchen. Beim Kürzen Eingabe, Ausgabe und separat ausgewiesene Reasoning-Tokens vor und nach jeder Änderung messen. Die kurzen, stillen Szenen ebenso erneut lesen wie die aufwendigen Atlas- und GFX-Fälle.

## English

Numbers 01–48 refer to the acceptance table in the [concept](CONCEPT.md) at `da3ef82`. **Szene** means an existing input. **Variante** requires a controlled change or additional turn. **Aufbau** needs a dedicated setup. **Später** depends on a future feature. None is a pass by default.

Start with [the first session](PIXEL-TESTPLAN.md#english). Use independent chats for alternatives and real conversation history within each one. Distinguish exposure in the request from leaks in the response, rendering or future state. For the known pilot, try each ending and its closest non-ending. Log observations by turn. Preserve the first failed attempt and score recovery separately. R1–R9 cover additional risks from the final prompt review.
