// Hier stehen alle Fragen des Spiels.
// Jede Frage hat: den Fragetext, die Antworten, die Nummer der richtigen Antwort
// (gezählt ab 0!) und eine kurze Erklärung, die bei einer falschen Antwort erscheint.
// Neue Frage? Einfach einen weiteren Block { ... } dazuschreiben.
const fragen = [
  {
    frage: "Was solltest du mit persönlichen Daten im Internet machen?",
    antworten: [
      "Sie vorsichtig behandeln",
      "Sie allen Menschen geben",
      "Sie im Internet veröffentlichen"
    ],
    richtig: 0,
    erklaerung: "Persönliche Daten wie Adresse oder Telefonnummer gehören nur dir. Gib sie nicht einfach weiter."
  },
  {
    frage: "Was ist ein sicheres Passwort?",
    antworten: [
      "1234",
      "Ein langes Passwort mit verschiedenen Zeichen",
      "Der eigene Vorname"
    ],
    richtig: 1,
    erklaerung: "Kurze Zahlen oder dein Name sind leicht zu erraten. Lang und gemischt ist sicherer."
  },
  {
    frage: "Was solltest du bei einer falschen Nachricht tun?",
    antworten: [
      "Sie sofort weiterleiten",
      "Sie prüfen und nicht einfach glauben",
      "Sie ohne Prüfung veröffentlichen"
    ],
    richtig: 1,
    erklaerung: "Nicht alles im Internet stimmt. Erst prüfen, dann glauben oder teilen."
  }
];
