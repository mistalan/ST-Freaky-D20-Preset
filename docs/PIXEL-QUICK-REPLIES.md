# Ein Hinweis hinter zwei Handlungen

[English](#english) · [Episoden](PIXEL-40-42.md) · [Abschlussprüfung](PIXEL-ALPHA-TESTS.md)

Die zweite SMS ist für das Rätsel entscheidend. Auch die Art, wie sie sich überprüfen lässt, kann ein Spoiler sein. In dieser Probe liegt das Ersatzteil in einem frei zugänglichen Fach. Das Worldbook kennt beide Seiten der Szene. Die Modellanfrage enthält nur die jeweils sichtbare Seite.

## Was die Person am Bildschirm sieht

Zwei optionale Quick Replies im passenden Chat heißen **Ersatzteilfach öffnen** und **Display wechseln**. Ein zu früher Einbau verändert nichts. Nach dem Öffnen liegt das Teil bereit. Nach dem Einbau kann die Person im normalen Chat fragen, was auf dem Display steht. Sie kann stattdessen weiter mit anderen Figuren reden. Kein Befehl muss im Chat eingegeben werden.

## Was der Autor einmal einrichtet

Im Quick-Reply-Set das Übernehmen des aktuellen Eingabetexts ausschalten. Beide Aktionen sind lokale Skripte. Automatische Auslöser bleiben aus. Keine globalen Variablen verwenden. In einer eigenen Episode die Namen mit der Episoden-ID ergänzen, damit sie eindeutig bleiben.

**Ersatzteilfach öffnen**

```text
/setvar key=px_teil 1
```

**Display wechseln**

```text
/if left="{{getvar::px_teil}}" right=1 rule=eq {: /setvar key=px_sms open :}
```

Im Chat-Lorebook einen konstanten Eintrag hinter der Karte einsetzen. Im Beispiel ist als Generierungsart nur **Normal** angewählt. Die Makroauswertung muss aktiv sein.

```text
{{if {{.px_teil == 1}} }}Fund bestätigt: Ersatzdisplay Typ P03.{{/if}}
{{if {{.px_sms == open}} }}Das Display ist repariert. Eine zweite Nachricht von Nora, 18:25 Uhr, mit dem Text „ID W-91“ ist jetzt lesbar.{{else}}Der Bruch darunter verdeckt alles Weitere. Kein weiteres Zeichen ist sichtbar. Weder Absender, Zeit noch Inhalt eines etwaigen weiteren Eintrags sind bekannt.{{/if}}
```

Eine allgemeine Ortsbeschreibung bleibt separat. Die beiden Schalter bleiben beim erneuten Öffnen des Chats erhalten. Ein anderer Chat startet leer. Wiederholte Klicks liefern denselben Status. Bei der nächsten normalen Nachricht sieht das Modell das Ergebnis. Weder Klick fügt von selbst einen erzählten Zug hinzu. Bei einer irreversiblen Entscheidung vorab bedenken, wie Änderungen des Verlaufs, Swipes oder ein Neustart behandelt werden sollen. Die Probe belegt keine automatische Rücknahme.

**Wann das sinnvoll ist.** Der Verfasser legt das Fach an, wenn es wirklich zugänglich ist. Ist dafür erst eine Szene zu gewinnen, muss die erfolgreiche Handlung verlässlich bestätigt werden. Ein Klick zum Öffnen des frei zugänglichen Fachs genügt in diesem Beispiel. Bei frei erzählten Aktionen kann ein Modell einen Vorschlag machen, doch eine beliebige Behauptung im Text ist kein belastbarer Fortschrittsnachweis. Ein späteres Hilfsmodul könnte bestätigte Ereignisse übernehmen.

Für offene Ermittlungen genügt oft ein Meilenstein. Wenn sich der Spieler vom Hausmeister einen Schlüssel verdient, darf er das Archiv betreten. Die Aussage eines Zeugen bleibt eine eigenständige Frage. Persönliche Freundlichkeit braucht keine zusätzliche Aufgabe.

**Grenze.** Dies schützt nur die einzelne Modellanfrage auf diesem Weg. Das Worldbook auf dem Rechner ist lesbar. Eine bereits gezeigte SMS kann im Verlauf, in Erinnerungen oder in anderen Erweiterungen auftauchen. Die Sperre dieses Eintrags auf Quiet entfernt keine früheren Kopien. Für eine Rolle, die von der Nachricht noch nichts weiß, gelten zusätzlich die Wissensregeln.

## English

The two Quick Replies above mean **Open parts compartment** and **Replace display**. The first sets a chat-local fact. The second checks it before changing another flag. The constant chat world entry is evaluated for **Normal** requests only. It exposes either the broken screen or a readable second text. Keep other public information separate.

An author writes the two commands once. Players can click the actions without typing a command or sending a model request. Do not have the replies consume the current input or auto-execute. The next normal turn reads the new state. Reopening the same chat preserves it. A different chat starts empty. Repeating the action simply sets the same value again.

Here the compartment is freely accessible. A genuinely earned discovery needs a confirmed event. Arbitrary free text cannot establish that by itself. Use flags sparingly for a critical reveal, an unlocked hint or an already claimed reward. Plan for edits and retries. Do not assume the flags roll back with a swipe.

The raw lorebook is readable locally. An earlier reveal can still appear in history, summaries and other extensions. An excluded entry cannot remove those copies, and a visible message alone never means every character read it.
