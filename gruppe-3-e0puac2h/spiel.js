// ===== MX Learn – Spielcode =====
// Fahrzeuge, Shop, Garage und Jackpot kommen aus eurem Schul-GPT-Spiel.
// Neu: eine echte Strecke mit Hügeln, Rampen, Münzen, Zielflagge und einer kleinen Karte.

// ----- Fahrzeuge: Preis und Werte (Tempo, Sprung, Stabilität) -----
const vehicles = [
  {id:'bike1', name:'City-Fahrrad',   type:'Fahrrad',   price:25,  speed:35,  jump:30,  stability:45},
  {id:'bike2', name:'Mountainbike',   type:'Fahrrad',   price:50,  speed:45,  jump:45,  stability:50},
  {id:'bike3', name:'BMX',            type:'Fahrrad',   price:75,  speed:50,  jump:65,  stability:40},
  {id:'ebike1',name:'E-Citybike',     type:'E-Bike',    price:100, speed:65,  jump:45,  stability:60},
  {id:'ebike2',name:'E-Mountainbike', type:'E-Bike',    price:150, speed:75,  jump:60,  stability:70},
  {id:'ebike3',name:'E-BMX',          type:'E-Bike',    price:200, speed:80,  jump:75,  stability:55},
  {id:'mx1',   name:'MX Rookie',      type:'Motocross', price:250, speed:82,  jump:78,  stability:72},
  {id:'mx2',   name:'MX Pro',         type:'Motocross', price:300, speed:90,  jump:85,  stability:78},
  {id:'mx3',   name:'MX Racer',       type:'Motocross', price:350, speed:96,  jump:90,  stability:82},
  {id:'mx4',   name:'MX Champion',    type:'Motocross', price:400, speed:100, jump:100, stability:95}
];
const TUNING_PREISE = [25, 50, 100, 150];

// ----- Spielstand: wird nur hier im Browser gespeichert (localStorage) -----
let state = null;
try { state = JSON.parse(localStorage.mxlearn || 'null'); } catch (e) {}
state = state || {coins:50, owned:['bike1'], selected:'bike1', colors:{bike1:['#e53935','#263238']}, tune:{}};

// Speichern und Münzanzeige oben aktualisieren
function store() {
  try { localStorage.mxlearn = JSON.stringify(state); } catch (e) {}
  document.getElementById('coins').textContent = state.coins;
}
// Speichern und alle Listen (Shop, Garage …) neu anzeigen
function save() { store(); render(); }
function money(n) { state.coins = Math.max(0, state.coins + n); save(); }
function v() { return vehicles.find(x => x.id === state.selected); }

// Kurze Nachricht oben einblenden (statt störender Pop-up-Fenster)
let toastTimer;
function toast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

// ----- Shop, Garage und Tuning anzeigen -----
function render() {
  document.getElementById('coins').textContent = state.coins;
  document.getElementById('currentVehicle').innerHTML = `<b>${v().name}</b> · ${v().type}<br><span class="tag">Tempo ${stat(v(),'speed')}</span><span class="tag">Sprung ${stat(v(),'jump')}</span><span class="tag">Stabilität ${stat(v(),'stability')}</span>`;
  document.getElementById('shopList').innerHTML = vehicles.map(x => {
    const own = state.owned.includes(x.id);
    return `<div class="card"><h3>${x.name}</h3><span class="tag">${x.type}</span><p>Tempo ${x.speed} · Sprung ${x.jump} · Stabilität ${x.stability}</p><button ${own?'disabled':''} onclick="buy('${x.id}')">${own?'Besitzt du':'🪙 '+x.price+' kaufen'}</button> <button onclick="selectV('${x.id}')" ${!own?'disabled':''}>Auswählen</button></div>`;
  }).join('');
  document.getElementById('garageList').innerHTML = state.owned.map(id => {
    const x = vehicles.find(y => y.id === id), c = state.colors[id] || ['#e53935','#263238'];
    return `<div class="card"><h3>${x.name}</h3><label>Hauptfarbe <input class="color" type="color" value="${c[0]}" onchange="setColor('${id}',0,this.value)"></label> <label>Details <input class="color" type="color" value="${c[1]}" onchange="setColor('${id}',1,this.value)"></label><br><button onclick="selectV('${id}')">${state.selected===id?'Ausgewählt':'Fahren mit diesem Bike'}</button></div>`;
  }).join('');
  const t = state.tune[state.selected] || 0;
  document.getElementById('tuning').innerHTML = `<p>Aktuelles Bike: <b>${v().name}</b> · Tuningstufe ${t}/4</p><p>Jede Stufe verbessert alle Werte. Das beste Tuning gibt <b>+20 %</b>.</p><button class="primary" onclick="tune()">${t>=4?'Maximales Tuning':'Tuning kaufen: '+TUNING_PREISE[t]+' 🪙'}</button>`;
}

// Wert eines Fahrzeugs mit Tuning (jede Stufe +5 %)
function stat(x, k) { return Math.round(x[k] * (1 + (state.tune[x.id] || 0) * .05)); }
function buy(id) {
  const x = vehicles.find(y => y.id === id);
  if (state.coins >= x.price) { state.coins -= x.price; state.owned.push(id); state.colors[id] = ['#e53935','#263238']; save(); toast(x.name + ' gekauft!'); }
  else toast('Du brauchst mehr Münzen.');
}
function selectV(id) { if (state.owned.includes(id)) { state.selected = id; save(); } }
function setColor(id, n, c) { state.colors[id] = state.colors[id] || ['#e53935','#263238']; state.colors[id][n] = c; save(); }
function tune() {
  const t = state.tune[state.selected] || 0;
  if (t < 4 && state.coins >= TUNING_PREISE[t]) { state.coins -= TUNING_PREISE[t]; state.tune[state.selected] = t + 1; save(); }
  else if (t < 4) toast('Nicht genug Münzen.');
}

// ----- Jackpot: 3 verschiedene Fragen aus fragen.js -----
let runde = [], qIndex = 0, score = 0;
function neuerJackpot() {
  runde = FRAGEN.slice().sort(() => Math.random() - .5).slice(0, 3); // mischen, 3 nehmen
  qIndex = 0; score = 0; quiz();
}
function quiz() {
  const box = document.getElementById('quizBox');
  if (!runde.length) return neuerJackpot();
  if (qIndex >= 3) {
    box.innerHTML = `<h3>🎉 Jackpot geschafft!</h3><p>Du hast ${score} von 3 Aufgaben richtig gelöst.</p><button class="primary" onclick="neuerJackpot()">Neuen Jackpot starten</button>`;
    return;
  }
  const q = runde[qIndex];
  box.innerHTML = `<div class="question">Aufgabe ${qIndex+1}/3: <b>${q.frage}</b></div><div class="answers">${q.antworten.map((a,i)=>`<button onclick="answer(${i})">${a}</button>`).join('')}</div><div id="feedback"></div>`;
}
function answer(i) {
  const q = runde[qIndex];
  qIndex++; // sofort weiterzählen, damit man dieselbe Frage nicht zweimal beantworten kann
  const knoepfe = document.querySelectorAll('#quizBox .answers button');
  knoepfe.forEach((b, n) => { b.disabled = true; if (n === q.richtig) b.classList.add('ok'); });
  let text;
  if (i === q.richtig) { score++; money(10); text = '✅ Richtig! +10 🪙'; }
  else { knoepfe[i].classList.add('bad'); text = `❌ Leider falsch. Richtig ist: <b>${q.antworten[q.richtig]}</b>.<br>${q.erklaerung}`; }
  document.getElementById('feedback').innerHTML = `<div class="feedback">${text}</div><button class="primary" onclick="quiz()">Weiter</button>`;
}

// =====================================================================
// ----- Die Strecke (Map): eine Liste von Punkten [x, y] -----
// Im Bild zeigt y nach UNTEN. Kleiner y-Wert = höher oben.
const BODEN = 340;           // Höhe des flachen Bodens
const P = [[0, BODEN]];
function bis(dx, y) { const l = P[P.length-1]; P.push([l[0] + dx, y]); }
function flach(laenge) { bis(laenge, BODEN); }
// Runde Hügel: viele kleine Stücke entlang einer Sinus-Kurve
function huegel(anzahl, hoehe, laenge) {
  for (let i = 0; i < anzahl; i++)
    for (let k = 1; k <= 12; k++) bis(laenge / 12, BODEN - hoehe * Math.sin(Math.PI * k / 12));
}
// Sprungrampe: schräg hoch, dann fällt sie steil ab – dort hebt man ab
function rampe(hoehe, laenge) { bis(laenge, BODEN - hoehe); bis(6, BODEN); }

// Hier wird die Strecke gebaut. Reihenfolge ändern = neue Strecke!
flach(500); huegel(3, 40, 320); flach(300); rampe(60, 220); flach(450);
huegel(2, 70, 420); flach(250); rampe(90, 260); flach(550); rampe(50, 150);
flach(200); rampe(80, 200); flach(500); huegel(4, 30, 220); flach(300);
rampe(110, 300); flach(800);
const ENDE = P[P.length-1][0];
const ZIEL = ENDE - 400;

// Wie hoch ist der Boden an Stelle x? (zwischen zwei Punkten gerade Linie)
function boden(x) {
  if (x <= 0 || x >= ENDE) return BODEN;
  let i = 1;
  while (P[i][0] < x) i++;
  const [x1, y1] = P[i-1], [x2, y2] = P[i];
  return y1 + (y2 - y1) * (x - x1) / (x2 - x1);
}
// Neigung des Bodens kurz hinter dem Rad (als Winkel)
function hang(x) { return Math.atan2(boden(x) - boden(x - 16), 16); }

// ----- Fahrphysik -----
const SCHWERKRAFT = 0.35;
const keys = {left:false, right:false, gas:false, brake:false};
let px, py, vx, vy, winkel, dreh, inLuft, trickRest, trick, ziel, muenzen;

// Werte des Fahrzeugs in Spielphysik umrechnen
function werte() {
  const x = v();
  return {
    maxTempo: 2 + stat(x, 'speed') * 0.07,                       // Höchstgeschwindigkeit
    sprung: 5 + stat(x, 'jump') * 0.05,                          // Sprungkraft
    toleranz: Math.min(1.2, 0.45 + stat(x, 'stability') * 0.01)  // wie schief man landen darf
  };
}

function neustart() {
  px = 120; py = boden(px); vx = 0; vy = 0; winkel = 0; dreh = 0;
  inLuft = false; trickRest = 0; trick = false; ziel = false;
  // Münzen auf der Strecke verteilen, manche hoch in der Luft
  muenzen = [];
  for (let x = 700; x < ZIEL; x += 380)
    muenzen.push({x, y: boden(x) - 45 - (Math.round(x / 380) % 3 === 0 ? 110 : 0), weg: false});
}

function sturz() {
  toast('💥 Sturz! Lande gerade.');
  px = Math.max(120, px - 250); py = boden(px);
  vx = 0; vy = 0; inLuft = false; winkel = hang(px); dreh = 0; trickRest = 0; trick = false;
}

// Winkel auf -180° … +180° bringen
function normal(a) { return ((a % (2*Math.PI)) + 3*Math.PI) % (2*Math.PI) - Math.PI; }

// Ein Physik-Schritt (60 Mal pro Sekunde)
function schritt() {
  if (ziel) return;
  const w = werte();
  if (!inLuft) {
    // Gas: schneller werden, aber nicht über die Höchstgeschwindigkeit (außer mit Boost)
    if (keys.gas) vx = vx < w.maxTempo ? Math.min(w.maxTempo, vx + 0.08) : vx * 0.995;
    else vx *= 0.99;                                   // ausrollen
    if (keys.brake) vx = Math.max(0, vx - 0.2);
    vx = Math.max(0, vx + Math.sin(hang(px)) * 0.12);  // bergab schneller, bergauf langsamer
    const altY = py;
    px += vx;
    const g = boden(px);
    if (g - altY > 6) {
      // Boden fällt plötzlich weg (Rampenende): abheben!
      // Hoch-Tempo kommt aus der Schräge der Rampe: steiler und schneller = höher
      inLuft = true;
      py = altY;
      vy = Math.tan(winkel) * vx;
    } else {
      py = g;
      winkel += (hang(px) - winkel) * 0.4;             // Fahrzeug passt sich dem Boden an
    }
  } else {
    // In der Luft: mit den Neigen-Knöpfen drehen
    if (keys.left) dreh -= 0.006;
    if (keys.right) dreh += 0.006;
    dreh *= 0.98;
    winkel += dreh;
    // Trick = automatischer Rückwärtssalto
    if (trickRest > 0) { const d = Math.min(0.3, trickRest); winkel -= d; trickRest -= d; }
    vy += SCHWERKRAFT;
    px += vx; py += vy;
    const g = boden(px);
    if (py >= g) {
      // Landung: ist das Fahrzeug gerade genug?
      py = g;
      if (trickRest > 0 || Math.abs(normal(winkel - hang(px))) > w.toleranz) return sturz();
      inLuft = false; vy = 0; dreh = 0; winkel = hang(px);
      if (trick) { trick = false; money(12); toast('🤸 Trick gelandet! +12 🪙'); }
    }
  }
  if (px > ENDE - 50) px = ENDE - 50;
  // Münzen einsammeln
  for (const m of muenzen)
    if (!m.weg && Math.abs(m.x - px) < 35 && Math.abs(m.y - (py - 25)) < 45) { m.weg = true; state.coins++; store(); }
  // Ziel erreicht?
  if (px >= ZIEL) { ziel = true; toast('🏁 Ziel erreicht!'); }
}

// ----- Knöpfe zum Fahren -----
// Gedrückt halten: Gas, Bremse, Neigen (mehrere Finger gleichzeitig gehen)
function halten(id, k) {
  const b = document.getElementById(id);
  b.addEventListener('pointerdown', e => { e.preventDefault(); keys[k] = true; b.classList.add('held'); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n =>
    b.addEventListener(n, () => { keys[k] = false; b.classList.remove('held'); }));
}
halten('left', 'left'); halten('right', 'right'); halten('gas', 'gas'); halten('brake', 'brake');
// Einmal tippen
function tippen(id, f) { document.getElementById(id).addEventListener('pointerdown', e => { e.preventDefault(); f(); }); }
tippen('jump', () => { if (!inLuft && !ziel) { inLuft = true; vy = -werte().sprung + Math.min(0, Math.tan(winkel) * vx); } });
tippen('boost', () => {
  if (state.coins >= 10) { money(-10); vx += 4; toast('⚡ Boost!'); } else toast('Nicht genug Münzen.');
});
tippen('trick', () => {
  if (!inLuft) toast('Tricks gehen nur in der Luft!');
  else if (trick) return;
  else if (state.coins < 5) toast('Nicht genug Münzen.');
  else { money(-5); trick = true; trickRest = 2 * Math.PI; }
});
tippen('reset', neustart);

// ----- Zeichnen -----
const c = document.getElementById('gameCanvas'), x = c.getContext('2d');
function zeichnen() {
  const w = c.width, h = c.height;
  const camX = Math.max(0, Math.min(ENDE - w, px - 250)); // Kamera folgt dem Fahrzeug
  x.fillStyle = '#87d3f5'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#ffd34e'; x.beginPath(); x.arc(760, 70, 35, 0, 7); x.fill();
  // Berge hinten bewegen sich langsamer – so wirkt es tief
  x.fillStyle = '#6fb0cf'; x.beginPath(); x.moveTo(0, h);
  for (let i = 0; i <= w; i += 20) x.lineTo(i, 250 - Math.abs(Math.sin((i + camX * 0.3) / 260)) * 90);
  x.lineTo(w, h); x.fill();
  // Boden aus den Streckenpunkten
  x.fillStyle = '#5aa34d'; x.strokeStyle = '#3d7a33'; x.lineWidth = 6;
  x.beginPath(); x.moveTo(0, boden(camX));
  for (const p of P) if (p[0] > camX && p[0] < camX + w) x.lineTo(p[0] - camX, p[1]);
  x.lineTo(w, boden(camX + w)); x.stroke(); x.lineTo(w, h); x.lineTo(0, h); x.fill();
  // Zielflagge (Schachbrettmuster)
  const fx = ZIEL - camX;
  x.fillStyle = '#333'; x.fillRect(fx, BODEN - 120, 5, 120);
  for (let r = 0; r < 3; r++) for (let s = 0; s < 5; s++) {
    x.fillStyle = (r + s) % 2 ? '#111' : '#fff'; x.fillRect(fx + 5 + s * 10, BODEN - 120 + r * 10, 10, 10);
  }
  // Münzen
  for (const m of muenzen) if (!m.weg) {
    x.fillStyle = '#ffcf33'; x.beginPath(); x.arc(m.x - camX, m.y, 12, 0, 7); x.fill();
    x.strokeStyle = '#b8860b'; x.lineWidth = 3; x.stroke();
  }
  // Fahrzeug (dreht sich mit dem Winkel)
  const farbe = state.colors[state.selected] || ['#e53935', '#263238'];
  x.save(); x.translate(px - camX, py); x.rotate(winkel);
  x.strokeStyle = farbe[1]; x.lineWidth = 5;
  x.beginPath(); x.arc(-21, -16, 15, 0, 7); x.stroke();
  x.beginPath(); x.arc(21, -16, 15, 0, 7); x.stroke();
  x.strokeStyle = farbe[0]; x.lineWidth = 6;
  x.beginPath(); x.moveTo(-21, -16); x.lineTo(-2, -42); x.lineTo(21, -16); x.moveTo(-2, -42); x.lineTo(14, -48); x.lineTo(21, -16); x.stroke();
  x.fillStyle = '#263238'; x.beginPath(); x.arc(-4, -62, 9, 0, 7); x.fill(); // Kopf mit Helm
  x.restore();
  // Anzeige
  x.fillStyle = '#fff'; x.font = 'bold 18px sans-serif';
  x.fillText('Münzen: ' + state.coins, 20, 30);
  x.fillText('Tempo: ' + Math.round(vx * 10) + ' km/h', 20, 54);
  // Karte oben rechts: ganze Strecke klein, roter Punkt = du
  const kx = w - 320, ky = 12, kb = 300, kh = 56, s = (kb - 20) / ENDE;
  x.fillStyle = 'rgba(10,17,29,.75)'; x.fillRect(kx, ky, kb, kh);
  x.strokeStyle = '#48e08a'; x.lineWidth = 2; x.beginPath();
  for (const p of P) x.lineTo(kx + 10 + p[0] * s, ky + 14 + (p[1] - (BODEN - 120)) * 0.3);
  x.stroke();
  x.fillStyle = '#fff'; x.fillRect(kx + 10 + ZIEL * s, ky + 6, 3, 40);
  x.fillStyle = '#ff4d4d'; x.beginPath(); x.arc(kx + 10 + px * s, ky + 14 + (py - (BODEN - 120)) * 0.3, 5, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.font = '12px sans-serif'; x.fillText('Karte', kx + 8, ky + kh - 4);
  if (ziel) {
    x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#ffcf33'; x.font = 'bold 44px sans-serif'; x.textAlign = 'center';
    x.fillText('🏁 Ziel erreicht!', w / 2, h / 2 - 10);
    x.font = '22px sans-serif'; x.fillStyle = '#fff'; x.fillText('Tippe auf „↻ Neustart“ für eine neue Runde', w / 2, h / 2 + 30);
    x.textAlign = 'left';
  }
}

// ----- Spielschleife: immer gleich schnell, egal wie schnell das iPad ist -----
let letzte = 0, rest = 0;
function schleife(t) {
  rest += Math.min(100, t - letzte); letzte = t;
  const fahren = document.getElementById('home').classList.contains('active');
  while (rest >= 1000 / 60) { if (fahren) schritt(); rest -= 1000 / 60; }
  zeichnen();
  requestAnimationFrame(schleife);
}

// ----- Reiter oben (Fahren, Garage, Shop, Jackpot) -----
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('.tabs button').forEach(z => z.classList.remove('active'));
  b.classList.add('active');
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(b.dataset.page).classList.add('active');
  if (b.dataset.page === 'quiz') quiz();
});

neustart(); render(); requestAnimationFrame(schleife);
