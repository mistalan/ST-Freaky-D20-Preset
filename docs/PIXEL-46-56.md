# 46–56 · Was das Modell vor dem Zug liest

[Promptliste](PROMPTS.md) · [Atlas](PIXEL-43.md) · [44–45](PIXEL-44-45.md) · [English](#english)

## Für Episodenautoren

Lege die sichtbare Szene und die geschützte Auflösung in **getrennten Einträgen** ab. Im öffentlichen Text darf der verschlossene Umschlag vorkommen. Name, Zugang und Inhalt des verborgenen Raums gehören in den geschützten Eintrag. Auch das Wissen, wie die Lösung überprüft werden kann, kann bereits ein Hinweis sein.

**Ein praktischer Schutz für Hintergrundanfragen.** Im Lorebook-Editor am jeweiligen geschützten Eintrag unter **Filter to Generation Triggers** die Spielarten **Normal, Continue, Impersonate, Swipe und Regenerate** auswählen. **Quiet** frei lassen. Eine leere Auswahl erlaubt in dieser Version alle Arten. Wer den Eintrag bei „Imitieren“ ebenfalls ausschließen will, lässt auch Impersonate frei. Getestet wurde der Ausschluss von Quiet.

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

**Vorschlag für Autoren.** In 47 eignet sich der wiederkehrende Weltrahmen, in 54 die aktuelle Episode. Die Platzierung allein aktiviert weder eine Episode noch ein Geheimnis. Eine Figurenkarte darf in verschiedenen Abenteuern mitspielen. Was sich im Spiel ändern kann, sollte in 52 als Ausgangslage erkennbar bleiben. Die Standardeinstellung für fremde Karten und Lorebooks bleibt offen.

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

### A scene at the music pavilion

The greeting in 56 establishes three knocks inside the piano. A dialogue example in 55 mentions a lost lighthouse key. Only the greeting establishes a played event. Other sources can independently establish shared history. The development preset now opens 07 with the `<pixel>` premise inside `<sys>`, immediately before `<request>`. The existing `new_example_chat_prompt` field labels each included example block. Quiet omits the premise and the card wrapper but can still receive the examples and their labels.

**Authoring proposal.** Use 47 for recurring world context and 54 for current episode material. Both are positions. Neither determines what a character has learned. Keep reusable abilities in 50, temperament in 51 and starting circumstances in 52. Use the latest valid state and played events for changes.

**Local checks.** Eight synthetic cases with each postprocessor covered the opening, OOC, a question about a sample event, missing examples, chat overrides, two disclosure stages and a filtered Quiet request. Two example blocks received two labels. Removing them removed both labels. Chat-specific scenario and example text replaced those card fields. The harness explicitly enabled the proof route before the answer. The Quiet filter excluded both entries. The test measured request contents only. Automatic recognition, the effect on model recall and protection against correct guesses remain unproven.

Keep the public scene and the unrevealed solution in separate entries. For the private entry, select **Normal, Continue, Impersonate, Swipe and Regenerate** in **Filter to Generation Triggers** and leave **Quiet** unchecked. An empty selection allows all request types in the tested version. Material copied into the card, scenario, another entry or chat can still reach the model.

We verified the order of the eight dynamic markers in a separate SillyTavern 1.19.1 installation. Only description, personality and scenario sit inside the card wrapper. World Info, persona, examples and history remain outside.

Two sets of eight chat requests gave the same result under Semi-strict with Tools and Merge. With a two-message scan, a literal phrase in an OOC question or in the previous Story Notes activated the entry. A paraphrase describing the actual action missed it. Authoring should distinguish text matches, player actions and actual knowledge.

Quiet is a separate generation for a utility task such as drafting an image description. It can still carry context and use tokens. An OOC message typed in chat uses Normal. Neither operation controls the model’s internal reasoning.

Eight local Quiet requests and two regular control turns confirmed that the per-entry trigger filter kept the protected entry out of Quiet while preserving public lore. The `skipWIAN` flag alone did not remove the Before/After entries on this path. All replies in this marker test were simulated locally. The result establishes what reached the request, without assessing model behavior. Keep the entry inactive until disclosure when it must remain outside context. No live lorebook or marker was changed.
