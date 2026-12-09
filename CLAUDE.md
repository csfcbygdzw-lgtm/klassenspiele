# Klassenspiele – Regeln für Claude

Dieses Repository enthält Browserspiele, die Schülergruppen einer Klasse bauen.
Die Seite läuft über GitHub Pages: https://csfcbygdzw-lgtm.github.io/klassenspiele/
Gespielt wird vor allem auf **iPads** (Safari, Touch).

## Lern-Apps: Wer macht was?

Jedes Spiel ist eine **Lern-App**: Man kommt nur weiter, wenn man Fragen zum Unterrichtsstoff richtig beantwortet.

**Die Schüler entscheiden das Spielprinzip.** Sie legen fest, worum es geht, was wann passiert,
wie man weiterkommt, gewinnt oder verliert und wann eine Frage auftaucht.
Claude setzt ihre Ideen um und fragt nach, wenn etwas unklar ist. Claude erfindet kein eigenes
Spielprinzip, sondern macht höchstens Vorschläge, wenn die Gruppe nicht weiterkommt.

**Claude macht die Fragen.** Die Schüler geben den Stoff als Foto eines Arbeitsblatts, als Text oder als
Thema in den Chat. Claude macht daraus Fragen und wählt passende Quizarten, zum Beispiel:
Multiple Choice, Richtig/Falsch, Lückentext, Zuordnen, Reihenfolge, Zahl eingeben, Bild antippen.
- Nur Fragen zu dem, was im gegebenen Material steht. Nichts dazuerfinden.
- Fachlich korrekt und altersgerecht. Falsche Antwortmöglichkeiten sollen plausibel, aber eindeutig falsch sein.
- Nach dem Erstellen alle Fragen mit Lösungen im Chat zeigen, damit die Gruppe sie prüft
  (Claude kann sich beim Lesen von Fotos irren).
- Bei falscher Antwort eine kurze Erklärung zeigen, damit man daraus lernt.
- Fragen in einer eigenen Datei im Gruppenordner ablegen (`fragen.js`), getrennt vom Spielcode,
  damit man sie später leicht ändern oder ergänzen kann.

**Fotos von Arbeitsblättern nur als Vorlage verwenden, nie ins Repository legen.**
Das Repository ist öffentlich und Verlagsmaterial ist urheberrechtlich geschützt.
Fragen immer als Text in die App schreiben, keine eingescannten Arbeitsblätter einbauen.

## Aufbau

- `index.html` – neutrale Startseite **ohne Links** zu den Spielen. Hier keine Spiele verlinken.
- `gemeinsam/stil.css` – gemeinsamer Stil für Startseite, Platzhalter und QR-Seiten.
- `gemeinsam/qrcode.js` – QR-Code-Bibliothek (qrcode-generator 1.4.4, MIT, Kazuhiko Arase). Nicht ändern.
- `gemeinsam/qr-seite.js` – Logik der QR-Seiten.
- Ein Projektordner pro Gruppe, mit schwer erratbarem Namen:
  `gruppe-1-8v41fl7n/`, `gruppe-2-iiowtawi/`, `gruppe-3-e0puac2h/`, `gruppe-4-wnwvvg8j/`, `gruppe-5-f3og9847/`,
  `gruppe-6-e46h4w74/`, `gruppe-7-26lml7us/`, `gruppe-8-52qcurlo/`.
  Einstieg ist `index.html`, der QR-Code für genau dieses Spiel kommt aus `qr.html` im selben Ordner.

## Zugriff nur auf das eigene Spiel

Jede Gruppe teilt nur den QR-Code ihres eigenen Spiels. Damit man von dort nicht zu den anderen kommt:
- **Niemals** auf andere Gruppenordner oder auf die Startseite verlinken.
- Ordner **nicht umbenennen**, sonst funktionieren gedruckte QR-Codes nicht mehr.
- `qr.html` und `<meta name="robots" content="noindex">` in jeder Seite behalten.
- Wichtig: Das ist Schutz durch versteckte Adressen, kein Passwortschutz. Das Repository ist öffentlich.
  Darum gilt Regel 4 (keine persönlichen Daten) besonders streng.

## Regeln

1. **Nur im eigenen Ordner arbeiten.** Wer für Gruppe 3 arbeitet, ändert nur `gruppe-3-e0puac2h/`.
   Dateien außerhalb (Startseite, `gemeinsam/`) nicht ändern.
2. **Reines HTML, CSS und JavaScript.** Kein Build-Schritt, kein npm, keine Frameworks.
   Alles muss direkt aus dem Ordner auf GitHub Pages laufen.
3. **Keine externen Dienste.** Keine Tracker, keine Werbung, keine Logins, kein Laden von Skripten
   oder Schriften von fremden Servern. Bilder und Töne liegen im eigenen Ordner.
4. **Keine persönlichen Daten.** Keine echten Namen, Fotos, Adressen oder Kontaktdaten von Schülern.
   Highscores höchstens mit Spitznamen und nur lokal im Browser (`localStorage`).
5. **iPad-tauglich.** Steuerung per Touch (große Knöpfe, mind. 44 px), passt quer und hoch,
   keine Abhängigkeit von Tastatur oder Maus-Hover.
6. **Kein Zurück-Knopf zur Startseite** und keine Links zu anderen Gruppen (siehe oben).
7. **Deutsch und kindgerecht.** Texte im Spiel auf Deutsch, Inhalte altersgerecht.
8. **Erklären statt nur machen.** Die Schüler sollen verstehen, was der Code tut:
   Code mit kurzen deutschen Kommentaren versehen und Änderungen in einfachen Worten erklären.

## Neues Spiel in einem Gruppenordner

- `index.html` im Gruppenordner ersetzen, eigene Dateien (`spiel.js`, `stil.css`, `bilder/`) im selben Ordner.
- `qr.html` nicht löschen. Den QR-Code erzeugt man, indem man die Adresse des Spiels + `qr.html` öffnet.
