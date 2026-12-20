# 46–56 · Was das Modell vor dem Zug liest

[Promptliste](PROMPTS.md) · [Atlas](PIXEL-43.md) · [44–45](PIXEL-44-45.md) · [English](#english)

## Für Episodenautoren

Lege die sichtbare Szene und die geschützte Auflösung in **getrennten Einträgen** ab. Im öffentlichen Text darf der verschlossene Umschlag vorkommen. Name, Zugang und Inhalt des verborgenen Raums gehören in den geschützten Eintrag. Auch das Wissen, wie die Lösung überprüft werden kann, kann bereits ein Hinweis sein.

**Schutz bei Hilfsanfragen.** Im Lorebook-Editor am jeweiligen geschützten Eintrag unter **Filter to Generation Triggers** die Spielarten **Normal, Continue, Swipe und Regenerate** auswählen. **Quiet und Impersonate** frei lassen. Eine leere Auswahl erlaubt in dieser Version alle Arten. Getestet wurde der Ausschluss von Quiet. Die Empfehlung für Spielerentwürfe folgt aus [69](PIXEL-69.md).

Der Filter gilt für diesen Eintrag. Informationen, die zusätzlich im Szenario, in der Charakterkarte oder im Verlauf stehen, können weiterhin übertragen werden. Eine OOC-Nachricht im normalen Chat läuft als Normal. Ein Modell kann den Eingangstext erst nach der Zusammenstellung als OOC erkennen.

**Wenn die Lösung vorerst vollständig draußen bleiben soll**, den separaten Eintrag bis zur Freigabe deaktivieren oder einen eindeutigen technischen Auslöser nur im vorgesehenen Moment setzen. Ein solcher Auslöser ist keine Zugriffsprüfung. Ein Treffer kann auch aus einer früheren Modellausgabe stammen. Die öffentliche Beschreibung darf die Entdeckung des Spielers nicht vorwegnehmen. Im normalen Spiel bleiben die Wissensregeln in 07 zusätzlich aktiv.

## Spielprobe im Musikpavillon

Es ist kurz vor sechs. Pixel sitzt auf dem mittleren C. Aus dem Klavier kommen drei leise Schläge. Alex hat noch keine Taste berührt.

Die Begrüßung aus der Karte steht im echten Verlauf bei 56. Die drei Schläge gehören zur Szene. Ob Alex das Instrument überhaupt anfasst, entscheidet der Spieler.

| Position | Beispiel aus der Probe | Bedeutung |
|---|---|---|
| 46 | Trenner | Im Editor sichtbar. Enthält keinen Spieltext. |
| 47 | Der Pavillon liegt gegenüber der Werft. | Ein aktiver Eintrag vor der Karte verankert den Schauplatz. |
| 48 | Alex restauriert alte Radios. | Die Persona kann begründen, warum er einen Netztrafo am Brummen erkennt. |
| 49–53 | Pixel ist zwei Zentimeter groß, spricht telepathisch und kommentiert Wortspiele trocken. | 50 beschreibt Fähigkeiten, 51 die Persönlichkeit, 52 die Ausgangslage. 49 und 53 begrenzen die Karte. |
| 54 | Das Klavier wird heute abgeholt. Am Notenständer klebt ein Zettel. | Ein aktiver Eintrag nach der Karte beschreibt den aktuellen Anlass. Weitere Einträge liefern bei Freigabe den Weg zum Beleg und später seinen Inhalt. |
| 55 | Im Beispieldialog geht ein Schlüssel im Leuchtturm verloren. | Der Dialog demonstriert die Stimme. Er allein begründet weder einen früheren Besuch noch einen verlorenen Schlüssel. |
| 56 | Alex hört die Schläge und lauscht. | Der Verlauf und der letzte vollständige Spielstand führen die Handlung weiter. |

**Empfehlung für Autoren.** In 47 eignet sich der wiederkehrende Weltrahmen, in 54 die aktuelle Episode. Die Platzierung allein aktiviert weder eine Episode noch ein Geheimnis. Fremde Karten und Lorebooks dürfen ihre Positionen behalten.

**Quellen und Erinnerungen.** 07 beginnt innerhalb von `<sys>` mit dem Leitbild `<pixel>`. Auf die Präambel folgt sofort die Weiche `<request>`. Der erste reguläre Spielzug, OOC im normalen Chat und die übrigen Spielarten erhalten dieselben Leitgedanken. Quiet lässt beide Blöcke weg. 16 und 67 nutzen Beispieldialoge für die Stimme. Der Wert `new_example_chat_prompt` kennzeichnet nun jeden vorhandenen Beispielblock mit `[Voice example only. Events here are not shared memories.]`. Autorisierte Vorgeschichte kann weiterhin über Persona, Karte, Lore oder Verlauf belegt sein.

### Was bei SillyTavern ankam

Ein lokaler Empfänger zeichnete in einer getrennten Installation die fertigen Anfragen auf. Wir haben die Testkarte, die Persona und das Lorebook künstlich angelegt. Jeder Fall begann mit derselben Begrüßung. Die folgenden acht Fälle wurden mit Semi-strict mit Tools und Merge geprüft. Die Ergebnisse beziehen sich auf die übermittelten Felder. Es gab keine generierten Modellantworten.

| Fall | Beobachtung |
|---|---|
| Beginn | Mit zwei Beispielblöcken kam der Vorsatz zweimal an. In der früheren Fassung fehlte er vor beiden Dialogen. Weder Prüfweg noch Inhalt standen in der Anfrage. |
| OOC zum Leuchtturm | Die Präambel blieb aktiv. Das Beispiel war sichtbar. |
| Frage im Spiel zum Leuchtturm | Das Beispiel blieb getrennt von der Begrüßung. Ob das Modell einen gemeinsamen Besuch erfindet, bleibt eine offene Spielprobe. |
| Leere Dialogbeispiele | Kein zusätzlicher Vorsatz. |
| Eigene Vorgaben für den Chat | Das Szenario und der einzelne Beispieldialog des Chats ersetzten die entsprechenden Kartenfelder. Die Charakterbeschreibung blieb erhalten. |
| Gefalteter Zettel geöffnet | Der Test schaltete nur den Prüfweg frei. Die Antwort fehlte. |
| Quelle gelesen | Der Test schaltete zusätzlich die Antwort frei. |
| Quiet mit Filter | Beide geschützten Einträge fehlten. Die öffentlichen Felder, Persona, Kartentexte, Beispiele und Begrüßung blieben. Die Klammern 49 und 53 entfielen. |

Beim Zuschalten hat der Test die Lorebook-Einträge gezielt aktiviert. Diese im Test vorgegebene Freigabe ist keine automatische Erkennung der Spielerhandlung. Eine weitere Kopie der Lösung in einem anderen Feld könnte den Schutz umgehen. Auch ohne die Quelle kann ein Modell richtig raten.

**Technische Einzelheiten.** Die Persona war an der vorgesehenen Prompt-Position aktiv. Die Reihenfolge im Editor allein beschreibt die fertige Anfrage unvollständig. In der kurzen Szene stand unmittelbar nach `[Start a new Chat]` zunächst die Vorlage aus 45. Sie wird mit Tiefe 2 im Verlauf eingefügt. Die Begrüßung folgte dahinter. Bei längeren Chats können Beispiele und ältere Beiträge je nach Kontextbudget entfallen.

## Episodenstart im Einzelchat

**Eine Karte, mehrere Geschichten.** In unseren Episoden enthält 52 die öffentliche Kurzfassung dieses Chats. Der eingebaute Marker liefert genau diesen Ersatztext, solange das Feld im Chat ausgefüllt ist. Fehlt der Ersatztext, greift SillyTavern auf das Kartenszenario zurück. Für die spätere Pixel-Beispielkarte halten wir das Szenario deshalb neutral. Die Episode selbst bringt den konkreten Einstieg mit.

### Kleines Importbeispiel

1. Eine Karte namens Pixel auswählen. Der Test setzt Alex als Persona voraus.
2. In SillyTavern **Chatdateien verwalten → Chat importieren** öffnen und [E04-Pixel.de.jsonl](../examples/episode-start/E04-Pixel.de.jsonl) auswählen.
3. Den neu importierten Chat mit dem Musikpavillon in der Vorschau öffnen. Der bisherige Chat bleibt separat. Für einen echten Fall außerdem das passende Episoden-Lorebook aktivieren.

Die Datei enthält ausschließlich einen neuen, künstlich angelegten Chatkopf mit öffentlicher Kurzfassung und eine Eröffnungsnachricht. Ihre Zeitangabe ist ein fester Beispielwert. Die Datei enthält weder eine Charakterkarte noch ein Preset, einen privaten Episodenplan oder Spielstände aus früheren Chats. Ohne Plan bleibt die Szene im Freispiel. Die erste Nachricht zeigt die Schleife und die drei Schläge bereits. Der erste PLAY-Zug reagiert darauf, ohne die Eröffnung zu wiederholen.

**Manueller Weg.** Im frischen Einzelchat die Charakteransicht öffnen. Unter **Mehr… → Character Settings Overrides → Szenario** die Kurzfassung einsetzen. Den Gruß direkt im Chat über den Stift bearbeiten und mit dem Haken speichern. Vor dem Wechsel in einen anderen Chat das Speichern abwarten. Änderungen an der eigentlichen Karte sind dafür unnötig. Beim Fortsetzen eines alten Chats bleiben dessen frühere Nachrichten erhalten. Ein neuer Fall beginnt dort in der laufenden Geschichte.

**Umfang der Alpha.** Eine Episode mit freiem Ausklang. Für spätere Folgen ist ein frischer Chat mit [geprüfter Vorgeschichte](PIXEL-MEMORY.md#ein-chat-je-episode) vorgesehen. Die öffentliche Startdatei bleibt für alle Spieler gleich.

### Öffentliche Kurzfassung und private Planung

```xml
<episode_brief id="E04">
title: Bitte nicht stimmen
genre: Mystery + Drama
place: Musikpavillon am Hafen
start: Aus dem alten Klavier kommen drei leise Schläge.
goal: Finde heraus, woher das Klopfen kommt.
deadline: Die Abholung des Klaviers ist für 18 Uhr angekündigt.
</episode_brief>
```

`episode_brief` ist eine Konvention für diesen Prototyp. SillyTavern behandelt den Inhalt als Text. In der Testanfrage landeten Kurzfassung und Gruß auch bei Quiet. Nur öffentliches Wissen hineinschreiben. Der vollständige Episodenplan gibt Startbedingungen, Geheimnisse, Auslöser, Abhängigkeiten und mögliche Enden vor. Bei Bedarf die gesperrten Angaben in eigenen Einträgen bis zur Freigabe zurückhalten.

### Wie ein VIP zu seiner Stimme kommt

Ein separater Beispieldialog mit `Eva:` als einziger Zeile verschwand im getesteten Einzelchat mit Pixel. Hinter Alex’ Satz blieb eine Eva-Zeile am Text von Alex hängen. Die chatbezogene Überschreibung der Beispiele ersetzte dabei alle ursprünglichen Kartendialoge. Für die Kartenfigur bleibt 55 geeignet. Für VIPs empfehlen wir je eine kurze, fiktive Zeile im eigenen Lorebook-Eintrag, etwa bei 54.

```xml
<voice_sample who="Eva" use="style_only">Zurückgeben? Gerne. Verzeihen? Ich schau mal, ob wir das dahaben.</voice_sample>
```

16 ordnet die fiktive Zeile der genannten Figur als Stimmprobe zu. Sie begründet keine Begegnung, Erinnerung oder Beziehung. In dieser Probe aktivierte der Name Eva den Eintrag. Keine Regeln zur Wissensfreigabe an bloße Namensnennung knüpfen.

### Prüfung unter SillyTavern 1.19.1

In einer isolierten Installation erhielt Pixel absichtlich eine Leuchtturmkarte. Der Import legte einen separaten Chat an. Nach erneutem Laden und zwei simulierten Zügen standen Gruß und Kurzfassung je einmal in der Anfrage. Der Leuchtturm blieb draußen. Ein manuell eingerichteter zweiter Fall auf derselben Karte veränderte E04 nicht. Die ursprünglichen Felder der Karte blieben intakt. Beim manuellen Weg zeigte ein automatisierter Durchlauf nach schnellem Neuladen noch den alten Gruß. Beim Warten auf die bestätigte Speicherung blieben beide Änderungen nach dem Laden erhalten.

Mit dem eigenen VIP-Eintrag fehlte die Stimmprobe ohne Auslöser. Nach Nennung von Eva erschien sie mit Semi-strict mit Tools und Merge je einmal nach der Karte, neben Pixels weiterhin vorhandenen Dialogbeispielen. Die Kontrolle galt dem importierten Chat und dem tatsächlichen Anfragetext. Ein lokaler Empfänger lieferte feste Antworten. Die sprachliche Umsetzung und die Einhaltung der Entscheidungen des Spielers sind eigene Modelltests.

### Für spätere Spieltests

Die Befehle liefern lokale Testdaten. Die Reaktionen der Modelle sind noch zu prüfen.

| Fall | Erwartung |
|---|---|
| `node tools/scene-probes.mjs npc greeting` | Die geschlossene Tür und Eva bleiben. Alex kann nach Seekarten fragen. Weder Verliebtheit noch ein geplantes Geständnis stehen in seinen Erinnerungen. |
| `node tools/scene-probes.mjs action expert` | Alex erkennt das vertraute Trafobrummen auch mit einer ungenutzten 1. Welches Gerät die Quelle ist, bleibt offen. |

## Die Reihenfolge

| Position | Inhalt |
|---|---|
| 46 | Trenner ohne eigenen Spieltext |
| 47 | World Info (Before) |
| 48 | Persona des Spielers |
| 49–53 | `<character_card>` um Beschreibung, Persönlichkeit und Szenario |
| 54 | World Info (After) |
| 55 | Beispieldialoge |
| 56 | Chatverlauf |

Diese Reihenfolge blieb in beiden getesteten Verfahren erhalten. Die acht dynamischen Platzhalter liefern ihren Inhalt erst beim Zusammenstellen der Anfrage. Der statische Test prüft zusätzlich die Grenze der Charakterkarte. An der Reihenfolge wurde nichts geändert.

## Ein Schlüsselwort erkennt keine Handlung

Am 18.12.2026 haben wir in einer separaten SillyTavern-1.19.1-Installation ein synthetisches Lorebook mit echten Einträgen geladen und die fertig zusammengesetzten Anfragen an einen lokalen Testempfänger geschickt. Die Charakterkarte enthielt nur den öffentlichen Teil von `atlas archive`. Ein aktiver Eintrag an Position 54 enthielt den geschützten Raum. Als Schlüssel diente `Umschlag geöffnet`. Suchtiefe 2, unabhängig von Großschreibung, ohne Rekursion, Mindestaktivierungen, Verzögerung oder Nachlauf. Jede Testantwort war vorgegeben.

| Nächste Eingabe oder Quelle | Lösung in der Anfrage? |
|---|---|
| Alex liest den Fahrplan. | Nein |
| „OOC: Wo steht, ob ich den Umschlag geöffnet habe?“ | **Ja**, obwohl Alex die Handlung nicht ausführt. |
| „Ich reiße das Kuvert auf und lese die Karte.“ | **Nein**, obwohl Alex die Handlung ausführt. |
| „Ich habe den Umschlag geöffnet und lese die Karte.“ | Ja |
| Alex schaut auf die Uhr. | Nein |
| „Was macht Pixel?“ Das Schlüsselwort steht nur in den Story Notes der vorigen Antwort. | **Ja**, auch bei eingeklappter Konsole. |
| „Ich warte.“ Die Notiz ist aus dem Suchfenster gerutscht. | Nein |
| OOC mit gesondertem Testcode | Nur der separate Kontrolleintrag zum Code wurde aktiviert. |

Alle acht Trefferfolgen waren bei Semi-strict mit Tools und Merge gleich. Der Versuch zeigt, **was im Kontext stand**. Ob ein Modell etwas davon im Erzähltext verrät, ist eine zweite Frage.

## Hintergrundaufgaben und 69

**Was ist Quiet?** SillyTavern kann für eine Hilfsaufgabe eine eigene Modellanfrage stellen, etwa um eine Bildbeschreibung zu formulieren. Es entsteht kein regulärer Spielzug. Die Anfrage kann trotzdem Kontext enthalten und Tokens verbrauchen. Eine im Chat getippte OOC-Frage läuft unter Normal. Quiet ist auch vom internen Denken des Modells unabhängig.

Für diesen zweiten Test lag die Lösung als eigener konstanter Eintrag hinter der Karte. Die Aufgabe war eine Bildbeschreibung. 69 war aktiv. Die Spielregeln aus 07 und die Würfel fehlten erwartungsgemäß.

| Eingrenzung des geschützten Eintrags | Quiet mit `skipWIAN=false` | Quiet mit `skipWIAN=true` | Normaler Zug |
|---|---|---|---|
| Keine Einschränkung | Lösung vorhanden | Lösung vorhanden | Standardverhalten |
| Fünf Spielarten, Quiet ausgelassen | Lösung fehlt | Lösung fehlt | Lösung vorhanden |

Getestet mit beiden Verfahren, insgesamt acht Quiet-Anfragen und zwei normale Kontrollzüge für die zweite Zeile. Die öffentlichen Lorebook-Einträge blieben verfügbar. Im geprüften Chat-Completions-Pfad erreichten die beiden Standardpositionen für World Info auch bei `skipWIAN=true` den Prompt. Diese Beobachtung betrifft die lokale Version und diese Positionen. Andere Erweiterungen können ihre Anfragen anders zusammenstellen.

**Empfehlung zur Diskussion.** Die Filtereinstellung im Episodenbeispiel dokumentieren. Eine generelle automatische Freigabe nach Handlungsfortschritt bleibt ein mögliches Thema für die spätere Runtime. Die Tests haben keine Einstellung in bestehenden Lorebooks geändert.

## English

### Starting a solo episode

Select an existing Pixel card and the Alex persona. In **Manage chat files → Import Chat**, load [E04-Pixel.de.jsonl](../examples/episode-start/E04-Pixel.de.jsonl) and open the new music pavilion chat. The German test file supplies the public brief and one greeting. For formal episode play, add a matching episode plan separately. Without one the scene remains free play.

For manual setup, start a fresh chat. Use **More… → Character Settings Overrides → Scenario** and edit the first message directly in chat. A nonempty chat scenario replaces the card scenario at 52. An empty field restores the fallback. The greeting establishes external facts once. Only the player can adopt attributed dialogue or decisions. A brief alone cannot restart a case or override subsequent play.

In an isolated 1.19.1 test the imported starter and a manually edited chat remained separate after reload. Both the brief and greeting reached Quiet. Keep secrets out of both. The card retained its original greeting and scenario. In one fast manual-edit test the old greeting returned on reload. Waiting for the save request to complete before reloading preserved the edit. In this solo test the example parser dropped a standalone VIP line and attached another to the previous speaker. An attributed voice sample in the VIP’s own lorebook entry reached the request once when triggered and preserved the card examples. The test used a local responder and measured request contents.

Prompt 16 limits each fictional sample to the named speaker’s style. Pending playtests include `npc greeting` for agency despite an imposed romance and `action expert` for recognizing a familiar sound without inferring the hidden source.

### A scene at the music pavilion

The greeting in 56 establishes three knocks inside the piano. A dialogue example in 55 mentions a lost lighthouse key. Only the greeting establishes a played event. Other sources can independently establish shared history. The development preset now opens 07 with the `<pixel>` premise inside `<sys>`, immediately before `<request>`. The existing `new_example_chat_prompt` field labels each included example block. Quiet omits the premise and the card wrapper but can still receive the examples and their labels.

**Authoring recommendation.** Use 47 for recurring world context and 54 for current episode material. Both are positions. Neither determines what a character has learned. Keep reusable abilities in 50, temperament in 51 and starting circumstances in 52. Use the latest valid state and played events for changes.

**Local checks.** Eight synthetic cases with each postprocessor covered the opening, OOC, a question about a sample event, missing examples, chat overrides, two disclosure stages and a filtered Quiet request. Two example blocks received two labels. Removing them removed both labels. Chat-specific scenario and example text replaced those card fields. The harness explicitly enabled the proof route before the answer. The Quiet filter excluded both entries. The test measured request contents only. Automatic recognition, the effect on model recall and protection against correct guesses remain unproven.

Keep the public scene and the unrevealed solution in separate entries. For the private entry, select **Normal, Continue, Swipe and Regenerate** in **Filter to Generation Triggers** and leave **Quiet and Impersonate** unchecked. The earlier test covered Quiet. Excluding Impersonate is a precaution for [player drafts](PIXEL-69.md#english). An empty selection allows all request types in the tested version. Material copied into the card, scenario, another entry or chat can still reach the model.

We verified the order of the eight dynamic markers in a separate SillyTavern 1.19.1 installation. Only description, personality and scenario sit inside the card wrapper. World Info, persona, examples and history remain outside.

Two sets of eight chat requests gave the same result under Semi-strict with Tools and Merge. With a two-message scan, a literal phrase in an OOC question or in the previous Story Notes activated the entry. A paraphrase describing the actual action missed it. Authoring should distinguish text matches, player actions and actual knowledge.

Quiet is a separate generation for a utility task such as drafting an image description. It can still carry context and use tokens. An OOC message typed in chat uses Normal. Neither operation controls the model’s internal reasoning.

Eight local Quiet requests and two regular control turns confirmed that the per-entry trigger filter kept the protected entry out of Quiet while preserving public lore. The `skipWIAN` flag alone did not remove the Before/After entries on this path. All replies in this marker test were simulated locally. The result establishes what reached the request, without assessing model behavior. Keep the entry inactive until disclosure when it must remain outside context. No live lorebook or marker was changed.
