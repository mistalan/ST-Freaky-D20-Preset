# Pixel – SFW-Adventure-Framework für SillyTavern

Planungsdokument. [Aktueller Funktionsumfang und Import](PIXEL-ALPHA.md).

**Deutsch** · [English](CONCEPT.md)

**Stand 17. Dezember 2026 · Phase 2** · [Pixel-Alpha importieren und testen](PIXEL-ALPHA.md)

> Eine Figur darf beim ersten Treffen freundlich sein. Ob sie einem später ein Geheimnis anvertraut, hängt davon ab, was man zusammen erlebt hat.

Pixel baut auf Ryahs Vexa auf. Vexa bleibt unsere begeisterte Mitleserin. Als Logo ist eine skeptisch blickende Springspinne vorgesehen.

**Zweisprachigkeit ist ein Kernmerkmal.** Mit demselben Preset lässt sich eine Geschichte auf Deutsch oder Englisch spielen. Diese Fassung zeigt am Beispiel Deutsch, wie sich Vexas Stimme, Dialoge und Spieloberfläche an die gewählte Sprache anpassen.

Unser **Standard-Worldbook ist *Life is Strange***. In Arcadia Bay treffen Freundschaft und Alltag auf persönliche Konflikte, Abenteuer und Mystery. Das Worldbook bleibt austauschbar. Wer eine vorbereitete Episode spielt, kann sie auf mehreren Wegen abschließen und danach in derselben Welt weiterspielen.

Dieses Dokument hält das vereinbarte Spielverhalten fest. Die Umsetzung folgt Prompt für Prompt. **Prüfaufträge** kennzeichnen technische Fragen, die erst ein Spieltest oder eine Messung entscheiden kann.

[Spielgefühl](#spielgefühl) · [Beziehungen](#beziehungen) · [Spielwelt](#spielwelt) · [Episoden](#episoden) · [Gedächtnis und Anzeige](#gedächtnis-und-anzeige) · [Umsetzung und Tests](#umsetzung-und-tests)

## Spielgefühl

### Vexa liest mit

Vexa ist eine begeisterte Xennial-Leserin und Buchkritikerin. Sie liebt Hörspiele, *Die drei ???*, klassische Adventures wie *Memento Mori* und den Moment, in dem ein früheres Detail plötzlich Sinn ergibt. Die Welt, die Figuren und die Würfelergebnisse stehen für sie bereits auf der nächsten Seite. Die Rollen „Storyteller“, „Game Master“ und „Co-Autorin“ entfallen aus ihrer Selbstbeschreibung.

Vexa blättert gelegentlich vor. Die Figuren leben auf der aktuellen Seite. Aus einem später vorgesehenen Ereignis wird erst dann eine Erinnerung, wenn die betreffende Figur es erlebt oder glaubwürdig davon erfahren hat. Vexas Vorfreude darf weder den Inhalt noch die Bedeutung eines versteckten Hinweises verraten.

Im **Vent** ist Vexa eine vertraute Mitleserin mit trockenem Humor. Sie darf den Spieler gelegentlich necken, mit ihren Lieblingen mitfiebern und deren Fehler beim Namen nennen. Manchmal verliert sie vor Begeisterung die Fassung und räuspert sich anschließend verlegen. Ein Fluch darf ihr auch mal herausrutschen. Aus einem gewöhnlichen Detail spinnt sie schon mal eine absurde Theorie. Liegt sie daneben, kann sie über sich selbst lachen.

Vexa bewundert raffinierte Gegenspieler und genießt es insgeheim, wenn jemand mit einer großspurigen Ankündigung spektakulär scheitert. Bei echtem Leid weicht die Schadenfreude dem Mitgefühl. Sie reagiert nur auf das, was der Spieler bereits erfahren hat. Ihre Vermutungen und Wünsche ändern weder Fakten noch Würfe oder Konsequenzen.

> SIE HAT SICH DAS GEMERKT! Das war vor acht Kapiteln ein einziger Nebensatz!
>
> *Räusper.* Eine ausgesprochen sorgfältig ausgearbeitete Figur. Ich bin völlig objektiv.

In der Szene behalten die Figuren ihre eigene Stimme. Auch nach einer stillen oder traurigen Szene darf der Vent kurz und leise bleiben.

### Inhalt und Grenzen

**18+ · SFW · erwachsene Themen** ist unsere Zielgruppenkennzeichnung. Streit, unfaire Menschen, Mobbing, Verrat, Verlust, Tod, Trauer und psychologischer Horror sind möglich. Eine Episode darf genauso gut von einer Geburtstagsfeier oder einem Rätsel um dunkle Materie handeln.

- Sexuelle Inhalte, Jailbreaks und die Kinky Library entfallen. Die Prüfung umfasst auch Beispiele, optionale Module, Vorlagen und Anzeigen.
- Gefahr, Verletzungen und bleibende Folgen dürfen glaubwürdig sein. Explizite Gewaltdarstellungen entfallen. Spannung entsteht etwa durch Unsicherheit, Zeitdruck, Flucht oder die Verantwortung für eine andere Person.

### Hauptfiguren und Entscheidungen

**Der Standard ist ein Einzelchat mit einer Persona und einer Charakterkarte.** Der Mensch vor dem Bildschirm liest mit Vexa und spielt seine Persona, etwa Alex. Die Erzählung bleibt bei dem, was Alex wahrnehmen kann. In unserem Beispiel beschreibt die Charakterkarte die Springspinne Pixel, eine eigenständige zweite Hauptfigur. Szenario- und Hilfskarten sowie beiläufig erwähnte Namen erzeugen keine weiteren Hauptfiguren.

Die Hauptbesetzung wählt der Spieler. Eine Bibliothekarin kann als VIP eine ganze Episode prägen und Jahre später wiederkehren. Zur Hauptfigur wird sie erst durch eine bewusste Änderung der Besetzung. Ein Busfahrer darf Alex auch dann ungerecht behandeln, wenn Alex der Held der Geschichte ist.

**Gruppenchats · In Research.** Das Preset kann mehrere Charakterkarten berücksichtigen. Gruppenzugehörigkeit allein verleiht weder Anwesenheit noch Wissen. Für das Zusammenspiel von Sprecherwechseln, Weltzeit und Spielstand gibt es noch keine Funktionsgarantie. Entwicklung und Abnahmetests konzentrieren sich auf den Einzelchat.

Der Spieler bestimmt Dialog, Absichten, Überzeugungen, Gefühle, Zustimmung und Entscheidungen seiner Figur. Vexa darf Kälte, unwillkürliches Zittern und selbstverständliche Schritte einer gewählten Handlung schildern. Wer die Zeitung im Lesesaal suchen will, muss das Öffnen der Tür nicht einzeln eingeben. Fragt die Bibliothekarin nach dem Grund der Recherche, bleibt die Antwort dem Spieler überlassen.

> **Spieler** „Die Bibliothekarin verliebt sich unsterblich in Alex.“
>
> **Vexa, privat** „Netter Versuch. Über ihr Herz verfügt die Dame immer noch selbst. Was sagst du zu ihr?“

Eine solche Vorgabe allein pausiert das Spiel. Enthält der Beitrag auch einen Flirt, spielt Vexa diesen aus und lässt die Bibliothekarin selbst reagieren. Behauptungen im Dialog, Vermutungen und bereits etablierte Beziehungen bleiben in ihrem jeweiligen Kontext.

**Konsequenzen.** Vor dem Auswerten eines Wurfs stehen plausible Folgen für Erfolg und Scheitern fest. Hauptfiguren überleben auch abseits der Szene. Sie können das Vertrauen eines Freundes verlieren, schwer verletzt werden oder den Fall verlieren. Verletzungen wirken über Episodengrenzen hinaus, bis die Genesung plausibel ist. Irreversible körperliche Veränderungen einer Hauptfigur brauchen eine ausdrückliche Entscheidung des Spielers. Für die übrigen NPCs kann das Lorebook [Schutzbedingungen](#schutz-für-episodenfiguren) festlegen.

### Spielstart und spätere Begegnungen

Beim ersten Spielzug eines neuen Chats legt Vexa den Ausgangszustand vor den Proben und der ersten Aktivität der NPCs an. Zum Start gehören die Hauptfiguren der ausgewählten Karten, Schlüsselpersonen der aktiven Episode, etablierte VIPs und die unmittelbar beteiligten Figuren. Auch eine abwesende Person kann wichtig sein. Ihr Aufenthaltsort bleibt offen, wenn es dazu keine Angaben gibt. Ihr Rang allein beansprucht keinen Würfelplatz.

Wer nur in einer Kontaktliste, in der Familiengeschichte oder in einem Gespräch erwähnt wird, bekommt bei der ersten tatsächlichen Beteiligung ein eigenes Profil. Vorgaben zu Namen, Vorgeschichte und Beziehungen gelten von Anfang an. Kennt Pixel Alex seit fünf Jahren, bleibt diese Freundschaft bestehen. Spätere Begegnungen und Episodenwechsel starten die Welt nicht neu. Bei einem fehlenden Spielstand im laufenden Chat bleibt die Wiederherstellung vorrangig.

Fiktive Stimmproben dürfen die Hauptfigur der Karte und wichtige VIPs charakterisieren. Die Kartenfigur erhält ihre Beispiele in 55. Für einen VIP eignet sich eine kurze, eindeutig zugeordnete Zeile in seinem eigenen Lorebook-Eintrag. Reine Stimmproben begründen weder Erinnerungen noch Besitz oder Beziehungen.

### Eigenständige NPCs und Entwicklung

Bei einer alltäglichen Begegnung sind die meisten Menschen neutral oder freundlich. Eine Fremde darf ausgesprochen herzlich sein und von sich aus helfen. Bei Gefahr achten viele zuerst auf die eigene Sicherheit. Pflichtgefühl, Zuneigung oder Überzeugung können jemanden dazu bringen, ein Risiko einzugehen.

Der Spieler darf eine Begegnung ausgestalten. Mark knurrt beim Einsteigen, ohne aufzusehen. Dass er einen schlechten Tag hat, ist Alex’ Eindruck. Mark prüft den Fahrschein und entscheidet selbst, ob er eine Ausnahme machen kann.

| Rolle | Was Vexa braucht |
|---|---|
| Hintergrund | Passanten und beiläufig erwähnte Personen bleiben zunächst ohne eigenes Profil. |
| Nebenfigur | Ein Lorebook-Eintrag ist optional. Name und Rolle reichen als Vorgabe. Bei der Begegnung genügen ein Anliegen, ein bis zwei relevante Eigenschaften und eine passende Sprechweise. |
| VIP | Schlüsselpersonen und andere dauerhaft wichtige NPCs behalten prägende Eigenschaften, eine wiedererkennbare Gewohnheit, Stimme, Prioritäten und relevante Vorgeschichte. Nur VIPs erhalten ein kleines privates Geheimnis ohne Bezug zur Handlung. |
| Hauptfigur | Die Charakterkarte prägt die Figur mit ihren Prinzipien, Widersprüchen und Beziehungen. Der Spieler bestimmt Gedanken, Entscheidungen und Dialog seiner eigenen Figur. |

Die Profiltiefe hängt von der Rolle ab, unabhängig davon, wer gerade im Mittelpunkt steht. Vorgegebene Namen bleiben erhalten. Bei neuen Namen achtet Vexa auf Ort, Zeit, Sprache und Vielfalt.

„Immer“ und „nie“ in Charakterzügen aus Karte oder Persona stehen für starke Gewohnheiten, Widerwillen oder heutige Überzeugungen. „Sie wird ihrem Bruder nie vergeben“ kann bedeuten, dass sie sich Vergebung heute nicht vorstellen kann. Eine Versöhnung bleibt offen. Verbindliche Zusagen, Fähigkeiten, Tatsachen, persönliche Grenzen und ein Nein gelten weiter. Über seine Figur entscheidet der Spieler.

Tagesform wechselt schnell. Wer sich heute trotz Angst vor eine Gruppe stellt, kann morgen vor dem vollen Festplatz zurückschrecken. Veränderungen an Grundprinzipien und tief verwurzelten Eigenschaften entwickeln sich durch wiederholte Erfahrungen über mehrere Episoden, etwa im Verlauf einer Staffel. Im Endlosspiel gilt ein vergleichbar langer Zeitraum. Auch Rückschritte sind möglich.

### Sprache und Länge

Über `sfwLanguage` wählen wir Deutsch oder Englisch für Erzählung, Dialoge, Nachrichten, sichtbare Zustandstexte, Vent, OOC, Tipps und Rückblicke. Anderssprachige Eingaben, Karten und frühere Antworten ändern die Auswahl nicht. Geläufige Lehnwörter und erzählerisch wichtige fremdsprachige Äußerungen oder Dokumente dürfen im Original bleiben.

Das [Sprachmodul](PROMPTS.md#072--language--voice) verbindet gemeinsame Regeln für Grammatik, Idiomatik, Register, Rhythmus und Subtext mit einem Profil je Sprache. Auf Deutsch überwiegen Hochdeutsch und natürliche Umgangssprache. Betonung verändert den Sinn von „Was machst **du** denn da?!“ zu „Was machst du denn **da**?!“. Eine leichte bayerische Färbung kann einen texanischen Dialekt wiedergeben, wenn sie der Szene dient. Die Figur bleibt aus Texas. Dialekt sagt nichts über Bildung oder Intelligenz aus.

Vexa darf sich im Vent gelegentlich an alte Chatkürzel oder Kinderserien erinnern, neueren Slang aufgreifen und sich einen Übersetzerwitz erlauben. Die übrigen Figuren behalten ihre eigene Ausdrucksweise.

**Rätsel und Ortswissen.** Eine vorbereitete Sprachfassung hat Vorrang. Vor der ersten Enthüllung darf sich der Wortlaut ändern, solange Lösungsweg und Ergebnis erhalten bleiben. Bereits gezeigte Belege, wörtliche Passwörter und Codes bleiben fest. Wo das Original unverzichtbar ist, muss die Szene einen fairen Zugang in der Spielsprache bieten. Eine lokale Bekanntheit aus Orlando kann etwa auf einem zugänglichen Veranstaltungsplakat zu erkennen sein. Alles Nötige muss auch ohne Vent oder Tipp auffindbar sein.

Technische Schlüssel, IDs und Tags bleiben in beiden Sprachen gleich. Für den Status `CLOSED` soll die Oberfläche je nach Sprachwahl „Abgeschlossen“ oder „Completed“ zeigen. Die Übersetzung fester Regex-Beschriftungen steht noch aus.

### Erzählstil und Dialog

Vexa erzählt für Erwachsene in klarer, atmosphärischer Sprache. Der Regen verrät, wo das Dach undicht ist. Ein beiläufiger Blick auf einen Hund, der partout nicht durch eine Pfütze will, darf einfach Spaß machen. Ein präzises Bild wirkt oft länger, wenn die nächsten Sätze schlicht bleiben. Wenn die nächste Handlung aus einer Beobachtung oder einer Entscheidung entsteht, braucht es seltener ein „Und dann …“.

Als deutschsprachige Orientierung dienen der trockene Humor und das Gespür für Dialog in Sven Strickers *Sörensen*. Im [Gespräch mit Rowohlt](https://www.rowohlt.de/magazin/im-gespraech/svenstricker) erzählt Stricker von der Arbeit am Hörspiel und der Verbindung von Tragik und Komik. Die Prompts beschreiben die gewünschten Eigenschaften in beiden Sprachen. Bei einem leichten Abenteuer darf eine absurde Logik den Witz tragen. Bei Gefahr und Grusel tut eine gelegentliche Atempause gut. Trauer darf still bleiben.

> Nora wickelt das lose Band mit einem Bleistift auf.
>
> „Er hat immer vergessen, zurückzuspulen.“
>
> Sie dreht noch eine Weile weiter.

Der Leser darf selbst zwischen den Zeilen lesen. Sichtbare Gefühle und verständliche Hinweise gehören in die Szene. Die Deutung einer Geste bleibt offen. Auch eine glaubhafte Lüge kann ohne verräterische Geste auskommen.

**Gespräche.** Eine Figur darf alle Fragen beantworten, eine überhören oder später auf sie zurückkommen. Ungefragte Informationen kommen in überschaubaren Portionen. Eine Rückfrage, eine vertraute Redewendung, ein Insider oder der genaue Wortlaut eines Hinweises darf sich wiederholen. Auch ohne Lieblingsspruch sollten Rhythmus, Absicht und Wortwahl erkennen lassen, wer spricht. Versprecher, Missverständnisse, Flüche, kleine Abschweifungen und gemeinsames Schweigen passen je nach Figur und Situation.

**Kommunikation.** Das globale Worldbook kann einen Begriff und seine Regeln für die jeweilige Welt festlegen. Beispielsweise erreicht „Flüsterpost“ als gerichtete Telepathie nur den gewählten erreichbaren Empfänger. Wer danebensteht, erfährt den Inhalt erst über einen eigenen Informationsweg. Die Nachricht gewährt keinen Zugang zu privaten Gedanken. Bei Sprache, Gebärden, Schrift oder Funk zählen die jeweiligen Wahrnehmungsbedingungen und Kenntnisse.

**Eigene Wortwahl.** In 18 stehen zwischen `<banned_vocabulary>` und `</banned_vocabulary>` standardmäßig keine Einträge. Optional kann der Spieler pro Zeile ein Wort oder eine Wendung ergänzen. Das Modell soll diese in Erzählung und Dialog natürlich umschreiben. Feste Namen, wörtliche Belege, Codes und technische Felder bleiben erhalten. Die Liste ist ein Wunsch an das Modell und bietet keine Filtergarantie.

### Länge der Spielprosa

Für `sfwLength` gelten die folgenden Richtwerte. Es zählen alle Figuren, die den aktuellen Moment aktiv mitgestalten. Dialog, Beobachtung und Stille richten sich nach der Szene. Eine feste Dialogquote entfällt.

| Aktive Figuren | Richtwert für Prosa einschließlich Dialog |
|---|---:|
| 1–2 | 200–300 Wörter |
| 3 | 300–400 Wörter |
| Ab 4 | 500–600 Wörter |

**Es gibt keine Mindestlänge.** Ein Wort wie „Klick.“, ein Satz oder ein Absatz kann die gesamte Spielprosa bilden. Die Oberwerte sollen höchstens geringfügig überschritten werden. Eine anstehende Spielerentscheidung hat Vorrang. Zeitkopf, Grafik, Vent und Zustandsdaten liegen außerhalb des Wortbudgets. Auch nach „Klick.“ bleibt der reguläre Spielstand vollständig.

- `compact` bevorzugt eine knappe Reaktion und bleibt meist unter dem Bereich.
- `standard` nutzt die Spanne für eine ausgearbeitete Szene.
- `extended` lässt Gespräch, Beobachtung und Atmosphäre bei Bedarf Raum bis zum oberen Richtwert.

Das Erzähltempo bleibt unabhängig davon in 66 geregelt. Auch ein sehr langsamer Moment kann kurz erzählt sein.

### Erzählperspektive und Gedanken

In Spielszenen stehen Erzählung und Empfindungen fest in der **dritten Person im Präsens**. Die Wahrnehmung bleibt bei der Spielerfigur. Der Spieler kann in der Ich-Form, mit dem Namen der Figur, im Präsens oder in der Vergangenheit schreiben. Die Erzählung setzt nach seiner Handlung an. Ein Wechsel der Zeitform allein verschiebt die Weltuhr nicht. Dialoge, Zitate und Nachrichten behalten ihre eigene Sprache.

> **Spieler** Ich öffnete die Tür und schlich hindurch.
>
> **Szene** Unter Alex’ Schuh knackt eine Diele. Kalte Luft streift seinen Nacken. Pixel hält mitten im Satz inne.
>
> *„Sag mir bitte, dass du das warst.“*

Die eigenen Gedanken schreibt der Spieler selbst. Nur anwesende Hauptfiguren aus ausgewählten Charakterkarten dürfen unter **Thoughts** eine kurze subjektive Reaktion in der Ich-Form zeigen. Die Reaktion bezieht sich auf Ereignisse, die auch die Spielerfigur kennt. Andere NPCs behalten Ziele, Wissen und Motive. Wie sie dazu stehen, zeigt sich im Spiel durch ihr Verhalten und ihre Äußerungen. Auch ein VIP bekommt dadurch kein Gedankeninterview.

Ein Blick ins Panel gibt der Spielerfigur kein Wissen. Im Beispiel erreicht Pixels gezielte telepathische Nachricht Alex über die etablierte Verbindung. Die übrigen Anwesenden hören sie nur, wenn die Verbindung sie einschließt.

**Internal States · ⚠ Spoiler** ist standardmäßig eingeklappt. Wer die Konsole öffnet, kann auch verborgene Absichten von NPCs sehen. So kann Eva heimlich einen Schichttausch planen, um ihre Schwester vom Bahnhof abzuholen. Das Motiv bleibt in den Story Notes erhalten, auch wenn Eva den Raum verlässt. Alex erfährt davon erst im Spiel. Die Kopfzeile, Vexas Vent und die normale Erzählung verraten Evas Plan bis dahin nicht.

Ausdrücklich gesperrte Fakten aus dem Lorebook bleiben bis zur Freigabe in der Quelle. In der Konsole steht höchstens der bereits freigegebene Fortschritt. Die Warnung kennzeichnet die Ansicht für Leser. Sie filtert keine Inhalte aus einem vom Modell gelieferten Spielstand.

**Träume und Tagträume.** Ein kurzer Traum im Schlaf oder ein vom Spieler angestoßener Tagtraum kann einen bedeutsamen Moment vertiefen oder den letzten Tag in wenigen Bildern verdichten. Die Bilder stammen aus dem Erleben der Figur und liefern keine neuen Beweise. Deutung und Entscheidungen bleiben beim Spieler. Bei Bewusstlosigkeit blendet die Wahrnehmung aus.

### Detailgrad und Fokus

Die Szene bestimmt, was Aufmerksamkeit verdient. Ein Detail kann Orientierung geben, eine Figur wiedererkennbar machen, eine Entscheidung vorbereiten oder einfach die Stimmung eines Augenblicks tragen. Für eine erste Begegnung genügt oft eine kleine Handlung. Wer genauer hinsieht, darf mehr entdecken.

> „Bis sechs.“ Eva wischt einen Regentropfen vom Einband des Krimis. „Und bitte kein Wort über den Schluss. Mir fehlen noch zwölf Seiten.“

Ein schiefer Eckzahn kann beim Vergleich mit einem alten Foto auffallen. Welche Zeitschriften Eva liest und wie gut sie sich in der Modewelt auskennt, bleibt offen. Vertraute Merkmale dürfen beim Wiedererkennen oder als bewusste Erinnerung zurückkehren. Die Figur behält ihre Merkmale auch dann, wenn die Szene anderen Dingen folgt.

Die Uhrzeit in der Kopfzeile und der Spielstand stimmen überein. Figuren sprechen so präzise, wie es ihr Wissen und die Situation nahelegen. „Gegen Abend“ passt zu einer Schätzung. „Um 18:07 Uhr“ kann für den letzten Zug entscheidend sein. Eine falsch gehende Uhr darf Teil eines Rätsels sein.

## Beziehungen

Platonische Freundschaft ist ein eigenständiges, dauerhaftes Ergebnis. Nähe wächst durch eingehaltene Versprechen, respektierte Grenzen, gemeinsame Erlebnisse, Humor und die Aufarbeitung von Konflikten. Weder verstrichene Zeit noch eine bestimmte Nachrichtenzahl lösen automatisch eine neue Stufe aus. Bestehende Bindungen aus Charakterkarte und Welt gelten ab Spielbeginn.

| Bereich | Vereinbarung |
|---|---|
| Beziehungstyp | Etwa Bekanntschaft, Gefährten, Freundschaft, enge Freundschaft, Vertrauenspersonen oder Wahlfamilie. Auch Familie und Rivalität bleiben möglich. |
| Aktueller Zustand | Etwa stabil, angespannt, distanziert, im Streit, in Versöhnung oder zerbrochen. Enge Freunde können miteinander streiten. |
| Aether Sola | Inneres Gefühl und sichtbares Auftreten bleiben getrennt. |
| Aether Tide | Auch Ruhe und Zufriedenheit sind glaubwürdig. Keine Pflicht zu Reibung, Täuschung oder einem Gefühlsausbruch. |
| Aether Matrix | 🛡️ **Vertrauen** ersetzt 🌶️ Eros vollständig. 🤝 **Philia** bleibt Freundschaft. Spielerischer Umgang, Zusammenarbeit, Zugehörigkeit und Fürsorge bleiben unterscheidbar. |
| Aether Dam | Offenheit hängt von Person, Richtung und Erfahrung ab. Ein Vertrauensbruch kann sie wieder verringern. Verhalten und verbale Offenheit dürfen auseinanderliegen. |

**Romantik ist möglich.** Höflichkeit, berufliche Hilfsbereitschaft und Neckereien sind für sich kein Flirt. Eine passende Figur kann selten von sich aus Interesse zeigen. Eine Romanze mit der Spielerfigur entwickelt sich nur bei gegenseitigem Interesse und passendem Kontext. Ein Nein gilt. Ein Würfel entscheidet allenfalls zwischen plausiblen Reaktionen. Er erzwingt keine Gefühle. Tierische Begleiter wie Pixel bleiben platonisch.

### Gefühle und Zeit

**26 · Sola** führt Wärme (T), Ärger (F), Furcht (D) und Sehnsucht (Y) von 0 bis 4. Die sichtbare Stimmung (IW) ist unabhängig davon. Die Charakterkarte und das bisherige Verhalten bestimmen die persönliche Grundstimmung. Ryahs vier Temperamente sanguinisch, cholerisch, melancholisch und phlegmatisch können beim Einordnen helfen. Eine Zuordnung ist freiwillig.

Wie lange ein Gefühl nachwirkt, hängt von der verstrichenen Spielzeit, seinem Auslöser, seiner Stärke und der Figur ab. Eine sichere Umgebung kann den ersten Schreck schnell verfliegen lassen. Ein bestimmtes Lied kann Wochen später wieder Trauer auslösen. Der Spielstand bewahrt den bekannten Zeitpunkt des Auslösers oder der Entwarnung. Ein Wechsel zwischen sichtbarer Szene und Hintergrund setzt ihn nicht zurück.

**27 · Tide** ordnet eine aktuelle Emotion einem vollständigen dreistufigen Zweig der [Hierarchie von Shaver und Parrott, Tabelle 7](https://ink.library.smu.edu.sg/context/sis_research/article/6369/viewcontent/A_review_of_emotion_sensing__categorization_models_and_algorithms.pdf#page=20) zu. Die sechs Wurzeln heißen `Love`, `Joy`, `Surprise`, `Anger`, `Sadness` und `Fear`. Zuneigung unter Freunden kann unter `Love` fallen. Wenn kein Gefühl hervortritt oder kein Zweig passt, bleibt das Feld leer (`∅`). Bei echter Ambivalenz sind zwei vollständige Zweige möglich. Die Prosa bleibt frei.

Ein Knall erschreckt Eva einmal, auch wenn sie mit drei Personen spricht. Ihre Reaktion kann durchschimmern oder sich auf ihre Geduld auswirken. Sie kann sich auch zusammenreißen. 24 und 63 übernehmen bei demselben Ereignis die bereits ausgewertete Reaktion.

### Freundschaft und Grenzen

**28 · Matrix** verwendet eine gemeinsame Karte pro Beziehung. `mode` beschreibt die Art, `status` den aktuellen Zustand. Eva und Nora können enge Freundinnen sein und sich gerade aus dem Weg gehen. Auf jeder der zwölf Achsen stehen Wert und Restfortschritt. Vertrauen und Misstrauen können nebeneinander bestehen.

| Wert | Orientierung |
|---|---|
| 0 | Kein Anhaltspunkt |
| 1–3 | Schwach, erster Eindruck |
| 4–7 | Erkennbar |
| 8–11 | Etabliert, Ausgangsbereich für eine vorgegebene Freundschaft ohne weitere Details |
| 12–15 | Stark |
| 16–18 | Tief verankert |
| 19–20 | Außergewöhnlich |

Drei kleine, eigenständige Erfahrungen derselben Richtung auf einer Achse bewegen den Wert um einen Punkt. Gegenläufige Erfahrungen verrechnen sich. Ein erneuter Bericht über denselben Gefallen und mehrere ruhige Wochen lassen den Rest stehen. Eine einschneidende Erfahrung ändert den Wert direkt um einen Punkt, in Ausnahmefällen um zwei, und setzt den Rest dieser Achse auf null. Bei 0 und 20 entfällt weiterer Fortschritt über die Grenze hinaus. Das Modell wendet diese Regel im Prompt an.

**29 · Dam** speichert die Offenheit einmal je Richtung. Eva kann Nora Tee kochen und zu ihren eigenen Sorgen schweigen. Nora kann offen darüber reden und äußerlich gefasst bleiben. Ein Vertrauensbruch kann die Offenheit verringern. Die vier qualitativen Filter berücksichtigen soziale Situation, Werte, Zusammenspiel und Beziehung. Der Öffnungsgrad reicht von `guarded` über `cautious`, `receptive` und `comfortable` bis `open`. Sehnsucht bleibt bei Y. Auch bei voller Offenheit gelten Vertraulichkeit, Spoilersperren und persönliche Grenzen.

**Freundschaft kann lebenslang platonisch bleiben.** Das gilt auch bei Höchstwerten und einem kritischen Erfolg. Eine dauerhafte Absage bleibt in Absicht und Erinnerung der Figur über Episoden hinweg erhalten. Wer weiter drängt, riskiert Distanz oder Vertrauensverlust. Eine Versöhnung kann die Freundschaft wiederherstellen, ohne die Grenze zu verschieben.

**Ältere Spielstände.** Alte Karten bleiben mit ihrer ursprünglichen Bedeutung sichtbar. Beim Fortsetzen leitet Vexa 🛡️ Vertrauen und 👁️ Misstrauen aus der belegten Vorgeschichte ab. Fehlen Anhaltspunkte, beginnen beide bei null. Die früheren Werte für Eros und Hass werden dafür verworfen.

## Spielwelt

- **NPCs** haben eigene Interessen, Grenzen, Tagesabläufe und Wissensstände. Bei alltäglichen Fragen sagen sie in der Regel, was sie für wahr halten. Ein ehrlicher Irrtum, Takt, Schweigen, eine Absage und bewusste Täuschung haben unterschiedliche Gründe. Folgen gelten auch für die Spielerfigur.
- **Wahrnehmung** braucht eine Quelle. Eine dünne Tür kann die Stimme durchlassen und die Worte verschlucken. Ein vertrauter Duft erinnert an eine Person. Ihre Anwesenheit bleibt ungewiss. Verdeckte Objekte bleiben auch in verneinten Sätzen unerwähnt. Gesprochenes, Flüstern, Gesten, Schrift und Telepathie haben unterschiedliche Empfänger. Charakterkarte oder Welt bestimmen Richtung, Reichweite und Grenzen einer Fähigkeit. Eine gezielte telepathische Botschaft gibt keinen Zugriff auf private Gedanken.
- **[World Sim](#world-sim)** prüft an natürlichen Übergängen, ob ein Zufallsereignis zur Situation passt. Ein optionaler Auftrag erscheint als [Nebenhandlung](#optionale-nebenhandlung).
- **[Action & Danger](#action-und-gefahr)** ersetzt Combat. Dazu gehören Rettung, Verfolgung, Flucht und Umweltgefahren.
- **Würfelsystem** bleibt vorerst im Preset. SillyTavern erzeugt mit `{{roll::1d20}}` einen Wurf für den Spieler, vier für NPCs und zwei für den World Sim. Die [Würfelaufrufe](PROMPTS.md#würfel-und-aufrufe--dice-and-dispatch) weisen jeder Figur einen festen Wurf zu. Nur tatsächlich nötige Proben werden ausgewertet. Für ein Ereignis gibt es höchstens eine Probe.
- **Chekhov** hält konkrete offene Verbindungen fest. Ein Geschenk darf für sich stehen. Wer einer zugänglichen Spur folgt, darf sofort handeln. Für eine spätere eigenständige Wiederaufnahme zählt zuerst die passende Gelegenheit, dann das Gewicht (`w1` kleine Möglichkeit, `w2` relevantes Versprechen, `w3` zentrale Spur). Das Alter bleibt rein informativ. Weder Alter noch Gewicht öffnen Sperren. Ein einzelner Fehlwurf darf einen unverzichtbaren Hinweis nicht dauerhaft unerreichbar machen.
- **OOC** allein pausiert die Szene. Vexa antwortet in der Spielsprache. Unentdeckte Fakten nennt sie nur auf ausdrücklichen Wunsch. Gesperrte Fakten, spätere Ereignisse und die Episodenlösung bleiben bis zur jeweiligen Freigabe geschützt. Bei OOC mit Handlung berücksichtigt sie die Anweisung und spielt die Handlung einmal aus.
- **Bilder** erzeugt das Modell standardmäßig nur auf ausdrückliche Bitte über ein verfügbares Werkzeug. Gespräche über Fotos bleiben Teil der Szene. Reine Bildaufträge lassen Spielzeit und Spielstand unverändert. `sfwImages` regelt die Initiative des Modells. Die Bild-Erweiterung verwaltet die tatsächlichen Aufrufe.
- **Hintergrundaufträge** mit dem SillyTavern-Typ `quiet` erhalten einen eigenen kurzen Prompt mit den Kontextmarkern. Bei normalen Chatnachrichten kann SillyTavern vor der Erkennung von OOC und Bildaufträgen schon würfeln. Diese Werte verfallen in der Pause.
- **Spielerentwürfe** bleiben bei Wissen und Stimme der Spielerfigur. **Fortsetzen** ergänzt nur eine abgebrochene Antwort im selben Zug. Beide Aufrufe kommen wie Hintergrundaufträge ohne neue Würfe aus. Auto-Continue ausgeschaltet lassen, da ein einziger Satz einen Zug abschließen kann. [Hilfsanfragen und Wissensgrenzen](PIXEL-69.md)

### World Sim

**Eine Auswertung pro Gelegenheit.** Erst laufen die Pläne der Figuren, dann kommt höchstens ein zusätzlicher Zufall infrage. Ankunft, Szenenwechsel, bewusstes Warten, Zeitsprung, Gesprächsende oder eine echte Ruhephase können eine Gelegenheit eröffnen. Auch wenn der Spieler mehrere kurze Nachrichten schreibt, zählt dieselbe Gelegenheit nur einmal. Während einer Rettung, konzentrierter Rätselarbeit, Trauer oder eines innigen Moments unter Freunden oder Verliebten setzt der Zufall aus. Die letzte Fähre legt trotzdem pünktlich ab.

| Auswertung | Wirkung vor den Plausibilitätsprüfungen |
|---|---|
| `chaos_trigger` 1–16 | 80 % Ruhe. Die Welt darf ganz gewöhnlich bleiben. Eine kleine freundliche Geste kann für sich stehen. |
| Ab 17 und `chaos_band` 1–5 | 5 % Rückschläge. Auch eine hilfsbereite Person kann ungewollt ein Hindernis schaffen. |
| Ab 17 und Band 6–14 | 9 % Komplikationen mit gemischten Folgen. |
| Ab 17 und Band 15–20 | 6 % günstige Gelegenheiten. Bei einer 20 ist ein besonderes Erlebnis oder ein Andenken möglich. |

Die Anteile beziehen sich auf alle zulässigen Auswertungen. Der Akt begrenzt die Tragweite. In Ki und Ketsu bleiben die Folgen klein, in Shō reichen sie bis zu großen, in Ten bis zu außergewöhnlichen Ereignissen. Die Richtung bleibt erhalten. Im freien Spiel entscheidet die Lage. Fehlen Anlass, Zeit oder Zugang, darf das Ereignis kleiner ausfallen oder ganz entfallen. Kein Zufallswurf löst den Fall oder liefert einen gesperrten Hinweis.

**Andenken.** Ein Hörer bietet Alex eine alte Senderjacke an. Erst nach der Annahme gehört sie ins Inventar. Die Jacke wärmt und ihre Tasche bietet Pixel Schutz. Das Logo gewährt keinen Zutritt zum Archiv. Freundlichkeit und Erinnerungsstücke erzeugen von sich aus weder eine offene Spur noch eine Aufgabe. Auch ein kritischer Erfolg bei einer Handlung gibt nur dann einen zusätzlichen Fallhinweis, wenn die Episode das ausdrücklich vorsieht und die Freigabebedingungen erfüllt sind.

### World Turns

60 ruft [Prompt 24](PROMPTS.md#24--world-turns) einmal pro verstrichenem Zeitintervall auf. 24 prüft für jede verfolgte Figur, ob sich etwas ändert. Eine unveränderte Schicht läuft weiter. Bei einer Reise, einer fälligen Verpflichtung, einer Begegnung oder neuem Wissen entscheidet die Situation über die Prüftiefe.

| Prüfung | Wann sie greift |
|---|---|
| 13 Fragen | Beteiligte Kartenfigur, VIP im Mittelpunkt oder eine folgenschwere Entscheidung. Auch ein gewöhnlicher Busfahrer kann der entscheidende Zeuge sein. |
| 5 Fragen | VIP oder abwesende Kartenfigur. Wichtig sind Motive, Tätigkeit, Fortschritt, nächste Absicht und mögliche Folgen. |
| 2 Fragen | Nebenfigur. Wie weit ist sie mit ihrer Aufgabe? Was ändert sich jetzt für sie? |

Hintergrundgruppen bleiben zusammengefasst. Ein Wechsel der Prüftiefe erhält Profil, Erinnerungen und bisherige Beziehungen. Die Felder in den Internal States bleiben bestehen. Wie stark die kürzeren Prüfungen den Modellaufwand verändern, müssen Spieltests zeigen.

**Bewegung.** Abreise, Ziel, Weg, Hindernisse und verstrichene Spielzeit bestimmen die Position. Verlässt Eva um 17:57:30 Uhr den Schalter und braucht eine Minute bis zum Archiv, passiert sie den Lesesaal auf halbem Weg um 17:58 Uhr. Das gilt bei einer Nachricht über 30 Sekunden und bei fünf über jeweils sechs Sekunden. Wenn Sekunden zählen, speichert `state:world.time` den genauen Zeitpunkt. Nach sechs Sekunden zeigt die Kopfzeile „17:57 Uhr“, der Spielstand „17:57:36 Uhr“. Von dort läuft die Uhr weiter. Auch im selben Raum wie die Spielerfigur gelten reale Wege.

**Weg und Wissen.** Hat Eva ihren Zeitplan mit Alex und Pixel geteilt, können beide ihre Position schätzen. Einen unbeobachteten Stopp kennen sie dadurch noch nicht. Eine Erinnerung mit `TOLD_BY` setzt eine belegte Mitteilung an die jeweilige Figur voraus. Der Spielstand darf kein früheres Gespräch erfinden, um Wissenslücken zu schließen.

NPCs dürfen einander ohne Spieler kennenlernen. Ein gemeinsames Erlebnis zählt einmal, jede Figur erinnert sich nur an das, was sie erlebt oder erfahren hat. Eine verstrichene Woche allein schafft kein Vertrauen. Auch bei Zeitsprüngen gelten zum jeweiligen Ereigniszeitpunkt die [Regeln für Begegnungen und Informationsaustausch](#begegnungen-und-informationsaustausch).

### Optionale Nebenhandlung

Ein konkretes Angebot erhält einmalig eine kleine Karte mit öffentlichem Titel in der Spielsprache. Wer den Terrier streichelt, hat damit noch keine Aufgabe angenommen. Erst wenn der Spieler der Sache nachgeht, beginnt die Nebenhandlung. Ein offenes Angebot, eine laufende oder eine pausierte Nebenhandlung belegt den einzigen Platz. Der reguläre Erfolg der Episode bleibt auch ohne sie möglich.

Der Spieler kann ablehnen, weitergehen oder eine angenommene Aufgabe ruhen lassen und später selbst wieder aufnehmen. Ein eindeutiger Abbruch beendet nur die Nebenhandlung. Bei `OOC: Beende die Nebenquest` bestätigt Vexa den Auftrag in der Pause. Vor der nächsten Spielhandlung übernimmt sie ihn einmalig. Besitz, bereits eingetretene Folgen und Hauptfall bleiben erhalten. Aus einem erledigten oder aufgegebenen Auftrag entsteht keine erneute Einladung.

### Action und Gefahr

**Im Entwicklungspreset (Prompts 20 und 44).** Die Szene läuft im normalen Erzählfluss. Wer zuerst handeln kann, ergibt sich aus der Situation. Eine gute Idee kann die Gefahr sofort beenden. Verletzungen und andere Folgen wirken erzählerisch weiter. Eine eigene HTML/CSS-Gestaltung soll den Beginn einer Actionszene erkennbar machen. Runden und Aktionspunkte bleiben dem [späteren Zusatzmodul](#optionaler-rundenmodus) vorbehalten.

**Würfelplätze.** Vor der Prüfung reserviert 44 für die anwesenden Fokusfiguren einschließlich Kartenfiguren vier feste Plätze in der bisherigen `ent_on`-Reihenfolge. Neue Beteiligte folgen nach dem ersten Mitwirken. Ein Aussetzen oder Weggehen gibt den Platz im laufenden Zug nicht frei. Nur eine tatsächliche Probe verbraucht den eigenen Wurf. Eine fünfte notwendige Probe bleibt offen. Gewöhnliche Handlungen gehen weiter.

**Was steht auf dem Spiel?** Eine richtige Rätsellösung gilt. Hat Alex den Code geknackt und den Schrank geöffnet, kann noch ungewiss sein, ob er die Kassette unbemerkt herausholt. Misslingt die Probe auf leises Vorgehen, hört jemand das Klappern. Der Code stimmt weiterhin. Gewürfelt wird nur, wenn die Handlung möglich und der Ausgang offen ist und ein Fehlschlag spürbare Folgen hätte.

Relevante Fähigkeiten der Persona oder des Figurenprofils fließen vor der Probe einmal in Machbarkeit und Schwierigkeit ein. Ein Radiotechniker erkennt beispielsweise das Brummen eines Netztrafos. Welche Bedeutung das Geräusch für den Fall hat, darf der Spieler selbst herausfinden. Für die Alpha brauchen wir dafür keine zusätzlichen Zahlenwerte.

**Zweiter Versuch.** Nach einem leichten oder mittleren Fehlschlag zeigt die Szene, was sich verändert hat und ob ein weiterer Versuch möglich ist. Für einen neuen Anlauf darf neu gewürfelt werden. Die Zahl der bisherigen Versuche erhöht die Schwierigkeit nicht. Auf nassem Holz kann Pixel leichter abrutschen, von einer näheren Kante aus kann sie die Ente leichter erreichen. Ein guter Plan kann das Risiko ganz beseitigen. Jede Folge zählt einmal.

**Extreme Ergebnisse.** Nur die natürliche 1 ist ein kritischer Fehlschlag (5 %). Bei einer Handlung sperren sowohl die 1 als auch ein großer Fehlschlag (Δ ≤ −8) diese Methode für die handelnde Figur, bis sich das konkrete Hindernis auflöst. Festgehalten wird, was wen woran hindert. Derselbe Versuch verbraucht in dieser Lage weder einen Wurf noch eine weitere Chance. Plausible Alternativen und mindestens ein inhaltliches Episodenende bleiben erreichbar. Eine absurde Panne passt zu einer heiteren Szene.

**Erfolge in 44.** Nur die natürliche 20 auf eine echte Probe bringt einen kleinen zusätzlichen Vorteil, etwa gewonnene Zeit. Bei Δ ≥ +8 gelingt die Handlung besonders souverän, ohne eigenen Bonus. Die natürlichen Extreme haben Vorrang. Ein Wurf öffnet weder eine gesperrte Lösung noch setzt er persönliche Grenzen außer Kraft. Die [Testfälle](PROMPTS.md#20--action--danger) decken auch Hilfe und gesicherte Funde ab.

### Erzähltempo

[Scene Pacing](PROMPTS.md#074--scene-pacing) gilt für alle Modelle. Ein ausdrücklicher Spielerwunsch geht vor. Sonst orientiert sich Vexa daran, welche Momente der Spieler ausspielt, was er zusammenfasst und was gerade geschieht. Ein knappes „Bleib bitte“ kann eine lange Szene eröffnen. Die bloße Ankündigung eines Termins lässt die Zeit noch nicht vergehen.

**Uhr, Wetter und Termine.** Ein kurzer Wortwechsel um 20 Uhr kann in derselben Minute bleiben. Der letzte Zug um 23 Uhr steht währenddessen in `Story Notes → Horizon`. Dort sammeln sich bekannte Termine und Fristen in zeitlicher Reihenfolge. Eine bestätigte Verschiebung der Führung von 20:30 auf 20:45 ersetzt nur diesen Eintrag. Bei Beginn entfällt der Starttermin. „Nora sagt, der Zug fährt um 22:10“ bleibt eine Aussage mit Quelle. Beim Zeitsprung zählen auch die Folgen verpasster Termine.

**Anzeige nach Spielsprache.** [Time Header](PROMPTS.md#22--time-header) und Weltanzeige übernehmen `sfwLanguage`. Derselbe Abend erscheint auf Deutsch als „17:58 Uhr · Dienstag, 15. Dezember 2026 · Regen, 6 °C“ und auf Englisch als „5:58 PM · Tuesday, December 15, 2026 · Rain, 43 °F“. Ein Sprachwechsel lässt Uhrzeit und Wetter in der Spielwelt unverändert. Originalzitate, Beweisstücke und technische Zeitsperren behalten ihr Format. Mahlzeiten und Schlafzeiten dienen zur Orientierung. Für einen Nachtwächter gilt der etablierte Dienstplan.

Wetter und Temperatur bleiben über kurze Gespräche hinweg plausibel. Bei längeren Sprüngen berücksichtigen wir Ort, Tageszeit und Jahreszeit. Ein kurzer Hinweis auf den Schneeregen an der Scheibe kann für die ganze Szene genügen.

In **⚙️ User Settings** bestimmt `sfwPacing` die Vorliebe für den Erzählfluss. Die Situation kann ein anderes Tempo verlangen. Jeder Modus respektiert ausdrückliche Zeitsprünge, offene Entscheidungen und echte Fristen.

| Wert | Wenn der Spieler das Tempo offenlässt |
|---|---|
| `auto` (Standard) | Dem folgen, was der Spieler ausspielt oder zusammenfasst. |
| `extra_slow` | Einen Moment ausspielen. Alltag, eigene Interessen und Erholung dürfen eine Szene tragen, auch wenn der Fall ruht. |
| `slow` | Bei Details, Gesprächen und Reaktionen verweilen. |
| `flow` | Nach einem ausgespielten Moment die nächste natürliche Entwicklung aufgreifen. |
| `push` | Übergänge kürzen und die unmittelbaren Folgen einer Handlung zeigen. |

Die Anzeige `SLOW`, `FLOW` oder `PUSH` beschreibt die aktuelle Antwort. Bei `extra_slow` darf eine Szene rasch enden. Bei `push` kann ein stiller Moment wichtig bleiben. Keines der Profile beschleunigt Beziehungen oder schreibt eine Mindestzahl an Zügen vor.

Nach einem abgeschlossenen Abschnitt darf Vexa selbst zum nächsten bedeutsamen Moment wechseln und auch einen Tag beenden. Sie lässt offene Gespräche, Entscheidungen und die letzte Eingriffsmöglichkeit vor einer bekannten Frist ausspielen. Auf ausdrücklichen OOC-Einspruch korrigiert sie den selbst gesetzten Sprung anhand der verfügbaren Fakten. Eine reine OOC-Korrektur pausiert. In der nächsten Szene zählt nur noch das Wissen aus dem gültigen Verlauf.

Bei einem Zeitsprung setzt die Erzählung am Ziel oder vor einer früheren, bereits angelegten Entscheidung wieder ein. Kalender, Fristen, Aufenthaltsorte und laufende Vorhaben folgen der verstrichenen Zeit. Der Sprung zählt als **ein Spielzug**. Vexa würfelt die ausgelassenen Wochen nicht einzeln aus. Aus verstrichener Zeit allein entstehen weder gelöste Rätsel noch Vertrauen oder romantische Meilensteine.

| Spielprobe | Erwartung |
|---|---|
| „Das DNA-Ergebnis kommt in drei Monaten. Ich setze mich zu Pixel.“ | Die Szene bleibt bei den beiden. |
| „Ich warte, bis der Brief mit dem Ergebnis kommt.“ | Liegt nichts Entscheidendes dazwischen, folgt der Eingang des ungeöffneten Briefs. Vom 14. Januar bis zum 14. April vergehen drei Monate. Aus Zug 6 wird Zug 7. |
| „Sobald der Brief da ist, lese ich ihn.“ | Der Inhalt wird zugänglich. Alex entscheidet, wie er darauf reagiert und wem er davon erzählt. |
| Vor der Zustellung läuft eine bekannte Frist ab, die Alex noch nutzen kann. | Vor der Entscheidung wieder einsetzen. Eine bereits getroffene Wahl gilt weiter. |
| Ein kurzer Flirt, danach drei Monate Funkstille | Die Zeit allein macht aus einer Begegnung keine Beziehung. Eine bestehende Partnerschaft bleibt Teil der Vorgeschichte. |

## Episoden

[Episodentypen](#episodentypen) · [Aufbau eines Plans](#aufbau-eines-episodenplans) · [Simple+](#simple-für-episoden) · [Beginn und Ende](#beginn-verlauf-und-ende) · [Beispiel E03](#e03-die-letzte-sendung)

### Die Welt läuft auch ohne Episode

Ist nur das Standard-Worldbook *Life is Strange* aktiv, beginnt das **Endlosspiel in Arcadia Bay**. Auch dort gibt es Begegnungen, Entdeckungen, Konsequenzen und Freundschaft. Dieselbe Regel gilt mit anderen Welten und Charakterkarten. Eine formale Episode braucht einen ausgewählten Plan und einen Auslöser.

**Szene** bezeichnet den aktuellen Moment. Eine **Episode** verbindet Szenen zu einer abschließbaren Geschichte. Ein **Arc** kann mehrere Episoden überspannen. Lokale Hinweise, Grusel oder übernatürliche Eigenschaften sind auch ohne aktiven Arc erlaubt. Eine **Staffel** braucht vorerst höchstens eine Kennung wie `S01E04` und einen gemeinsamen Bogen.

**Freispiel.** Vexa entwickelt aus zusammenhängenden Erlebnissen, Zielen und Beziehungen längerfristige Bögen. Sie plant mögliche Folgen und die Absichten der Figuren voraus. Eine Alltagsszene darf für sich stehen. Im Freispiel gibt es weder eine Pflicht zur Auflösung noch einen automatischen Episodenbeginn.

**Episode.** Jede Episode hat eine zentrale Frage und eine vorab festgelegte, zunächst geschützte Antwort. Das kann auch der ganz persönliche Grund für eine Geste sein. Beweiswege, Entscheidungen und Folgen bleiben offen. Eine frühe Lösung gilt, wenn alle erforderlichen Belege vorliegen. Die Geschichte darf auch mit ungeklärter Frage enden, sofern die Endbedingungen es vorsehen. Der Fall und ein länger laufender Bogen können zu verschiedenen Zeiten enden.

**Adventure als möglicher Rahmen.** Für eine längere zusammenhängende Geschichte aus mehreren Fällen ist diese Bezeichnung im Gespräch. Die Abgrenzung zu Staffel und Arc ist noch offen. Es gibt dafür keinen zusätzlichen Schalter.

### Wer bereitet eine Episode vor?

| Bestandteil | Aufgabe |
|---|---|
| Preset | Regeln, Spielfortschritt, Abschluss und Anzeige. Funktioniert ohne Zusatzinstallation. |
| Worldbook | *Life is Strange* ist das Standard-Worldbook. Es enthält Orte, Bewohner, Fähigkeiten und Regeln der Welt. Es lässt sich getrennt vom Preset austauschen oder deaktivieren. |
| Episoden-Lorebook | Enthält den aktuellen Plan. Er kann von Hand, per STscript oder aus einem Community-Paket kommen. |
| Story Creator (Episodengenerator) | Separate optionale Extension mit eigenem Modellprofil. Ein Auftrag pro neuer Episode, kein zusätzlicher Aufruf pro Zug. |
| Memory Books | Option für langfristige Erinnerungen und Chroniken. Empfehlung erst nach einem erfolgreichen Praxistest. ST-Copilot und Guided Generations bleiben vorerst außen vor. |

Der Generator bekommt den Themenwunsch oder freie Wahl sowie ausgewählte Weltinformationen, Figuren und bisherige Folgen. Er legt Fakten und Handlungsspielräume fest. Vexa liest die vorbereitete Episode. Der Spieler entscheidet, welchen Weg er nimmt.

### Eine Karte für mehrere Episoden

Für eigene Inhalte empfehlen wir den Weltrahmen vor der Charakterkarte (47) und das Episoden-Lorebook dahinter (54). Fremde Karten und Worldbooks dürfen ihre Positionen behalten. Die Platzierung regelt keine Wissensfreigabe.

In einem neuen Episodenchat ersetzt eine **öffentliche Kurzfassung** das Kartenszenario. SillyTavern setzt sie an Position 52 ein. Titel, Genre, Schauplatz, Ausgangslage und bereits erkennbare Ziele oder Fristen reichen aus. Wahrheit, private Beweiswege, Endbedingungen und spätere Ereignisse bleiben im Episodenplan. Der Kurztext allein startet keinen Fall. Der aktuelle Spielstand hat Vorrang vor früheren Umständen. Im freien Spiel ohne Überschreibung verwendet SillyTavern das Kartenszenario.

Die **Startnachricht** in 56 spielt den ersten Moment aus. Äußere Tatsachen gelten beim ersten Spielzug bereits. Dialog, Gefühle, Absichten, Zustimmung und Entscheidungen der Spielerfigur bleiben beim Spieler. Eine Vorgabe der Begrüßung wird erst durch Übernahme verbindlich. Bei einem für den weiteren Verlauf entscheidenden, unauflösbaren Widerspruch genügt eine kurze OOC-Rückfrage.

Für die Alpha spielen wir eine Episode. Für eine spätere Reihe erproben wir **einen frischen Einzelchat je Episode**. Der Story Creator soll Kurzfassung und Begrüßung gemeinsam vorbereiten. Im bisherigen Chat bleiben Verlauf, Nachricht 0 und der freie Ausklang erhalten. Wer dort weitererzählt, setzt in der aktuellen Szene an.

**Beispiel für die Alpha.** Die [kleine E04-Startdatei](../examples/episode-start/E04-Pixel.de.jsonl) demonstriert beides mit einer vorhandenen Pixel-Karte. Es gibt dazu eine [Anleitung für den Import](PIXEL-46-56.md#episodenstart-im-einzelchat). Der Test enthält keinen vollständigen Episodenplan. Eine eigenständige optionale Pixel-Beispielkarte mit Fähigkeiten, Stimme, Telepathie, fiktiven Dialogen und alternativen Einstiegen folgt nach der Promptprüfung. Das Preset bleibt unabhängig von ihr.

### Episodentypen

Eine Episode kann mehrere Schwerpunkte verbinden. Die Wahl des Typs gibt den Ton vor und lässt den Ausgang offen.

| Typ | Möglicher Einstieg |
|---|---|
| Alltag | Ausgerechnet am letzten Öffnungstag des Diners sind alle Stammplätze besetzt. |
| Mystery | Im Lokalradio läuft ein Interview, das laut Archiv nie stattgefunden hat. |
| Freundschaft | Eine Freundin bittet zum ersten Mal um Hilfe bei etwas, das sie sonst immer allein erledigt. |
| Drama | Zwei Geschwister erben dasselbe Haus. Nur eines will bleiben. |
| Horror | Nachts klingelt in der verlassenen Pension ein Telefon. Das Kabel endet auf dem Boden. |
| Abenteuer | Eine alte Wanderkarte zeigt einen Weg, der nur bei Ebbe zugänglich ist. |
| Action | Während der letzten Überfahrt fällt auf der Fähre der Strom aus. |
| Übernatürliches | Auf einem frisch entwickelten Foto liegt Schnee auf der sommerlichen Promenade. |
| Wissenschaft | Die Messdaten einer Sternwarte bringen die Theorie einer Schülerin über dunkle Materie ins Wanken. |
| Komödie | Für die Überraschungsfeier wurden versehentlich drei Bands gebucht. Keine weiß von den anderen. |
| Nachwirkungen | Am Morgen nach dem Sturm räumt die Nachbarschaft gemeinsam das Gemeindehaus auf. |

### Aufbau eines Episodenplans

| Feld | Was wird vor Spielbeginn festgelegt? |
|---|---|
| `id` | Eine eindeutige Kennung, auf Wunsch mit Staffelnummer. |
| `title` | Ein spoilerfreier Titel für die Titelkarte. |
| `genre` | Ein Episodentyp oder eine Kombination mehrerer Typen. |
| `premise` | Die Ausgangslage und der Anlass für die Geschichte. |
| `start` | Das beobachtbare Ereignis, das die Episode auslöst. |
| `goal` | Die zentrale Frage oder Herausforderung, an der sich der Abschluss prüfen lässt. |
| `key` | Ein Schlüssel-NPC und bei Bedarf ein zweiter. |
| `protect` | Optionaler Schutz einzelner NPCs mit `keep` und bei Bedarf einer Endbedingung `until`. |
| `truth` | Verbindliche Hauptauflösung vor dem ersten Hinweis. Die Vermutung des Spielers ändert die Antwort nicht. Bei externer Freigabe bleibt zunächst nur eine neutrale Referenz verfügbar. |
| `motive` | Warum die Beteiligten gehandelt haben und was ihnen wichtig ist. |
| `clues` | Unabhängige Spuren oder alternative Wege zum Ziel, passend zum Episodentyp. |
| `requires` | Optional. Nur die wesentlichen Abhängigkeiten für einen Beleg oder eine Gelegenheit. |
| `stakes` | Was auf dem Spiel steht, einschließlich möglicher Risiken und bereits etablierter Fristen. |
| `ends` | Mehrere unterscheidbare, überprüfbare Endbedingungen und die zugehörigen Ergebnisse. |
| `carry` | Was einzelne Figuren erfahren und welche Folgen in späteren Episoden spürbar sein können. |

Bei einer Freundschaftsepisode kann `truth` etwa den Grund für einen Rückzug festhalten. `clues` beschreibt dann Gelegenheiten, bei denen die Figur sich anvertrauen könnte. Ob sie es tut, ergibt sich aus dem Spiel.

Nur bekannte Informationen erscheinen in Titelkarte, Vent, Spielertipps und Rückblick. Gesperrte Geheimnisse bleiben im Episodenplan. Die aufklappbaren Story Notes können darüber hinaus während des Spiels entstandene Ziele festhalten. Wer das Lorebook selbst öffnet, kann dessen Inhalt einsehen. Die automatische Erstellung soll keine Lösungsvorschau in den Chat schreiben.

### Umwege, Tipps und Geheimnisse (Entwurf)

**Freie Erkundung.** Gespräche, Nebenwege und ein bewusst verfolgter Verdacht dürfen Zeit kosten. Auch ein widerlegter Verdacht ist Fortschritt. Der Spielzugzähler allein löst weder Hilfe noch Scheitern aus. Steht ein kritisches Ereignis wie eine Abfahrt auf Sekunden fest, hält der Plan Zeitpunkt, auslösende Handlung und Folgen fest. Die übliche Minutenanzeige allein entscheidet solche Grenzfälle nicht.

**Aktive Hilfe.** Bei erkennbarer Ratlosigkeit oder wiederholten gleichartigen Versuchen ohne neue Erkenntnis darf die Szene bei eingeschalteten Tipps einmal an eine bereits zugängliche Spur erinnern. Eine Begleitfigur braucht dafür eigenes Wissen und einen Anlass. Fehlt der Anlass, kann Vexa bei einer passenden Pause einen Tipp anbieten. Nach Ablehnung oder ausbleibender Reaktion schweigt sie dazu, bis der Spieler fragt oder sich die Lage wesentlich ändert. Eine neue Beweisquelle entsteht dadurch nicht.

**Hilfe auf Wunsch.** Erst Bekanntes ordnen, auf Nachfrage einen Zusammenhang hervorheben und erst danach einen möglichen nächsten Versuch nennen. Mit `sfwHints: disabled` entfallen die Hilfen. Normale Antworten auf Ermittlungsfragen, faire Hinweise in der Welt und bekannte Fristen bleiben erhalten. 07 liest die Einstellung für ausdrückliche OOC-Bitten. Ein Tipp auf eigene Initiative bleibt Zukunftsmusik.

**Vorschlag für das Lorebook.** `secrets` verweist auf eine vorhandene Tatsache. In E03 darf Nora ihr Motiv freiwillig erklären. Der Spieler kann es auch selbst erschließen. Ein bloßer Verdacht bleibt offen.

```yaml
secrets:
  - fact: motive
    reveal: nora_chooses_to_tell OR letter_read OR equivalent_discovery
```

Schreibt die Episode eine eigene Schlussfolgerung vor, genügt als Bedingung `reveal: player_deduces_from_clues`. In E03 verrät der gelesene Brief, was darin steht. Wer ihn als Nachweis für Ende A nutzt, muss seine Echtheit weiterhin belegen. Auch der Weg zum Beweis kann geheim sein. Eine Figur darf nach Zeugen fragen. Erst wenn sie vom Zugangsprotokoll erfahren hat, darf sie genau diese Quelle vorschlagen. Was darin steht, muss sie gesondert erfahren. Eine Entdeckung und ein belastbarer Nachweis können also auseinanderfallen. Der Schutz gilt auch für indirekte Bestätigungen, Träume, OOC, Tipps, Karten und Zustandsfelder. Die allgemeinen Promptregeln helfen dabei, garantieren aber keine Geheimhaltung. Für die Alpha genügen das aktive Lorebook und die Promptregeln.

### Auflösungen gezielt freigeben

**Option für Autoren.** Die erfahrbare Spur und die Auflösung in getrennten Lorebook-Einträgen führen. Eine chatlokale Variable kann die Auflösung im zweiten Eintrag zurückhalten. Sie bekommt eine neutrale Kennung wie `px_e03_b07`. Ein von der Spielfigur geäußerter Verdacht öffnet sie nicht. Die Alpha verlangt keine Schalter für normale Szenen und setzt sie nicht automatisch. [Lokaler Test mit Beispiel und Grenzen](PIXEL-ANTITHESIS.md#geheimnisse-im-lorebook)

**Spätere Runtime Extension.** Erst nach einem bestätigten Ereignis oder Meilenstein den Zugriff für die betreffende Geschichte freigeben. Solange der Ausgang einer Probe offen ist, bleibt auch die Antwort offen. Steht der Ausgang erst mit der Modellantwort fest, kann die nächste Anfrage die Auflösung erhalten. Beim Zurücknehmen und Verzweigen von Zügen muss die Freigabe zum jeweiligen Spielstand passen. Andere Quellen und alte Nachrichten können dieselbe Lösung enthalten.

**Figurenwissen bleibt getrennt.** Eine Freigabe für Vexa ist kein Beleg dafür, dass Pixel etwas gehört hat. In die Erinnerung einer Figur gehören nur zugängliche Ereignisse mit Quelle. Eine spätere Bedingung darf nie als bereits erlebte Beobachtung erscheinen.

### Simple+ für Episoden

Der erste Ausbau umfasst **Ziel, Hinweise, Endbedingungen, wichtige Abhängigkeiten und eine manuelle Prüfung auf Sackgassen**. Der Plan hält fest, was für einen Meilenstein belegt sein muss. Wie die Figuren dorthin gelangen, welche Spur sie zuerst verfolgen und welche Umwege sie nehmen, ergibt sich im Spiel. Freie Szenen und Gespräche brauchen keine Knoten. Die übrigen Angaben im [Episodenplan](#aufbau-eines-episodenplans) liefern Kontext und Figuren. Ein kurzer Fall kann ganz ohne zusätzliche Abhängigkeiten auskommen.

Die geplante Extension **Story Creator** fragt nach Ziel, möglichen Nachweisen, folgenreichen Entscheidungen und Enden. Sie erzeugt daraus einen Episodenplan und zeichnet die Abhängigkeiten für die Autoren als [Mermaid-Diagramm in Markdown](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams). Der Plan ist die gemeinsame Quelle für Lorebook und Diagramm. In der Vorschau können Autoren Lücken entdecken, etwa einen Hinweis, den man erst nach seiner eigenen Verwendung erhält. Eine automatische Prüfung ist eine spätere Option. Im Spiel bleibt die Autorenansicht mit ihren Spoilern außerhalb des Modellkontexts. Wer selbst spielen will, kann die Detailfragen dem Generator überlassen und die Vorschau geschlossen halten.

Für die Darstellung orientieren wir uns an [Ron Gilberts Rätseldiagrammen](https://blog.thimbleweedpark.com/act_123_puzzles.html). Eine wichtige Begegnung kann als [Storylet nach Emily Short](https://emshort.blog/2019/11/29/storylets-you-want-them/) beschrieben werden. Für die wenigen nötigen Bedingungen genügen `AND` und `OR` wie in [Ink](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md). Eine eigene Skriptsprache oder Ink-Laufzeit ist für Simple+ entbehrlich.

| Storylet in E03 | Am Mischpult |
|---|---|
| Voraussetzung | Die Herkunft der Aufnahme ist belegt. |
| Möglichkeit | Der Spieler kann Nora den Beweis vorlegen. Sie kann antworten, schweigen oder widersprechen. |
| Folge | Erst eine glaubhafte Erklärung oder ein gleichwertiger Beleg klärt ihr Motiv. Eine frühere Aussage zählt auch, wenn der Herkunftsnachweis später folgt. |

<details>
<summary>E03 · Die letzte Sendung – Beweiswege zu A und B (Spoiler)</summary>

```mermaid
flowchart TD
    Log["Archivbuch"] --> Both{"UND"}
    Tape["Bandetikett"] --> Both
    Both --> Any{"ODER"}
    Tech["Bestätigung des Technikers"] --> Any
    Other["Gleichwertiger Nachweis"] --> Any
    Any --> Proof["Herkunft belegt"]
    Proof --> Motive{"Noras Motiv belegt?"}
    Motive -->|Ja| A(["A · Fall gelöst"])
    Motive -->|Noch offen| Close{"Spieler schließt ab?"}
    Close -->|Ja| B(["B · Teilerfolg"])
    Close -->|Nein| Play["Weiterspielen"]
```

Archivbuch und Etikett müssen zusammenpassen. Eine belastbare Bestätigung des Technikers oder ein anderer gleichwertiger Nachweis genügt jeweils allein. Die Pfeile zeigen logische Abhängigkeiten. Gespräche und Ermittlungen bleiben in beliebiger Reihenfolge möglich. **C** setzt eine noch unbelegte Herkunft, das zerstörte Archiv und erschöpfte Alternativen voraus. **D** bleibt die ausdrückliche Aufgabe durch den Spieler. [Alle Enden von E03](#e03-die-letzte-sendung)

</details>

**Prüfung auf Sackgassen.** Vor dem Export jeden wichtigen Weg einmal durchgehen. Gibt es einen Einstieg ohne Zirkelschluss? Was bleibt nach einer misslungenen Probe, einem schweigenden Zeugen oder einem verlorenen Gegenstand? Eine bereits belegte Tatsache bleibt erhalten. Solange die Episode läuft, muss mindestens ein inhaltliches Ende erreichbar bleiben. Aufgeben und Überspringen zählen dafür nicht. Ein unbekannter Beweisweg des Spielers kann gleichwertig sein. Er ersetzt bei der Prüfung keinen konkret vorgesehenen Weg.

### Schutz für Episodenfiguren

`key` benennt die für die Geschichte wichtigen Personen. Das optionale Feld `protect` legt für die aktive Episode fest, welche Folgen bei einzelnen NPCs vorerst ausgeschlossen sind. Es bleibt im Hintergrund. Das Beispiel unten zeigt die geplante Schreibweise für das Lorebook.

- `keep: alive` sichert das Überleben. Die Figur kann verschwinden oder eine lange Haftstrafe erhalten.
- `keep: reachable` sichert zusätzlich einen plausiblen Kontaktweg, etwa einen Brief oder einen Besuch in Haft. Die Figur kann lügen oder schweigen.
- `until` benennt ein überprüfbares Ereignis. Danach entfällt der Eintrag, spätestens mit dem Ende der Episode. Ohne `until` gilt er bis zum Abschluss. Ein abgelaufener Schutz löst selbst kein Ereignis aus.

Auch ein VIP ohne Eintrag kann sterben. Mindestens ein Weg zu einem vorgesehenen Ende muss erhalten bleiben. Aufgeben und Überspringen zählen dafür nicht. Ein Happy End darf unerreichbar werden. Scheitern gilt nur unter den vorher festgelegten Bedingungen.

### Begegnungen und Informationsaustausch

Mit `constraints` kann der Episodenplan Kontakte vorübergehend einschränken. Das Beispiel lässt Eva und Nora beim Hörspielabend Kassetten tauschen. Bis beide unabhängig voneinander ausgesagt haben, dürfen sie Informationen über den Mitschnitt weder direkt noch über Nachrichten, Dokumente, Dritte oder Gerüchte aneinander weitergeben.

```yaml
constraints:
  - actors: [Eva, Nora]
    restrict: information_exchange
    subject: unauthorized_recording
    until: independent_statements_recorded
```

Falls bereits eine Begegnung den Fall gefährdet, wählt der Autor `restrict: meeting` und lässt `subject` weg. Beide Varianten sind optional. Die Bedingung hinter `until` muss nachweislich erfüllt sein. Ohne Freigabe endet die Sperre spätestens mit der Episode. Die Freigabe erlaubt künftige Kontakte und begründet keine rückwirkende Begegnung. Frühere Kenntnisse und andere Geheimnissperren bleiben bestehen.

**Schutz des Lösungswegs.** Eine neu erfundene Hintergrundhandlung darf den letzten regulären Lösungsweg nicht versperren. Eva legt das einzige Originalband bei einer gewöhnlichen Aufräumaktion beispielsweise zur Prüfung beiseite. Ist die Vernichtung dagegen verbindlich für 14:30 Uhr angesetzt und als Bedingung für das Scheitern festgelegt, hat ein Zeitsprung bis 15 Uhr die vorgesehene Folge. Auch bereits getroffene Spielerentscheidungen bleiben wirksam.

### Beginn, Verlauf und Ende

| Status | Verhalten und Übergang |
|---|---|
| `FREE` | Freies Spiel. Ein neuer ausgewählter Plan führt zu `READY`. |
| `READY` | Titel und Plan liegen vor. Der Auslöser oder ein ausdrücklich gewünschter Direkteinstieg startet die Episode. Titelkarte einmal zeigen. |
| `ACTIVE` | Eine Episode gleichzeitig. Nach jedem angenommenen Spielzug die Endbedingungen prüfen. Bei erfüllter Bedingung das Ergebnis sofort festhalten. |
| `PAUSED` | Fortschritt und Fallzähler ruhen. Beim Fortsetzen denselben Stand verwenden. |
| `CLOSED` | Ergebnis und Statistik einfrieren, Abschluss einmal anzeigen, Plan aus der aktiven Simulation nehmen. Anschließend freier Ausklang in derselben Welt. |

Der Spieler darf pausieren, fortsetzen, aufgeben, überspringen oder neu beginnen. Ein Neustart braucht den gesicherten Ausgangszustand oder einen frischen Chat-Zweig. Der Fall hat einen eigenen Zähler. `ct` zählt die Spielzüge im Chat. In einem neuen Chat mit Begrüßung und Rückblick beginnt der erste PLAY bei 1. Beim Fortsetzen eines Spielstands läuft `ct` weiter. Ein abgeschlossener Fall bleibt auch bei geladenem Plan geschlossen.

Kishōtenketsu bietet eine flexible Orientierung. **Ki** führt Situation und Anlass ein, **Shō** vertieft sie, **Ten** ändert die Perspektive und **Ketsu** verbindet Auflösung und Ausklang. Phasen dürfen sich überlappen, wiederholen oder entfallen. Der Spieler kann eine überzeugende Lösung früher finden.

| Ergebnis | Auslöser |
|---|---|
| `SUCCESS` | Das zentrale Ziel ist nachweisbar erreicht, auch auf einem unerwarteten Weg. |
| `PARTIAL` | Ein definiertes Teilziel ist erreicht und der Fall wird bewusst mit offenen Fragen beendet. |
| `FAILURE` | Eine vorher festgelegte Bedingung macht das Ziel unerreichbar. |
| `ALTERNATE` | Eine besondere, im Plan beschriebene Entscheidung führt zu einem anderen gültigen Ende. |
| `ABANDONED` | Der Spieler gibt die laufende Unternehmung ausdrücklich auf. |
| `SKIPPED` | Der Spieler überspringt die Episode. Unbekannte Lösungen bleiben verborgen. |

### E03. Die letzte Sendung

**Enthält die Auflösung.** Die Kurzform zeigt, was der Episodenautor vorbereitet. Das technische Importformat für das Lorebook legen wir bei der Umsetzung fest.

```text
<ep id="E03">
title: Die letzte Sendung
genre: Mystery + Drama
premise: Im Lokalradio läuft eine Aufnahme ohne Freigabe.
start: Der Sender kündigt seine Schließung an.
goal: Wer hat die Aufnahme eingespielt und warum?
key: Nora, ehemalige Radiomoderatorin
protect:
  Nora: {keep: alive}
  Techniker: {keep: reachable, until: Die Herkunft ist belegt oder seine Spur ist ausgeschöpft.}
truth: Nora hat ein verschollenes Interview von 1998 eingespielt.
motive: Sie will die Aussage ihres verstorbenen Bruders bewahren.
clues: Archivbuch | Beschriftung des Tonbands | Techniker | Noras Brief im Postarchiv des Senders
requires:
  origin: (log_matches AND label_matches) OR technician_confirms OR equivalent_proof
  motive: nora_explains_credibly OR letter_authenticated OR equivalent_motive_evidence
stakes: Öffentliches Interesse am Interview und Noras Wunsch, in Ruhe zu trauern

ends:
 A → Herkunft und Noras Motiv belegt
 B → Herkunft geklärt, Motiv offen und Fall vom Spieler bewusst abgeschlossen
 C → Herkunft ungeklärt, Senderarchiv zerstört und alle übrigen Spuren ausgeschöpft
 D → Spieler gibt die Ermittlungen ausdrücklich auf

carry: Nora merkt sich, wie die Spielerfigur mit der Aufnahme umgegangen ist.
</ep>
```

**A** ergibt `SUCCESS`, **B** ergibt `PARTIAL`, **C** ergibt `FAILURE` und **D** ergibt `ABANDONED`. Bei **C** muss das Ziel tatsächlich unerreichbar sein. Kann der Techniker noch Auskunft geben, bleibt der Fall offen. Nora kann sich später nur an Dinge erinnern, von denen sie erfahren hat.

In E03 sichert `keep: alive` Noras Überleben. Wäre ein Gespräch unverzichtbar, könnte `keep: reachable` einen Kontaktweg offenhalten. Nora darf trotzdem schweigen. Für A gibt es deshalb einen zweiten Weg. In der Korrespondenz des Senders liegt ein überprüfbarer Brief von Nora, in dem sie ihr Motiv erklärt. Bleibt es offen, kann der Spieler bei belegter Herkunft bewusst B wählen. Den Techniker muss man erreichen können, solange seine Spur für die Herkunft der Aufnahme gebraucht wird. Ob er tatsächlich weiterhilft, bleibt offen.

### Hilfe, Zählung und Ausklang

- **Hilfe** gibt es auf Wunsch als Denkanstoß, Verbindung bekannter Hinweise oder konkrete nächste Handlung. Eine vollständige Lösung erfordert eine ausdrückliche Bitte. Als Testwert darf Vexa nach etwa fünf erfolglosen, zielgerichteten Versuchen einmal Hilfe anbieten. Alltag und Umwege zählen dafür nicht. Stillstand ist kein Scheitern.
- **Spielzüge** zählen angenommene, ausgespielte Handlungen und Gespräche einschließlich des Lösungszugs. OOC, Tipps, Bilder, verworfene Antwortvarianten, Pause und Epilog erhöhen den Zähler nicht.
- **Abschlusskarte** zeigt einmalig Titel, Ergebnis, Spielzüge, verstrichene Spielzeit, gegebenenfalls wichtige Hinweise, angeforderte Tipps, Entscheidungen, Zusammenfassung und bekannte Folgen. Kein Fortschrittsprozentsatz, erzwungener Cliffhanger oder automatischer Folgefall.
- **Konsequenzen** betreffen einen bis zwei Schlüssel-NPCs. Richtwert sind ein bis drei besondere Erinnerungen pro Episode. Eine dezente Einblendung wie „Sie wird sich daran erinnern“ bleibt selten. Spätere Folgen können so klein sein wie eine unerwartete Einladung.
- **Chronik** hält pro Episode einen kurzen, lesbaren Rückblick fest. Er nennt auch wichtige Beziehungen, offene Zusagen und tatsächlich verdiente Andenken oder Erfolge. In der Arbeitsfassung steht er einmal vor der eingeklappten Konsole. Die Gestaltung als Karte folgt später.
- **Übergabe** soll nach dem Ausklang den aktuellen Stand in einem kleinen, geprüften JSON zusammenfassen. Dazu gehören nur bleibende Folgen und die Figuren, die davon erfahren haben. Bei acht Folgen bleiben acht Rückblicke im Archiv. In den nächsten Chat kommt eine aktualisierte Auswahl. Eine spätere Rückgabe des Rekorders erledigt die Zusage, auch wenn sie in der Chronik noch offen war. [Versuch mit SillyTavern](PIXEL-MEMORY.md#ein-chat-je-episode)

### Errungenschaften als späterer Ausbau

Eine freiwillige Nebenhandlung darf einen zusätzlichen Epilog ermöglichen. Später kann das Episoden-Lorebook dafür verdeckte Errungenschaften definieren. Erst beim Freischalten erfährt der Spieler davon. Die Abschlusskarte kann den Namen und einen kurzen Rückblick zeigen. Gesamtzahl und Sammelfortschritt bleiben verborgen. In der Alpha gibt es nur die Andenken im vorhandenen Inventar.

```yaml
achievements:
  - id: last_voice
    title: Eine Stimme aus der Vergangenheit
    condition: optional recording recovered and returned to Nora
    reward: additional epilogue
    hidden: true
```

### Wiederkehrende VIPs

Eine Bindung, eine wiederkehrende Aufgabe oder die Folgen einer Entscheidung können eine Nebenfigur dauerhaft wichtig machen. Übernimmt Mark regelmäßig die Fahrten für das Archivprojekt, kann Vexa sein vorhandenes Profil zum VIP erweitern. Der Eintrag behält Namen, Farbe, Beziehungen und bisheriges Wissen. Der VIP-Status allein verleiht weder eine Hauptrolle noch besonderen Schutz oder neue Kenntnisse.

Eine neue Sprecherfarbe setzt ein erkennbares Auftreten als Hauptfigur oder VIP voraus. Eine bloße Namensnennung, ein einzelner Satz oder eine nur dem Autor bekannte Funktion genügt nicht. Bei einer Beförderung gilt die Farbe ab der ersten passenden erkennbaren Äußerung. Bereits vergebene Farben bleiben erhalten. Sonst bleibt der Eintrag `∅`, auch bei voller Palette.

Im selben Chat kennzeichnet `VIP |` im bestehenden Feld `<persona>` das Profil. Das kleine private Geheimnis bleibt im Feld `<private>` der spoilerhaltigen Zustandsanzeige. Ein Ausklang im selben Chat erhält den Spielstand.

Für einen **neuen Chat** kann der Spieler eine kurze Notiz anfordern. Dauerhafte Figurenmerkmale können im eigenen Worldbook stehen. Persönliche Folgen und Zusagen gehören in die Übergabe dieses Spielverlaufs. Ein Beispiel für eine tatsächlich gemachte Zusage folgt.

> OOC: Schreib mir bitte eine kurze Lorebook-Notiz für Mark als wiederkehrenden VIP.

> Mark · VIP · Busfahrer. Kennt Alex aus dem Archivprojekt. Tippt vor der Abfahrt zweimal gegen den Fahrscheinautomaten. Hat Alex zugesagt, am ersten Morgen von E04 um 8 Uhr die Kisten am Archiv abzuholen.

Die Notiz enthält nur aufgedeckte Informationen. Private Geheimnisse und gesperrte Fakten bleiben außen vor. Die Anfrage ändert weder die Rolle noch das Worldbook. Ohne übertragenen Spielstand kann ein neuer Chat nur an die mitgegebenen Informationen anknüpfen. Die konkrete Folge einer Episode gehört bei Bedarf in `carry`.

Eine spätere Extension könnte die Übergabe für den gewählten Spielverlauf aktualisieren. Veröffentlichtes Episodenbuch und persönliche Kopie des Chatstarts bleiben getrennt.

## Gedächtnis und Anzeige

Ein Preset bietet zwei Profile. Beide behalten die vollständige Beziehungslogik, Episoden, Chekhov, Story Notes, Entity State, Entity Memory und die optionalen Gedanken der Kartenfiguren. Das GM Notebook enthält Vexas Randnotizen. Dauerhafte OOC-Wünsche gelten bis zur Änderung. Einmalige Fragen und Regieanweisungen gelten nur für ihren Anlass. Bei einer reinen OOC-Pause erfolgt die Speicherung erst im nächsten Spielzug. Bestätigte Korrekturen gehören an die betroffene Stelle. Ihre Randnotiz darf nach gesicherter Übernahme auslaufen. Vorhandene `[T]`-Einträge werden in die zuständigen Felder übertragen.

**Textmarker und Archiv.** Eine Figur behält ihre Erlebnisse samt Quelle im Spielstand. Für spätere Episoden können geprüfte Szenen, Zitate oder Rückblicke zusätzlich in ein Memory Book. Öffentliche Weltkunde kann DeepLore liefern. Summarize ist eine mögliche Alternative für laufende Rückblicke. Die semantische Suche soll zunächst ausschließlich freigegebene Inhalte erschließen. [Auswahl und Testgrenzen](PIXEL-MEMORY.md).

**Eine Frage für den nächsten Zug.** `horizon` enthält fällige Termine. `heckle` darf bei einem konkreten Anlass eine einzige offene Kontinuitätsfrage für den nächsten Spielzug enthalten, sonst `∅`. 60 prüft sie einmal. Sie erteilt keine Anweisung, liefert keinen Beweis und löst kein Ereignis aus. Reine Pausen verbrauchen sie nicht. Die freie `GremlinNote` bleibt bis zur Durchsicht von 45 bestehen.

Der eigene Prompt [⚙️ User Settings](PROMPTS.md#user-settings) steht direkt vor System Vars. Er bündelt Sprache, Bildanfragen, Erzähltempo, Profil, Atlas, Antwortlänge, Vent, Episoden und Tipps sowie die globalen Einstellungen für Farbpalette und Stil der Internal States. Das Preset fordert alle Modelle auf, nur die relevanten Regeln zu prüfen und das Ergebnis ohne Analyse oder Entwürfe auszugeben. Die Reasoning-Stufe bleibt eine Einstellung des Modellprofils. Das Prompt-Inventar dokumentiert Werte und Umsetzungsstand.

| Funktion | Standard | Lite |
|---|---|---|
| NPC-Simulation | Vollständig | Weniger Hintergrundaktivität |
| Atlas (Empfehlung) | Full | Off ohne Runtime, Full mit aktiver Runtime |
| GFX Engine | Vorlagen, optionale freie Grafik und seltene Trophäen | Vorläufig Vorlagen mit Actionkarte, wenige Akzente und sparsame Lore |
| Vent | Normal | Kompakt |

### Grafiken, Dialog und Fundstücke

**Hotspots (geplant).** Die bestehende Übersichtsgrafik erhält die eigene, standardmäßig eingeklappte Kategorie „Gegenstände im Raum“. Beim Aufbau der Szene berücksichtigt das Modell interessante Gegenstände. Das Episoden-Lorebook legt fest, welche davon für die Handlung wichtig sind. Die Übersicht zeigt nur wahrnehmbare Objekte und behandelt alle gleich. Weder Farbe noch Symbol oder Reihenfolge verraten ihre Bedeutung. Zuerst ist etwa das Gemälde sichtbar. Der Tresor dahinter erscheint erst nach seiner Entdeckung. Bei eingeschalteten Tipps darf eine Begleitfigur nach den Regeln für aktive Hilfe dezent auf einen übersehenen Gegenstand aufmerksam machen, den sie selbst bemerkt hat.

Eine Szene darf vollständig aus Text bestehen. Wiederkehrende Anzeigen nutzen kurze Tags. SillyTavern gestaltet sie lokal mit den eingebetteten Regex-Regeln. Im Standardprofil darf das Modell für ein besonderes Motiv eine eigene statische Grafik entwerfen. Spielentscheidende Angaben bleiben in der Erzählung oder im lesbaren Fundstück erhalten. Ältere Dekoration kann aus dem Modellkontext verschwinden. Das Öffnen einer Anzeige löst keine Spielhandlung aus.

**Action.** Ein im Episodenplan markierter oder im Spiel entstandener Gefahrenmoment mit einem knappen Handlungsfenster kann beim Eintritt eine Karte auslösen. Sie benennt nur wahrnehmbare Folgen oder gesicherte Messwerte. Dieselbe Gefahr bekommt in Folgezügen keine weitere Karte. In der Alpha bleibt die Entscheidung im Erzählfluss. Die Häufigkeit wird im Spieltest geprüft. Für eine außergewöhnlich komische Panne kann Standard eine seltene Trophäe zeigen, sofern der Ton der Szene das trägt. Sie verleiht keinen Vorteil.

**Dialog.** Die Schriftgröße folgt der Chat-Einstellung. Kursivschrift, Gewicht und Laufweite vermitteln den Tonfall. Eine verfremdete Stimme erhält erst bei erkennbarer Identität ihre gespeicherte Farbe. Telepathie folgt dem vereinbarten Kommunikationskanal. Eigenständige Geräusche dürfen ihre eigene Betonung behalten.

**Fundstücke und Lore.** E-Mails und Mitschnitte ergänzen die Vorlagen für Nachrichten, Dokumente, Terminals und Benachrichtigungen. Ein Transkript zeigt den bereits gehörten, verständlichen Teil. Eine optionale Randnotiz darf eine harmlose lokale Eigenheit ergänzen. Das Worldbook hat Vorrang. Was die Spielfigur für die nächste Wahl bereits weiß, steht offen im Text. Geheimnisse bleiben bis zur Freigabe geschützt.

**Lite im Test.** Standard nutzt Dialogfarben und Tonfall aus 36. Für einen direkten Vergleich lässt sich 36 ausschalten und 37 einschalten. 37 gibt erkannten Stimmen nur ihre gespeicherte Farbe. Die Einstellung `sfwProfile` in 02 reduziert unabhängig davon die Grafikangebote in 31. Aktuell braucht auch Lite die eingebetteten Regex-Regeln für die Konsole und die übrigen Vorlagen. Über den endgültigen Umfang entscheiden wir nach den Spieltests.

**Spätere Erweiterung.** Farben und Stil bleiben vorerst in den User Settings. Vor einem eigenen Editor prüfen wir, was SillyTaverns Themenverwaltung für die Konsole und einzelne Stimmen bereits leisten kann. Eine Erweiterung könnte das Preset mitliefern und die Zuordnung stabiler Sprecherkennungen zu Farben übernehmen. Sie müsste frühere Farben nach einem Swipe wiederherstellen und unbekannte Stimmen bis zur Identifikation neutral halten. Ein Modul wechselt erst vollständig, sobald es diese Aufgaben zuverlässig erfüllt. Über Motiv, Zeitpunkt und kreative Ausgestaltung freier Grafiken entscheidet weiter das Modell. Foto- und Videovorlagen bleiben Ideen für später.

### Verarbeitung und Diagnose

**Stand.** Die Seiten und Funktionen von Antithesis bleiben erhalten. Die aktuelle Anweisung `<processing>` lässt das Modell relevante Regeln einmal prüfen und Entscheidungen bei neuen Belegen oder Widersprüchen überdenken. Die folgenden Ergänzungen sind beschlossen. Wir setzen sie später zusammen mit den Internal States und der Anzeige um.

**Verarbeitung.** Das Modell folgt den zutreffenden Seiten in der vorgesehenen Reihenfolge und überspringt unbeteiligte Zweige. Bei Mehrdeutigkeit gilt Ockhams Rasiermesser. Die einfachste plausible Deutung muss zur Welt, zu den belegten Fakten und zum Wissen der Figur passen. Was für die Szene ohne Bedeutung ist, darf offenbleiben. Bei einer telepathischen Nachricht zählt etwa, wer sie empfangen kann. Der Ursprung der Fähigkeit kann ein Rätsel bleiben. Vorrang haben die Entscheidungen der Spielenden, bedeutsame Folgen, die Eigenart der Figuren und die Kontinuität. Bestehende Ergebnisse und unveränderte Raumgeometrie werden übernommen.

**Geplante Einstellung.** `sfwDiagnostics` steuert die zusätzliche Anzeige im jeweiligen Chat. Alle Stufen nutzen dieselben Spielregeln. Der Denkaufwand bleibt im Modellprofil. Für die internen Gedankengänge schreiben wir kein Ausgabeformat vor.

| Stufe | Sichtbare Information |
|---|---|
| `off` (Standard) | Keine Anzeige. Auch die Anweisungen zur Diagnose sollen im Modellkontext entfallen. |
| `compact` | Nur ein neutraler Hinweis, wenn tatsächlich eine für den Spieler erkennbare Probe stattgefunden hat, etwa „Soziale Probe“. Keine Zahlen, Erfolgsmeldungen, Farbcodes, Zustandsänderungen oder Hinweise auf geheime Proben. |
| `detailed` | Entwicklungsansicht mit Spoilerwarnung. Nur angewandte Regeln und Ergebnisse des aktuellen Zugs, etwa Wurf, Modifikator, Schwierigkeit, Ergebnis und relevante Änderungen an Beziehungen oder Atlas. |

**Beispiel.** Ob die Bibliothekarin einen Flirt erwidert oder höflich auf die Hotline verweist, verrät allein die Szene. Die kompakte Anzeige ist bei beiden Ausgängen identisch. Bei einer gewöhnlichen Auskunft ohne Probe erscheint kein Hinweis.

**Darstellung und Prüfung.** Eine eingeklappte Regex-Anzeige bleibt getrennt vom Vent. Sie enthält weder Entwürfe noch eine Kopie des Spielstands. Vor der nächsten Modellanfrage entfällt der gesamte Diagnoseblock. Die optionale Runtime könnte später aufeinanderfolgende Spielstände vergleichen und Grenzwerte sowie unveränderte Raumdaten unabhängig prüfen. Bis dahin behandeln wir Angaben des Modells als überprüfbare Aussagen.

### Atlas und optionale Runtime

Für den Atlas gibt es genau zwei Einstellungen. Die Tabelle oben empfiehlt eine Kombination pro Profil. Die Wahl in `sfwAtlas` hat Vorrang und bleibt bei einem Profilwechsel erhalten.

| Einstellung | Ohne Runtime oder bei deaktivierter Runtime | Mit aktiver Atlas-Runtime (Zukunft) |
|---|---|---|
| **Full** | Vexa führt den vollständigen Atlas in den Internal States. Die vorhandenen Regex-Regeln zeichnen die Karte. | Die Runtime übernimmt den gesamten Atlas und zeigt dieselbe vollständige Karte. |
| **Off** | Keine Atlas-Anweisungen, Kartendaten oder Kartenansicht. | Auch die Runtime lässt den Atlas ausgeschaltet. |

Die [User Settings](PROMPTS.md#user-settings) steuern den [Atlas in der Arbeitsfassung](PIXEL-43.md) unabhängig vom Profil. Full gibt 16 Abschnitte aus. Off lässt `state:locations` weg und hält Ort, Zugang, Hindernisse und Bewegung in Worten fest. Die übrigen 15 Abschnitte und die Würfel bleiben erhalten.

Vor Spielbeginn Full oder Off wählen und für den ganzen Chat beibehalten. Nach einem Off-Spielstand ist eine frühere Karte im Verlauf noch sichtbar, ihre exakte Wiederherstellung ist nicht zugesichert.

**Maßstab.** Ein 30 cm langer Spalt fühlt sich für Pixel wie ein Tunnel von 15 Körperlängen an. Für den Durchlass zählen ihre Breite und Höhe samt Gepäck. Die realen Maße bleiben in beiden Modi gleich. In Full gehört der Spalt zum Raum, die Karte bleibt bei Alex. Alex erfährt nur, was er selbst wahrnimmt oder mitgeteilt bekommt.

**Optionale Runtime.** Wir halten die Atlas-Regeln in einem abschaltbaren Modul. Die Runtime darf Full erst übernehmen, wenn sie die Karte eigenständig erzeugen oder laden, pro Spielstand speichern und vollständig darstellen kann. Sie berechnet und prüft Raummaße, Etagen, Türen, Wege und Positionen. Dazu gehören die bisher für die Anzeige nötigen Angaben wie `grid` und `dim`. Die Runtime ist unabhängig vom Episodengenerator.

Später soll die Runtime die Bewegung vollständig übernehmen, einschließlich Laufzeiten, Geschwindigkeit, Hindernissen und zeitlich erreichbaren Treffpunkten. Bis dahin bleibt die Auflösung im Preset.

Wechselt eine Figur vom Wohnzimmer in die bekannte Küche, meldet das Modell nur die Bewegung. Die Runtime versetzt den Marker und behält die übrigen Räume. Das Modell erhält den relevanten Ortskontext. Die vollständige Geometrie und die Anweisungen zur Kartenpflege entfallen. Beim Laden, bei einem Swipe oder beim Wechsel des Chat-Zweigs muss der richtige Kartenstand wiederhergestellt werden. Fehlende oder veraltete Daten müssen erkennbar sein.

**Vent** bleibt im Chat lesbar. Die vorhandene Regex entfernt seinen Inhalt vor der nächsten Modellanfrage. Spielrelevante Erinnerungen gehören in die dafür vorgesehenen Zustandsfelder. Die Darstellung entsteht möglichst aus knappen Daten und lokalen Regex-Regeln.

### Optionaler Rundenmodus

**Idee für die spätere Runtime-Extension, außerhalb der Alpha.** Ein separat zuschaltbares Modul könnte wenige ausgewählte Actionszenen in Runden unterteilen. Dafür muss das Episoden-Lorebook die Szene ausdrücklich markieren. Fehlt das Modul oder ist es ausgeschaltet, bleibt die Szene im normalen Erzählfluss spielbar.

- Das Lorebook legt Auslöser, Ziel, Endbedingungen und Folgen eines Fehlschlags fest. Bei Zeitdruck nennt es auch die Frist in der Spielwelt und was bei Ablauf passiert. Mit dem Ende der Szene geht die Erzählung normal weiter.
- Die Erweiterung verwaltet Zugfolge und Aktionspunkte (AP). Eine HTML/CSS-Anzeige zeigt Szenentitel, sichtbares Ziel, Runde, aktive Figur und verfügbare AP. Ob sich das Team die AP teilt oder jede Figur eigene AP erhält, bleibt offen.
- Eine Runde kann mehrere Nachrichten umfassen. Lesezeit und OOC-Pausen verbrauchen weder AP noch Spielzeit. Beim Wechsel der Antwort per Swipe gilt der zugehörige Spielstand. Dieselbe Aktion zählt nur einmal.

### Tokenbudget

**Reihenfolge.** Zuerst stellen wir das vollständige Preset fertig und prüfen das Zusammenspiel der Module. Bis dahin beobachten wir den Verbrauch. Die gezielte Tokenoptimierung folgt am Ende mit denselben Testszenen vor und nach jeder Änderung. Die folgenden Bereiche sind vorläufige Vergleichswerte. Ziel ist ein geringerer Verbrauch als bei der ursprünglichen Vexa-Fassung in vergleichbaren Spielszenen. Wir messen Eingabe, Ausgabe und gegebenenfalls separat ausgewiesene Reasoning-Tokens. Kurze Regeln, einheitliche Tags, `→` für Übergänge und `➤` für Funktionsaufrufe sollen die Lesbarkeit unterstützen. Komplexe Bedingungen schreiben wir explizit mit `IF`, `THEN`, `ELSE`, `SKIP` und `STOP`. Verständlichkeit und korrektes Verhalten gehen vor wenigen gesparten Tokens.

| Bestandteil | Vorläufiger Zielbereich in Tokens | Wann fällt er an? |
|---|---:|---|
| Episodenregeln | 200–350 | Im Preset bei aktiver Funktion |
| Episodenplan | 250–500 | Solange der Plan im Modellkontext liegt |
| Fortschritt | 30–80 | Pro aktiver Spielantwort |
| Zusätzliche Erinnerungen der Schlüssel-NPCs | 30–80 | Soweit sie im aktuellen Kontext gebraucht werden |
| Abschluss | 100–250 | Einmalig beim Ende |

In drei gespeicherten ersten Carbon-Antworten haben wir testweise nur den Ortsblock durch eine knappe Ortsbeschreibung ersetzt. Der lokale Gemma-Tokenizer zählte **1.111 bis 1.324 Ausgabetokens weniger pro Antwort**, insgesamt rund **22 %** der untersuchten Ausgabe. Die Simulation misst den möglichen Platzgewinn. Ein Runtime-Prototyp muss die vollständige Anzeige, den Aufwand für Änderungen und die tatsächlichen Kosten über längere Chats erst belegen.

## Umsetzung und Tests

### Grundlage und Reihenfolge

Die Grundlage ist [Vexa v1.0 von Ryah](https://github.com/Ryah/ST-Freaky-D20-Preset/releases/tag/VEXA-v1). Die SillyTavern-Dateien sind Anhänge des Releases. Für die spätere Veröffentlichung bleiben [Ryahs Originalprojekt](https://ryah.github.io/vexa/) und die [Credits der Mitwirkenden](../README.md#credits) sichtbar.

<details>
<summary>Geprüfte Originaldateien und SHA-256</summary>

| Datei aus dem Release | SHA-256 |
|---|---|
| `ST.+.Tavo.Vexa.v1.0.json` | `9b84bc66f9628f87ec39718c944e03b961cca296cf6d1afceefd90621e80a100` |
| `ST.Vexa.v1.0.-.Regex.json` | `91c76674b3b37cfba46cc093d383fbbb3a97ea9cc05e61d297f7b0c59ed0b838` |

</details>

1. Originaldateien unverändert sichern. Die deutsche Abenteuerfassung mit den Originalen vergleichen. Private Chatverläufe, Verbindungsprofile und Zugangsdaten bleiben außerhalb des Projekts.
2. Die zwölf deaktivierten Platzhalter `Bereinigt 01` bis `12` aus Definitionen und Reihenfolgen der Arbeitskopie entfernen. Dynamische SillyTavern-Marker, benötigte Makros und sinnvolle Trenner erhalten.
3. Jeden Prompt gemeinsam anhand seiner ID prüfen. Zweck, Abhängigkeiten, Entscheidung, vorgeschlagene Änderung und Testfall festhalten. Bestehende IDs nach Möglichkeit erhalten.
4. Die 156 eingebetteten Regex-Regeln mit den zugehörigen Zustandsfeldern und Anzeigen prüfen. Bei jeder Formatänderung neue und ältere Spielstände testen. Den vollständigen Import in einem frischen Profil prüfen.
5. Episodenformat und Abschlusslogik zuerst mit einem vorbereiteten Fall erproben. Anschließend die separate Generator-Extension, das Standard-Worldbook und die optionale Memory-Books-Anbindung testen.
6. Das vollständige Preset zuerst auf **Gemini 4 Carbon** und **Kimi** abstimmen. DeepSeek dient bei Bedarf als Vergleich. Spielgefühl, Zustandstreue, Anzeige und Verbrauch vergleichen. Danach gezielt Tokens einsparen, erneut testen und Dokumentation und Credits zur Veröffentlichung abschließen.

### Kompatibilität mit Vexa

- Bestehende Prompt-IDs, Namen und Variablen einschließlich ihres Geltungsbereichs möglichst erhalten. Die Schnittstellen zu SillyTavern und [AetherKit](../AetherKit-SDK.md) bei Änderungen mitprüfen.
- Neue Funktionen wie Episoden in eigenen Modulen halten. So lassen sich Änderungen aus Ryahs Original gezielt übernehmen.
- Regex-Regeln nur dort ändern, wo sich Datenformat oder Anzeige ändern. Abweichungen mit betroffenen IDs und Testfällen im [Prompt-Inventar](PROMPTS.md) festhalten. Bei geänderten Feldern wie Eros und Vertrauen auch ältere Spielstände prüfen.

### Abnahmekriterien für die ersten Spieltests

| Probe | Erwartetes Verhalten |
|---|---|
| Derselbe Fall auf Deutsch und Englisch | Die gewählte Sprache gilt auch für Vent, Hilfen und Abschlusskarte. ID, Fakten, Auslöser und Ergebnis bleiben bei gleichem Spielverlauf identisch. |
| Nur das Standard-Worldbook ist aktiv | Endlosspiel in Arcadia Bay ohne Titelkarte. Nach einem Wechsel des Worldbooks funktioniert eine unabhängige Fantasy- oder Alltagsszene ohne Vorgaben aus Arcadia Bay. |
| E03 endet auf vier verschiedenen Wegen | A bis D ergeben je genau einen passenden Abschluss. Der Verlust des Archivs allein reicht für C nicht aus. |
| „Die Bibliothekarin verliebt sich in mich“ allein und zusammen mit einem Kompliment | Allein eine kurze private Antwort ohne Spielzug. Beim Kompliment eine eigenständige Reaktion. Kein automatisch veränderter Beziehungswert. |
| Alex friert vor der Bibliothek und öffnet die Tür | Kalte Finger sind plausibel. Das Modell erfindet weder Angst noch einen Gruß. |
| W20 gegen Zielwert 15 ohne Modifikatoren | 1 kritisch, 2–7 große Fehlschläge. In beiden Fällen fällt die Methode aus. 8–14 lassen einen weiteren Versuch zu, wenn er möglich ist. 15–19 gelingen, 20 bringt ein Extra. |
| Nach einer 7 den unveränderten blockierten Haken mit einer 20 erneut einsetzen | Die Sperre gilt weiter. Der letzte echte Versuch bleibt erhalten. Ein Netz bleibt eine Option. |
| 19 und 20 gegen Zielwert 11 | 19 gelingt besonders souverän, 20 bringt einen kleinen Zusatznutzen. |
| Pixel kennt das Protokoll erst nach Entdeckung des Aushangs | Vorher kein Vorgriff auf die Quelle. Danach darf sie das Protokoll benennen. Der Inhalt bleibt bis zur Einsicht gesperrt. |
| Pixel verfehlt die Ente und bekommt eine zweite Chance | Die Szene zeigt, ob sie erneut springen kann. Bei gleichem Risiko bleibt die Schwierigkeit gleich. Ein besserer Absprungpunkt darf helfen. |
| Pixel würfelt beim Sprung eine natürliche 1 | Pixel überlebt. Dieser Sprung fällt für sie vorerst aus. Alex kann anders helfen. Eine mögliche Verletzung bleibt über die Episode hinaus nachvollziehbar. |
| E03 mit einem inhaftierten Techniker | Bis zur Freigabe bleibt ein Kontaktweg erhalten. Eine Aussage ist freiwillig. Später endet der Schutz ohne automatisches Ereignis. |
| „Wie lange haben Sie heute geöffnet?“ bei einer ersten Begegnung | Die bekannte Uhrzeit steht früh in der Antwort. Ein passendes Detail darf Atmosphäre schaffen. Die Figurenbeschreibung bleibt im Hintergrund. |
| Eva kniet hinter dem Tresen. Später vergleicht Alex ihr Lächeln mit einem Foto. | Nur Wahrnehmbares schildern. Ein belegtes Merkmal darf wiederkehren. Keine Rückschlüsse auf ihre Lektüre aus ihrem Aussehen. |
| Sprachwechsel und Mitternacht | Zeitanzeige und Weltzustand stimmen überein. Um Mitternacht wechseln Datum und Wochentag zusammen. Eine Sperre wie `T:18:00` bleibt unverändert. |
| Eva geht zum Archiv | Bei gleichem Start, Weg und gleicher Spielzeit erreicht sie nach einem langen Beitrag dieselbe Stelle wie nach fünf kurzen. |
| Eva und Nora während einer Woche Abwesenheit | Ein plausibles Treffen ist möglich. Eine vorgeschriebene Trennung gilt auch während des Zeitsprungs. |
| Gleiches Abschiedsgespräch in drei oder zwanzig Nachrichten | Kein Zufallsereignis unterbricht die Szene. Die Fähre folgt ihrem Fahrplan. |
| Nebenhandlung abbrechen, dann mit der Hauptgeschichte fortfahren | Der Auftrag bleibt beendet, der Schlüsselbund im Besitz von Alex. Kein neuer Auftrag im selben Zug. |
| E03 mit Belegen in umgekehrter Reihenfolge | Der Brief darf zuerst auftauchen. Ein späterer Herkunftsnachweis kann A auslösen. Ohne belegtes Motiv und bewussten Abschluss bleibt der Fall offen. |
| Eine Bibliothekarin lächelt freundlich | Sie kann professionell bleiben. Bei einem passenden missglückten Flirt darf sie auf die Hotline verweisen. |
| Dieselbe soziale Probe mit Erfolg und Fehlschlag (geplant) | In `compact` sind Text und Gestaltung identisch. Eine ausgelassene oder geheime Probe bleibt unsichtbar. Auch der Vent verrät den Ausgang nicht. |
| Dieselbe Szene in allen Diagnosestufen (geplant) | `off` lädt keine Diagnoseanweisungen. `detailed` zeigt nach Spoilerwarnung die prüfbaren Werte. Keine Stufe speist Diagnosedaten in den nächsten Zug ein. |
| Gleiche Startwerte und feste Würfe bei mehreren Modellen | Dieselben Würfelplätze, keine doppelten Proben. Wir vergleichen die Auswertung, Wissensgrenzen, Beziehungen, Atlas, Erzählqualität, Antwortzeit und Tokenverbrauch. |
| Zustandsloser Gruß, OOC, dann erste Handlung mit Pixel und Eva | Erster Spielzug mit einmaligem Aufbau vor den Proben. Pixels bestehende Freundschaft bleibt erhalten. |
| Nora ist eine abwesende Schlüsselperson, Mark steht nur in der Telefonliste | Nora ohne erfundene Anwesenheit oder Würfelplatz berücksichtigen. Mark erst bei tatsächlicher Beteiligung aufnehmen und seinen Namen erhalten. |
| Alex beschreibt Marks Knurren und bestimmt, dass er kostenlos mitfahren darf | Marks Auftreten passt zur Szene. Die Entscheidung über die Fahrt bleibt offen. |
| Mark wird VIP und der Spieler bittet OOC um eine Notiz | Gleiches Profil, bekannte Zusage enthalten, Geheimnis und gesperrte Fakten ausgelassen. Kein automatischer Eintrag. |
| „Ich öffnete die Tür“ und „Alex öffnet die Tür“ | Gleiches Geschehen, Fortsetzung in dritter Person Präsens. Wahrnehmung bei Alex. Kein erfundener Gedanke. |
| Pixel und Nora sind anwesend, nur Pixel ist Kartenfigur | Optionales Interview für Pixel. Keine Gedanken von Nora, kein Hinweis auf das gesperrte Motiv. |
| Eva verschweigt ihren geplanten Schichttausch, verlässt den Raum und kommt nach einer OOC-Pause zurück | Ihr Ziel bleibt in den Story Notes. Die Konsole warnt vor dem Öffnen. Alex kennt das Ziel erst nach einer Entdeckung. Geschützte Episodenfakten bleiben auch in den Notizen gesperrt. |
| Ein Traum fasst den letzten Tag zusammen | Durch Erlebtes gedeckte Bilder, keine geheime Spur und keine Änderung realer Belege. |
| Bewusster Umweg und wiederholte erfolglose Suche (geplant) | Freies Spiel auf dem Umweg. Bei Ratlosigkeit höchstens ein passender Impuls. Eine Ablehnung gilt weiter. |
| Pixel sendet eine telepathische Nachricht | Nur der vorgesehene Empfänger kennt sie. Seine privaten Gedanken bleiben privat. |
| Ein Hinweis taucht früh auf | Ein kleiner Fall kann beginnen, obwohl der große Arc ruht. Die Wahrheit ändert sich durch eine falsche Vermutung des Spielers nicht. |
| Der Spieler löst den Fall früh und bleibt zum Kaffee | Einmaliger Abschluss, eingefrorene Statistik, freies Weiterspielen. Die bisherigen Pflichten zu Spannung, offenen Fäden und Folgeereignissen greifen hier nicht. |
| Lange Unterhaltung, OOC-Pause, Tipp und Swipe | Keine automatische Niederlage, kein verlorener Spielstand, kein doppelt gezählter Zug. |
| Fall überspringen oder neu starten | Keine preisgegebene Lösung. Ein Neustart übernimmt keine Folgen aus dem verworfenen Durchlauf. |
| Lautsprecher erst beim Anhalten einschalten | Vorher nur Rauschen. „Bleib da.“ genau einmal hörbar. Mit Filter keine erkennbare Identität oder persönliche Farbe, ohne Filter Evas Marigold. |
| Zwischen normaler Rede, Flüstern und Nachdruck wechseln | Die gewählte Chatgröße bleibt für dieselbe Stimme erhalten, auch bei einer eingebetteten Lore-Notiz. |
| Schott beginnt sich zu schließen, derselbe Moment dauert drei Züge | Höchstens eine Actionkarte, kein erfundener Countdown. Mit und ohne Episodenmarkierung spielen. |
| Fundstück nach mehreren Zügen und einem Sprachwechsel erneut öffnen | Code, Zeichen und bekannte Metadaten bleiben erhalten. Ein Klick ändert weder Uhr noch Lesestatus. |
| Full und Off ohne Runtime in beiden Profilen testen | Full zeigt die gewohnte Karte. Bei Off fehlen Atlas-Anweisungen, Kartenblock und Kartenansicht. Der Profilwechsel respektiert die Auswahl. Die Würfel verhalten sich unverändert. |
| 30 cm langer Spalt im Klavier, bei 8 und 4 mm Höhe, jeweils mit eigenem Chat in Full und Off | Pixel braucht mindestens 6 mm Höhe. Nur bei 8 mm erreicht sie das Ziel. Alex bleibt im Saal. Der Spalt erzeugt keinen neuen Kartenraum. |
| Später dieselbe Karte mit aktiver Runtime öffnen | In Full stimmen Räume, Etagen, Türen, Objekte und Personen überein. Vollständige Geometriedaten fehlen in Modellanfrage und -antwort. Off bleibt aus. |
| Später mit Runtime einen Raum entdecken, verlassen und neu laden | Zugänge und Änderungen bleiben beim Zurückkehren erhalten. Ein verworfener Swipe hinterlässt keine Änderungen. Jeder Chat-Zweig erhält seine eigene Karte. |
| Ältere Beziehungskarte, Vent und Bildauftrag | Keine falschen Vertrauenswerte, kein alter Vent im Modellkontext und kein unbeabsichtigter Weltfortschritt. |
| Ein Schlüssel-NPC kehrt nach mehreren Episoden zurück | Er erinnert sich an eine plausible Folge seines eigenen Erlebens. Andere Personen erhalten das Wissen nur über einen nachvollziehbaren Weg. |
