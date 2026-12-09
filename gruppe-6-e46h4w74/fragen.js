// Fragen für „Blick Schule – Brüche lernen“.
// Jede Welt hat 5 eigene Fragen. Von Welt zu Welt wird es schwerer.
// q = Frage, a = Antworten, c = Nummer der richtigen Antwort (0 = erste),
// e = kurze Erklärung, die man bei einer falschen Antwort sieht.
// Im Spiel werden die Antworten gemischt, darum darf die richtige hier vorne stehen.
const fragen = [
  // 🌳 Wald – gleiche Nenner (leicht)
  [
    {q:'1/5 + 2/5 = ?', a:['3/5','3/10','2/5','3/25'], c:0, e:'Gleicher Nenner: nur die Zähler addieren. 1 + 2 = 3, also 3/5.'},
    {q:'5/7 − 2/7 = ?', a:['3/7','3/14','2/7','7/14'], c:0, e:'Gleicher Nenner: nur die Zähler abziehen. 5 − 2 = 3, also 3/7.'},
    {q:'Was ist größer: 3/8 oder 5/8?', a:['5/8','3/8','beide gleich'], c:0, e:'Bei gleichem Nenner ist der Bruch mit dem größeren Zähler größer.'},
    {q:'2/9 + 4/9 = ?', a:['6/9','6/18','8/9','4/9'], c:0, e:'Zähler addieren: 2 + 4 = 6. Der Nenner bleibt 9, also 6/9.'},
    {q:'Kürze 4/8 so weit wie möglich.', a:['1/2','1/4','2/8','4/2'], c:0, e:'Zähler und Nenner durch 4 teilen: 4 : 4 = 1 und 8 : 4 = 2, also 1/2.'}
  ],
  // 🏘️ Dorf – erweitern, kürzen, vergleichen
  [
    {q:'Erweitere 2/3 mit 4.', a:['8/12','6/7','8/3','2/12'], c:0, e:'Zähler und Nenner mal 4: 2 · 4 = 8 und 3 · 4 = 12, also 8/12.'},
    {q:'Kürze 6/9 so weit wie möglich.', a:['2/3','3/6','1/3','6/3'], c:0, e:'Zähler und Nenner durch 3 teilen: 6 : 3 = 2 und 9 : 3 = 3, also 2/3.'},
    {q:'3/4 = ?/12  Welche Zahl fehlt?', a:['9','3','6','12'], c:0, e:'Der Nenner wird mal 3 genommen (4 · 3 = 12), also auch der Zähler: 3 · 3 = 9.'},
    {q:'Was ist größer: 2/3 oder 3/5?', a:['2/3','3/5','beide gleich'], c:0, e:'Auf den Nenner 15 bringen: 2/3 = 10/15 und 3/5 = 9/15. 10/15 ist größer.'},
    {q:'Kürze 12/18 so weit wie möglich.', a:['2/3','3/4','1/3','6/12'], c:0, e:'Zähler und Nenner durch 6 teilen: 12 : 6 = 2 und 18 : 6 = 3, also 2/3.'}
  ],
  // 🏫 Schule – verschiedene Nenner addieren und subtrahieren
  [
    {q:'1/2 + 1/4 = ?', a:['3/4','2/6','1/8','4/6'], c:0, e:'Erst auf gleichen Nenner bringen: 1/2 = 2/4. Dann 2/4 + 1/4 = 3/4.'},
    {q:'3/4 − 1/4 = ?', a:['1/2','1/3','3/8','1/4'], c:0, e:'Gleicher Nenner: 3/4 − 1/4 = 2/4. Gekürzt durch 2 ergibt das 1/2.'},
    {q:'1/3 + 1/6 = ?', a:['1/2','2/9','2/6','1/6'], c:0, e:'Erst auf gleichen Nenner bringen: 1/3 = 2/6. Dann 2/6 + 1/6 = 3/6 = 1/2.'},
    {q:'5/6 − 1/3 = ?', a:['1/2','4/3','2/3','5/3'], c:0, e:'Erst auf gleichen Nenner bringen: 1/3 = 2/6. Dann 5/6 − 2/6 = 3/6 = 1/2.'},
    {q:'2/5 + 1/10 = ?', a:['1/2','3/15','3/10','2/15'], c:0, e:'Erst auf gleichen Nenner bringen: 2/5 = 4/10. Dann 4/10 + 1/10 = 5/10 = 1/2.'}
  ],
  // 🕳️ Höhle – multiplizieren und Bruchteile von Zahlen
  [
    {q:'1/2 · 3/5 = ?', a:['3/10','4/7','3/5','1/10'], c:0, e:'Zähler mal Zähler (1 · 3 = 3) und Nenner mal Nenner (2 · 5 = 10), also 3/10.'},
    {q:'2/3 · 3/4 = ?', a:['1/2','5/7','6/7','8/9'], c:0, e:'2 · 3 = 6 und 3 · 4 = 12. Also 6/12, gekürzt 1/2.'},
    {q:'Wie viel sind 3/4 von 20?', a:['15','5','12','16'], c:0, e:'Erst durch den Nenner teilen: 20 : 4 = 5. Dann mal den Zähler: 5 · 3 = 15.'},
    {q:'3 · 2/7 = ?', a:['6/7','6/21','5/7','2/21'], c:0, e:'Eine ganze Zahl nimmt man nur mit dem Zähler mal: 3 · 2 = 6, also 6/7.'},
    {q:'Wie viel sind 2/5 von 30?', a:['12','6','15','10'], c:0, e:'Erst 30 : 5 = 6. Dann 6 · 2 = 12.'}
  ],
  // 🌋 Lava-Welt – dividieren und gemischte Zahlen (schwer)
  [
    {q:'1/2 : 1/4 = ?', a:['2','1/8','1/2','4'], c:0, e:'Durch einen Bruch teilen heißt: mit dem Kehrwert malnehmen. 1/2 · 4/1 = 4/2 = 2.'},
    {q:'3/4 : 3 = ?', a:['1/4','9/4','1','3/7'], c:0, e:'Durch 3 teilen heißt: Nenner mal 3. 3/12, gekürzt 1/4.'},
    {q:'Schreibe 7/4 als gemischte Zahl.', a:['1 3/4','1 4/7','7 1/4','3 1/4'], c:0, e:'7 : 4 = 1 Rest 3. Also 1 Ganzes und 3/4, also 1 3/4.'},
    {q:'1 1/2 + 2/3 = ?', a:['2 1/6','1 3/5','2 1/3','1 5/6'], c:0, e:'1 1/2 = 9/6 und 2/3 = 4/6. 9/6 + 4/6 = 13/6 = 2 1/6.'},
    {q:'2 1/3 − 3/4 = ?', a:['1 7/12','1 5/12','2 5/12','1 2/3'], c:0, e:'2 1/3 = 28/12 und 3/4 = 9/12. 28/12 − 9/12 = 19/12 = 1 7/12.'}
  ]
];
