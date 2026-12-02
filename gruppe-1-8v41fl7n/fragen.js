// Alle Quizfragen von ETNA QUEST.
// Aufbau einer Frage:
//   q   = die Frage
//   a   = die Antworten (A, B, C)
//   c   = Nummer der richtigen Antwort (0 = A, 1 = B, 2 = C)
//   why = Erklärung, die nach dem Antworten angezeigt wird
// Neue Fragen einfach in die passende Liste schreiben.
const FRAGEN = {
  // Prüfung bei Mia: Schildvulkane
  mia: [
    {q:'Welche Form hat ein typischer Schildvulkan?',a:['Breit und flach mit sanften Hängen','Sehr steil und kegelförmig','Eine tiefe, runde Mulde'],c:0,why:'Schildvulkane sind breit und flach. Dünnflüssige Lava kann weit fließen und bildet sanfte Hänge.'},
    {q:'Welche Lava passt typisch zu einem Schildvulkan?',a:['Sehr zähflüssige Lava','Dünnflüssige, basaltische Lava','Nur kalte Asche'],c:1,why:'Dünnflüssige basaltische Lava fließt weit und baut den flachen Schild auf.'},
    {q:'Wo findet man als bekanntes Beispiel einen Schildvulkan?',a:['Hawaii','Alpen','Norddeutsche Tiefebene'],c:0,why:'Die Hawaii-Inseln besitzen bekannte Schildvulkane, etwa Mauna Loa.'}
  ],
  // Prüfung bei Leo: Schichtvulkane
  leo: [
    {q:'Woraus besteht ein Schichtvulkan hauptsächlich?',a:['Nur aus einer einzigen Lavaschicht','Aus wechselnden Schichten aus Lava und Lockermaterial','Aus reinem Eis'],c:1,why:'Bei Schichtvulkanen wechseln sich erkaltete Lavaströme und Lockermaterial wie Asche ab.'},
    {q:'Wie sind die Flanken eines typischen Schichtvulkans?',a:['Eher steil','Fast vollkommen flach','Unter Wasser immer unsichtbar'],c:0,why:'Zähere Lava und Lockermaterial bauen häufig einen relativ steilen Kegel auf.'},
    {q:'Zu welchem Vulkantyp gehört der Ätna?',a:['Schildvulkan','Schichtvulkan','Schlackenkegel'],c:1,why:'Der Ätna wird als komplexer Schichtvulkan eingeordnet.'}
  ],
  // Expertenprüfung beim Professor: der Ätna
  prof: [
    {q:'Auf welcher italienischen Insel liegt der Ätna?',a:['Sardinien','Sizilien','Elba'],c:1,why:'Der Ätna liegt an der Ostküste Siziliens.'},
    {q:'An welchem Meer liegt die Ostküste Siziliens?',a:['Ionisches Meer','Ostsee','Kaspisches Meer'],c:0,why:'Die Ostküste Siziliens grenzt an das Ionische Meer.'},
    {q:'Warum sind Vulkanböden oft gut für die Landwirtschaft?',a:['Weil sie immer trocken sind','Weil verwittertes vulkanisches Material mineralreiche Böden bilden kann','Weil dort kein Regen fällt'],c:1,why:'Verwittertes vulkanisches Material kann viele Mineralstoffe enthalten und fruchtbare Böden bilden.'},
    {q:'Welche Gefahr kann bei einem explosiven Ausbruch entstehen?',a:['Ascheregen','Schneesturm aus Salzwasser','Erdbeben auf jedem Kontinent'],c:0,why:'Bei explosiven Ausbrüchen können Asche und Gesteinsfragmente ausgeworfen werden.'}
  ]
};
