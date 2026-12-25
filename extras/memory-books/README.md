# Pixel · Memory Books

[Deutsch](#einrichten) · [English](#english) · [Pixel](../../docs/PIXEL-ALPHA.md) · [SillyTavern Memory Books](https://github.com/aikohanasaki/SillyTavern-MemoryBooks)

## Einrichten

**Optional.** Für eine längere Folge kann die Erweiterung nach einer Erinnerung eine eigene Liste mit Andenken aktualisieren. Die zweite Zeile über eine Reparatur soll neben der ursprünglichen Gabe stehen. So bleibt nachvollziehbar, wer welchen Knoten gebunden hat. Das Beispiel wurde mit **Memory Books 9.6.1** und **SillyTavern 1.20.1** geprüft. Die Erweiterung ist separat erhältlich.

1. Im **Regex**-Bereich von SillyTavern [Pixel-STMB-Filter.json](Pixel-STMB-Filter.json) als **globale** Regel importieren. **Ausgeschaltet lassen.** Sie gehört weder in die 156 Preset-Regeln noch in die Charakterkarte. Sie soll ausschließlich in den ausgewählten Anfragen von Memory Books arbeiten.
2. In Memory Books die Regex-Verarbeitung einschalten. **Nur für ausgehende Anfragen** die Regel *Pixel · Memory Books only · Skip Internal States* wählen. In diesem Erweiterungsstand kann eine ausdrücklich gewählte Regel dort auch deaktiviert laufen. Nach Änderungen an der Regex-Reihenfolge die Auswahl kontrollieren. Die Erweiterung merkt sich den Listenplatz.
3. In **Side Prompts** [Pixel-STMB-Keepsakes.de.json](Pixel-STMB-Keepsakes.de.json) importieren. Der Eintrag ist zunächst aus. Bei Bedarf *Pixel · Andenken* aktivieren. Verwende nur eine Sprachfassung. Der Auslöser ist **nach einer Erinnerung**. Nutze ein eigenes Chat-Lorebook und ein passendes Verbindungsprofil. Beschränke die automatische Auswahl auf die gewünschten Chats.
4. Eine erste Szenenerinnerung mit Vorschau prüfen. Lass das automatische Verbergen alter Nachrichten zunächst aus. Wer automatisch zusammenfassen lässt, kann mit einem Intervall von 20 sichtbaren Nachrichten und zwei Nachrichten Puffer beginnen. Die zusätzliche Liste benötigt einen weiteren Modellaufruf pro Auslösung. Auch andere Chats können von globalen Einstellungen betroffen sein.
5. Die Liste soll belegte, persönlich wichtige Gegenstände und spätere Änderungen bewahren. Es gibt keine feste Grenze von drei Objekten. Kontrolliere Schenkende, Beteiligte und später informierte Personen. Der Eintrag wird als konstante Weltinfo nach der Karte geladen und kann mit jeder Ergänzung mehr Kontext belegen.

**Was der Filter leistet.** Er entfernt den Block ab `<internal_states>` oder einem erkennbaren `<state:…>` aus dem ausgehenden Text von Memory Books. Grafikblöcke ohne Spielstand bleiben stehen. Bei fehlendem Schluss sucht er nach dem nächsten nummerierten Beitrag, einer kurzen Sprecherzeile oder der nächsten Abschnittsgrenze. Mehrdeutige Zeilen, ungewöhnlich lange Namen, alte bereits gespeicherte Fehler und Text ohne erkennbaren Anfang brauchen eine Kontrolle. Beim Wechsel der Erweiterungsversion erneut prüfen. Der Filter schützt keine Geheimnisse in der Erzählung selbst.

**Quiet.** Ein konstantes Andenken kann auch bei Hilfsanfragen ankommen. Bei Bedarf an jedem betreffenden Weltinfo-Eintrag die Generierungsarten auf Normal, Continue, Swipe und Regenerate begrenzen. Auch neu erzeugte Szeneneinträge kontrollieren. Das Filterfeld der Weltinfo und der Ausgangsfilter oben haben unterschiedliche Aufgaben.

## English

The optional tracker keeps the original gift and later changes as separate events. It uses [Memory Books](https://github.com/aikohanasaki/SillyTavern-MemoryBooks) side prompts. The extension is separate. Tested against version **9.6.1** with ST **1.20.1**.

1. Import [Pixel-STMB-Filter.json](Pixel-STMB-Filter.json) in SillyTavern’s **global Regex** panel and **leave it disabled**. The regular game needs its state. Keep this helper separate from the character and the 156 preset rules.
2. In Memory Books, enable regex processing. Select *Pixel · Memory Books only · Skip Internal States* for **outgoing requests only**. This version runs explicitly selected rules even when disabled in the main panel. Check again if you reorder the list. The extension stores the list position.
3. Import [Pixel-STMB-Keepsakes.en.json](Pixel-STMB-Keepsakes.en.json) under **Side Prompts**. Enable *Pixel · Keepsakes* for the intended chats only. It ships switched off with the **after memory** trigger configured. Use one language, a dedicated chat lorebook and a compatible connection profile.
4. Preview your first scene memory. Leave automatic message hiding off at first. If you enable automatic summaries, try 20 visible messages with two in reserve. The tracker makes an additional model request each time it runs. Check which settings apply globally.
5. Check who gave, repaired or learned about each item. There is no three-item limit. A constant entry after the card grows with the list. Generated memories can repeat mistakes, omit details or attribute an event to the wrong person.

The outgoing filter removes recognizable state blocks while keeping independent graphical props. For truncated blocks it looks for the next numbered message, short speaker label or section boundary. Ambiguous text, unusual names and missing opening tags may need review. This does not clean existing entries or hide story text. For Quiet requests, restrict all affected world entries to Normal, Continue, Swipe and Regenerate as appropriate. Recheck new entries too.

[Memory design](../../docs/PIXEL-MEMORY.md#english) · [Release tests](../../docs/PIXEL-ALPHA-TESTS.md#english)
