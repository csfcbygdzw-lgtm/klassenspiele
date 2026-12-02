// Hier stehen alle Jackpot-Fragen. Neue Fragen einfach unten anhängen.
// frage = Text, antworten = 4 Möglichkeiten, richtig = Nummer der richtigen Antwort (0 = erste),
// erklaerung = wird gezeigt, wenn man falsch antwortet.
const FRAGEN = [
  { frage: 'Welche Winkelart ist kleiner als 90°?',
    antworten: ['Spitzer Winkel', 'Rechter Winkel', 'Stumpfer Winkel', 'Gestreckter Winkel'], richtig: 0,
    erklaerung: 'Ein spitzer Winkel ist größer als 0° und kleiner als 90°.' },
  { frage: 'Wie groß ist ein rechter Winkel?',
    antworten: ['45°', '90°', '180°', '360°'], richtig: 1,
    erklaerung: 'Ein rechter Winkel hat genau 90°, wie eine Ecke von einem Blatt Papier.' },
  { frage: 'Wie heißt ein Winkel mit 180°?',
    antworten: ['Vollwinkel', 'Spitzer Winkel', 'Gestreckter Winkel', 'Rechter Winkel'], richtig: 2,
    erklaerung: 'Bei 180° liegen die Schenkel auf einer geraden Linie: ein gestreckter Winkel.' },
  { frage: 'Ein Winkel ist 120°. Welche Art ist er?',
    antworten: ['Spitz', 'Recht', 'Stumpf', 'Gestreckt'], richtig: 2,
    erklaerung: 'Stumpfe Winkel liegen zwischen 90° und 180°. 120° gehört dazu.' },
  { frage: 'Wie groß ist ein Vollwinkel?',
    antworten: ['90°', '180°', '270°', '360°'], richtig: 3,
    erklaerung: 'Ein Vollwinkel ist eine ganze Umdrehung: 360°.' },
  { frage: 'Welcher Winkel ist spitz?',
    antworten: ['30°', '90°', '180°', '250°'], richtig: 0,
    erklaerung: 'Nur 30° ist kleiner als 90°, also spitz.' }
];
