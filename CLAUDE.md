# Klassenspiele – Regeln für Claude

Dieses Repository enthält Browserspiele, die Schülergruppen einer Klasse bauen.
Die Seite läuft über GitHub Pages: https://csfcbygdzw-lgtm.github.io/klassenspiele/
Gespielt wird vor allem auf **iPads** (Safari, Touch).

## Aufbau

- `index.html` – Übersichtsseite mit allen Spielen. Titel/Symbol einer Gruppe stehen in der Liste `GRUPPEN`.
- `gemeinsam/stil.css` – gemeinsamer Stil für Übersicht und Platzhalter.
- `gruppe-1/` bis `gruppe-5/` – je ein Projektordner pro Gruppe. Einstieg ist immer `gruppe-X/index.html`.

## Regeln

1. **Nur im eigenen Ordner arbeiten.** Wer für Gruppe 3 arbeitet, ändert nur `gruppe-3/`.
   Einzige Ausnahme: den eigenen Eintrag (Titel, Spielname, Symbol) in `index.html` anpassen.
2. **Reines HTML, CSS und JavaScript.** Kein Build-Schritt, kein npm, keine Frameworks.
   Alles muss direkt aus dem Ordner auf GitHub Pages laufen.
3. **Keine externen Dienste.** Keine Tracker, keine Werbung, keine Logins, kein Laden von Skripten
   oder Schriften von fremden Servern. Bilder und Töne liegen im eigenen Ordner.
4. **Keine persönlichen Daten.** Keine echten Namen, Fotos, Adressen oder Kontaktdaten von Schülern.
   Highscores höchstens mit Spitznamen und nur lokal im Browser (`localStorage`).
5. **iPad-tauglich.** Steuerung per Touch (große Knöpfe, mind. 44 px), passt quer und hoch,
   keine Abhängigkeit von Tastatur oder Maus-Hover.
6. **Jede Spielseite hat einen Zurück-Knopf** zur Übersicht (`../`).
7. **Deutsch und kindgerecht.** Texte im Spiel auf Deutsch, Inhalte altersgerecht.
8. **Erklären statt nur machen.** Die Schüler sollen verstehen, was der Code tut:
   Code mit kurzen deutschen Kommentaren versehen und Änderungen in einfachen Worten erklären.

## Neues Spiel in einem Gruppenordner

- `gruppe-X/index.html` ersetzen, eigene Dateien (`spiel.js`, `stil.css`, `bilder/`) im selben Ordner.
- Danach in `index.html` den Eintrag der Gruppe anpassen (`spiel: "Name des Spiels"`).
