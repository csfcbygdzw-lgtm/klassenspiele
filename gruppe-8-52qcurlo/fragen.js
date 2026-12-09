// fragen.js – Hier entstehen die Winkel-Aufgaben für Turbo Learning Racing.
// Jede Aufgabe wird zufällig neu gebaut. Ergebnis: {q: Frage, a: richtige Antwort,
// o: Antwortknöpfe (gemischt), svg: Bild vom Winkel oder '', e: Erklärung bei Fehler}

// Liste zufällig mischen
const sh = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

function angleQ() {
  const R = a => a[Math.floor(Math.random() * a.length)];          // zufälliges Element
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); // zufällige Zahl von a bis b
  const t = r(0, 6);                                                // welcher Aufgabentyp?
  let q, ans, e, svg = '';

  // Zeichnet einen Winkel mit a Grad (gelbe Schenkel, türkiser Bogen)
  const ang = a => {
    const d = a * Math.PI / 180;
    return `<svg width="190" height="70" viewBox="0 0 190 70" style="display:block;margin:6px 0"><path d="M95 60H185M95 60L${(95 + 80 * Math.cos(d)).toFixed(1)} ${(60 - 80 * Math.sin(d)).toFixed(1)}" stroke="#ffc933" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M125 60A30 30 0 0 0 ${(95 + 30 * Math.cos(d)).toFixed(1)} ${(60 - 30 * Math.sin(d)).toFixed(1)}" stroke="#20d6c7" stroke-width="3" fill="none"/></svg>`;
  };

  // Typ 4: Winkelart erkennen (Antwort ist ein Wort, keine Zahl)
  if (t == 4) {
    const x = R([30, 45, 60, 90, 110, 135, 180, 220, 270]);
    const N = ['spitz', 'rechtwinklig', 'stumpf', 'gestreckt', 'überstumpf'];
    const a = x < 90 ? N[0] : x == 90 ? N[1] : x < 180 ? N[2] : x == 180 ? N[3] : N[4];
    return {
      q: `Was für ein Winkel ist ${x}°?`, a,
      o: sh([a, ...sh(N.filter(n => n != a)).slice(0, 2)]),
      svg: x <= 180 ? ang(x) : '',
      e: 'Spitz: unter 90° · rechtwinklig: genau 90° · stumpf: zwischen 90° und 180° · gestreckt: genau 180° · überstumpf: über 180°.'
    };
  }

  if (t == 0) {        // Winkelsumme im Dreieck
    const a = r(30, 80), b = r(30, 80);
    q = `In einem Dreieck ist α = ${a}° und β = ${b}°. Wie groß ist γ?`;
    ans = 180 - a - b;
    e = `Im Dreieck sind alle Winkel zusammen 180°: 180° − ${a}° − ${b}° = ${ans}°.`;
  } else if (t == 1) { // Ergänzung zu 90°
    const x = r(10, 80);
    q = `Zwei Winkel ergänzen sich zu 90°. Einer ist ${x}°. Wie groß ist der andere?`;
    ans = 90 - x;
    e = `90° − ${x}° = ${ans}°.`;
  } else if (t == 2) { // Nebenwinkel
    const x = 5 * r(4, 32);
    q = `Wie groß ist der Nebenwinkel von ${x}°?`;
    ans = 180 - x; svg = ang(x);
    e = `Nebenwinkel ergeben zusammen 180°: 180° − ${x}° = ${ans}°.`;
  } else if (t == 3) { // Winkelsumme im Viereck
    const a = r(70, 110), b = r(70, 110), c = r(70, 110);
    q = `Im Viereck sind drei Winkel ${a}°, ${b}° und ${c}°. Wie groß ist der vierte?`;
    ans = 360 - a - b - c;
    e = `Im Viereck sind alle Winkel zusammen 360°: 360° − ${a}° − ${b}° − ${c}° = ${ans}°.`;
  } else if (t == 5) { // Basiswinkel im gleichschenkligen Dreieck
    const s = R([20, 40, 50, 80, 100, 120]);
    q = `Gleichschenkliges Dreieck: Der Winkel an der Spitze ist ${s}°. Wie groß ist ein Basiswinkel?`;
    ans = (180 - s) / 2;
    e = `Die beiden Basiswinkel sind gleich groß: (180° − ${s}°) : 2 = ${ans}°.`;
  } else {             // Scheitelwinkel
    const x = r(20, 160);
    q = `Zwei Geraden schneiden sich. Ein Winkel ist ${x}°. Wie groß ist der Scheitelwinkel?`;
    ans = x;
    e = `Scheitelwinkel liegen sich gegenüber und sind gleich groß: ${x}°.`;
  }

  // Zwei falsche Antworten: größer als 0, nicht gleich der richtigen, keine doppelt
  const w = sh([ans + 10, ans - 10, ans + 5, ans - 5, 180 - ans, ans * 2, 90 - ans]
    .filter((v, i, A) => v > 0 && v != ans && A.indexOf(v) == i)).slice(0, 2);
  return { q, a: ans + '°', o: sh([ans + '°', ...w.map(v => v + '°')]), svg, e };
}
