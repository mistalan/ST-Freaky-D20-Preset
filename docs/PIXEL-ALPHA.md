# Pixel · Alpha 1

[Download](https://github.com/mistalan/ST-Freaky-D20-Preset/releases/download/pixel-alpha.1/Vexa-Pixel-Alpha.json) · [Optionale Dateien](https://github.com/mistalan/ST-Freaky-D20-Preset/releases/tag/pixel-alpha.1) · [Prüfbericht](PIXEL-ALPHA-TESTS.md) · [English](#english)

## Erster Chat

1. **Chat Completion** wählen. Über den Preset-Import `Vexa-Pixel-Alpha.json` laden. Wer die frühere Datei gleichen Namens angepasst hat, exportiert sie vorher als Sicherung. Zum Ausprobieren eignet sich ein eigenes Testprofil.
2. Die eingebetteten Regex für dieses Preset erlauben. Im Regex-Bereich den Schalter für Preset-Regeln prüfen. **156 Regeln, 155 aktiv.** Die deaktivierte Regel gehört zum Paket. Eine zweite globale Kopie würde die Texte doppelt bearbeiten.
3. Verbindung und Modell im eigenen Profil wählen. In einer Custom-Verbindung haben wir **Semi-strict (mit Tools)** und ausgeschaltetes Auto-Continue benutzt. Die Verbindungseinstellungen sind separat. Vorgaben im Preset sind 128.000 Kontexttokens und bis zu 12.288 Ausgabetokens. Passe die Grenzen an dein Modell an. Die Obergrenze umfasst auch den Spielstand.
4. Im Prompt **02 · ⚙️ User Settings** bei Bedarf den letzten Wert der jeweiligen Makrozeile bearbeiten und speichern. Deutsch ist voreingestellt. Wähle den Atlas vor dem Start und bleibe im selben Chat bei `full` oder `off`. Die [Liste aller Einstellungen](PROMPTS.md#user-settings) erklärt auch Tempo, Länge und die globalen Anzeigewerte.
5. Mit einer Persona und einer erwachsenen Charakterkarte einen neuen Einzelchat starten. Für den ersten Versuch kannst du [Pixel im Fotoautomaten](../examples/first-chat/Pixel-Photo-Booth.de.json) als **Charakter** importieren. Die Karte heißt im Chat „Pixel“. Du brauchst dafür weder ein Worldbook noch weitere Erweiterungen.

> „Ist die Rückseite leer?“ Ich drehe den Streifen um.

Das ist ein möglicher erster Zug. Entscheide selbst, ob du den Automaten untersuchst oder deiner Freundin erst einmal einen Regenschirm bastelst. Die Karte eröffnet ein freies Spiel. Sie enthält keine festgelegte Auflösung.

## Während des Spiels

- **Sprache und Figuren.** Die Erzählung steht in der dritten Person und im Präsens. Du kannst in der Ich-Form und in der Vergangenheit schreiben. Deine Figur behält ihre Entscheidungen und ihre Stimme. Ein befreundeter Charakter kann schweigen oder widersprechen.
- **Episode.** Verwende einen frischen Chat, das zugehörige Episodenbuch und den vorgesehenen Einstieg. Ohne ausgewählten Plan bleibt das Spiel offen. Der [E04-Beispielchat](../examples/episode-start/E04-Pixel.de.jsonl) zeigt das Startformat. Er enthält nur den Einstieg. Siehe [Episoden und Freigaben](PIXEL-40-42.md) und [Übergabe zwischen Chats](PIXEL-MEMORY.md).
- **OOC.** Mit `OOC: Bitte einen kleinen Tipp ohne Lösung.` bittest du um Hilfe. Bündle mehrere Fragen. Auch eine kurze OOC-Nachricht kann den gesamten bisherigen Kontext laden. Zwei oder mehr Pausen hintereinander können die Zustandsübergabe beeinträchtigen. Prüfe danach, ob der nächste Spielzug an die letzte Szene anschließt.
- **Konsole.** Der Spielstand ist unter der Szene eingeklappt. Wer ihn öffnet, kann Spoiler zu Figuren und Handlungsfäden sehen. Das Modell kann sich bei Zeit, Besitz, Wissen und Motiven irren. Geheimnisse, die es noch gar nicht kennen soll, gehören bis zur Freigabe aus der gesamten Anfrage.
- **Wenn etwas fehlt.** Bei sichtbaren Tags zuerst Chat-Completion-Preset, eingebettete Regex und mögliche globale Dubletten prüfen. Eine abgeschnittene Antwort oder einen defekten Spielstand möglichst gleich neu generieren. Eine vollständige frühere Nachricht bleibt im Verlauf. Fehlende Fakten lassen sich aus einem abgebrochenen Block allein nicht wiederherstellen.
- **Langzeitgedächtnis.** Die [optionale Memory-Books-Hilfe](../extras/memory-books/) bewahrt Andenken. Automatische Zusammenfassungen erzeugen zusätzliche Anfragen und können Irrtümer übernehmen. Für kurze Spiele genügt das Preset.

**Umfang.** Gedacht für Erwachsene, mit Freundschaft, Grusel, Trauer und Gefahr, ohne explizite Sexualität und drastische Gewalt. Das Verhalten hängt von Modell und Karte ab. Gruppen, ein automatischer Episodengenerator, ein ausgelagerter Atlas und ein eigenes Standard-Worldbook sind keine Bestandteile dieser Veröffentlichung. Einzelne feste Anzeigen sind englisch.

## English

1. **Import** [Vexa-Pixel-Alpha.json](https://github.com/mistalan/ST-Freaky-D20-Preset/releases/download/pixel-alpha.1/Vexa-Pixel-Alpha.json) as a **Chat Completion preset**. Back up any edited preset of the same name first. A separate profile is useful for testing.
2. **Allow the embedded preset regex.** Check the preset toggle. Expect 156 rules, 155 enabled. Leave the inactive one as supplied. A second global copy can double-process the output.
3. **Choose your model and connection.** Tests used a Custom connection with **Semi-strict (with tools)** and Auto-Continue off. These connection options are separate. Adjust the preset defaults of 128,000 context tokens and up to 12,288 output tokens to your model’s limits. The game state counts toward the output limit.
4. In **02 · ⚙️ User Settings**, replace the final value in `{{setvar::sfwLanguage::de}}` with `en` and save. Choose Atlas `full` or `off` before play and keep it for this chat. [Settings](PROMPTS.md#user-settings) also cover pace, length and the two global display values.
5. **Start a new one-to-one chat** with your persona and an adult character. You can import the [English photo booth card](../examples/first-chat/Pixel-Photo-Booth.en.json) as a **character**. It appears as “Pixel”. No world book or extra extension is required for this first scene.

> “Anything on the back?” I turn the strip over.

Investigate the booth, make your friend a tiny umbrella or try something else. This opener is free play with no fixed answer. Narration uses third person and present tense. You can write in first person or past tense. Your choices and dialogue stay yours.

- **Authored episodes.** Start a fresh chat with the matching episode book and opening. Without a selected plan the game stays open. The [E04 sample](../examples/episode-start/E04-Pixel.de.jsonl) demonstrates the opening format only. See [episodes](PIXEL-40-42.md#english) and [carryover](PIXEL-MEMORY.md#english).
- **Hints and costs.** Try `OOC: A small hint without the solution, please.` Group questions in one message. Even short OOC requests may load the full context. Consecutive pauses can disrupt state carryover. Check that the next turn follows the scene.
- **Spoilers.** The collapsed console can expose private agendas and unfinished threads. A model can confuse times, evidence, motives and who knows what. Keep sensitive reveals entirely outside the request until needed.
- **Recovery.** For visible tags, check the selected preset and the embedded regex toggle, then check for duplicate global rules. Regenerate a truncated or broken reply before continuing. Missing state cannot be recovered from a fragment alone.
- **Optional memory.** [Memory Books](../extras/memory-books/#english) can track keepsakes. Automatic summaries require extra requests and can preserve errors. Short games work without it.

For adults who enjoy suspense, friendship and emotional stakes, without explicit sexual content or graphic violence. Model and character behaviour can vary. Group chats remain experimental. The episode generator, external atlas and default setting book are outside this release.

[Release tests](PIXEL-ALPHA-TESTS.md#english) · [Earlier snapshot, 17 December](PIXEL-ALPHA-DEC17.md) · [Vexa by Ryah](https://github.com/Ryah/ST-Freaky-D20-Preset)
