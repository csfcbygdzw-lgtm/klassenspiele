// Fragen für die Flaggen-Enten in Entenland.
// Jede Frage wird mit Zufallszahlen neu gebaut, damit es nicht langweilig wird.
// Es gibt 3 Arten: Ergänzung zu 90°, Nebenwinkel (180°) und Winkelsumme im Dreieck (180°).
function neueFrage() {
  const R = Math.random;
  const art = Math.floor(R() * 3);
  const a = 10 + 5 * Math.floor(R() * 12);   // 10°, 15°, … 65°
  const b = 15 + 5 * Math.floor(R() * 10);   // 15°, 20°, … 60°
  if (art === 0) return {
    frage: `Zwei Winkel ergeben zusammen 90°. Einer ist ${a}°. Wie groß ist der andere?`,
    loesung: 90 - a,
    erklaerung: `Zusammen 90°, also rechnest du 90° − ${a}° = ${90 - a}°.`
  };
  if (art === 1) return {
    frage: `Zwei Nebenwinkel liegen auf einer Geraden (zusammen 180°). Einer ist ${a}°. Wie groß ist der andere?`,
    loesung: 180 - a,
    erklaerung: `Nebenwinkel ergeben zusammen 180°: 180° − ${a}° = ${180 - a}°.`
  };
  return {
    frage: `Ein Dreieck hat die Winkel ${a}° und ${b}°. Wie groß ist der dritte Winkel?`,
    loesung: 180 - a - b,
    erklaerung: `Im Dreieck ergeben alle Winkel zusammen 180°: 180° − ${a}° − ${b}° = ${180 - a - b}°.`
  };
}
