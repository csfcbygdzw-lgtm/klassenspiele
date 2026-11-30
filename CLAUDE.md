# Klassenspiele – Regeln für Claude

Dieses Repository enthält Browserspiele, die Schülergruppen einer Klasse bauen.
Die Seite läuft über GitHub Pages: https://csfcbygdzw-lgtm.github.io/klassenspiele/
Gespielt wird vor allem auf **iPads** (Safari, Touch).

## Aufbau

- `index.html` – neutrale Startseite **ohne Links** zu den Spielen. Hier keine Spiele verlinken.
- `gemeinsam/stil.css` – gemeinsamer Stil für Startseite, Platzhalter und QR-Seiten.
- `gemeinsam/qrcode.js` – QR-Code-Bibliothek (qrcode-generator 1.4.4, MIT, Kazuhiko Arase). Nicht ändern.
- `gemeinsam/qr-seite.js` – Logik der QR-Seiten.
- Ein Projektordner pro Gruppe, mit schwer erratbarem Namen:
  `gruppe-1-8v41fl7n/`, `gruppe-2-iiowtawi/`, `gruppe-3-e0puac2h/`, `gruppe-4-wnwvvg8j/`, `gruppe-5-f3og9847/`.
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
