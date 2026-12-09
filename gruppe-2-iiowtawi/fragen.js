// Hier stehen alle Fragen von "Der verwunschene Held".
// Für jedes Dungeon-Thema gibt es eine Liste mit Fragen.
// "richtig: 0" heißt: die erste Antwort ist richtig (man zählt ab 0).
// Im Spiel werden die Antworten gemischt, darum darf die richtige ruhig vorne stehen.
const fragen = {
  "Rom": [
    {
      frage: "Welche Stadt war das Zentrum des Römischen Reiches?",
      antworten: ["Rom", "Paris", "Berlin"],
      richtig: 0
    },
    {
      frage: "Welche Sprache sprachen die Römer?",
      antworten: ["Latein", "Englisch", "Chinesisch"],
      richtig: 0
    }
  ],

  "Mittelalter": [
    {
      frage: "Wozu diente eine Burg hauptsächlich?",
      antworten: ["Als befestigter Wohnort", "Als Fußballstadion", "Als Flughafen"],
      richtig: 0
    },
    {
      frage: "Was war ein Ritter?",
      antworten: ["Ein bewaffneter Krieger", "Ein Händler aus Rom", "Ein Seefahrer"],
      richtig: 0
    }
  ],

  "Frühe Neuzeit": [
    {
      frage: "Wer erfand den Buchdruck mit beweglichen Lettern?",
      antworten: ["Johannes Gutenberg", "Julius Caesar", "Sokrates"],
      richtig: 0
    },
    {
      frage: "Was geschah 1492?",
      antworten: ["Kolumbus erreichte Amerika", "Rom wurde gegründet", "Das Mittelalter begann"],
      richtig: 0
    }
  ]
};
