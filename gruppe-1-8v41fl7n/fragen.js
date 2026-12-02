// Alle Quizfragen von ETNA QUEST.
// Aufbau einer Frage:
//   q     = die Frage
//   a     = die Antworten (werden im Spiel jedes Mal neu gemischt)
//   c     = Nummer der richtigen Antwort in dieser Liste (0 = erste, 1 = zweite, 2 = dritte)
//   why   = Erklärung, die nach dem Antworten angezeigt wird
//   stufe = Schwierigkeit (1 = Grundlagen, 2 = Fortgeschritten, 3 = Experten)
// Jede richtige Antwort bringt 10 XP.
// Neue Fragen einfach in die passende Liste schreiben.
const FRAGEN = {
  // ===== KAPITEL 1: VULKANE & ÄTNA =====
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
  ],

  // ===== KAPITEL 2: ERDBEBEN & TSUNAMIS (40 Fragen) =====
  erde: {
    // Quest 1 – Die bewegliche Erde (Stufe 1)
    platten: [
      {stufe:1,q:'Was ist ein Erdbeben?',a:['Eine Erschütterung des Bodens, weil sich Gestein im Untergrund plötzlich bewegt','Ein starker Sturm über dem Meer','Ein Ausbruch von Lava aus einem Vulkan'],c:0,why:'Bei einem Erdbeben bebt der Boden, weil sich Gestein in der Tiefe plötzlich ruckartig bewegt und dabei Energie frei wird.'},
      {stufe:1,q:'Was sind tektonische Platten?',a:['Riesige Stücke der äußeren Gesteinshülle der Erde','Flache Steine am Strand','Wolkenschichten in der Luft'],c:0,why:'Die feste äußere Hülle der Erde (Erdkruste und oberster Erdmantel) ist in große Platten zerbrochen.'},
      {stufe:1,q:'Wie schnell bewegen sich tektonische Platten ungefähr?',a:['Einige Zentimeter pro Jahr','Mehrere Meter pro Tag','Überhaupt nicht'],c:0,why:'Platten wandern nur wenige Zentimeter im Jahr – etwa so schnell, wie deine Fingernägel wachsen.'},
      {stufe:1,q:'Was ist eine Plattengrenze?',a:['Die Stelle, an der zwei Platten aneinandergrenzen','Die Grenze zwischen zwei Ländern','Der tiefste Punkt im Ozean'],c:0,why:'An Plattengrenzen treffen zwei Platten aufeinander. Dort reiben, drücken oder ziehen sie aneinander.'},
      {stufe:1,q:'Wo gibt es die meisten Erdbeben?',a:['An den Plattengrenzen','Genau in der Mitte großer Platten','Nur in Wüsten'],c:0,why:'Weil sich die Platten dort gegeneinander bewegen, entsteht an Plattengrenzen besonders viel Spannung.'}
    ],
    // Quest 2 – Unter der Oberfläche (Stufe 1)
    entstehung: [
      {stufe:1,q:'Wie entsteht ein Erdbeben?',a:['Platten verhaken sich, Spannung baut sich auf und löst sich plötzlich','Es regnet sehr lange sehr stark','Der Mond stößt gegen die Erde'],c:0,why:'Die Platten wollen sich weiterbewegen, bleiben aber hängen. Wird die Spannung zu groß, bricht das Gestein ruckartig.'},
      {stufe:1,q:'Was passiert mit der Spannung im Gestein vor einem Beben?',a:['Sie wird über lange Zeit immer größer','Sie verschwindet langsam von allein','Sie entsteht erst in der Sekunde des Bebens'],c:0,why:'Über Jahre oder sogar Jahrhunderte staut sich Spannung an. Beim Beben wird sie auf einen Schlag frei.'},
      {stufe:1,q:'Was breitet sich bei einem Erdbeben vom Bebenherd aus?',a:['Erdbebenwellen','Lavaströme','Heiße Luft'],c:0,why:'Die frei gewordene Energie läuft als Erdbebenwellen (seismische Wellen) durch das Gestein. Sie bringen den Boden zum Wackeln.'},
      {stufe:1,q:'Was ist ein Nachbeben?',a:['Ein meist schwächeres Beben, das nach einem starken Beben folgt','Ein Beben, das man nur hören kann','Ein Beben, das genau ein Jahr später kommt'],c:0,why:'Nach einem starken Beben ordnet sich das Gestein neu. Dabei kommt es oft noch Tage oder Wochen zu Nachbeben.'}
    ],
    // Quest 3 – Das Zentrum des Bebens (Stufe 1)
    zentrum: [
      {stufe:1,q:'Was ist das Hypozentrum?',a:['Der Ort in der Tiefe, an dem das Beben beginnt (Bebenherd)','Der Punkt an der Oberfläche direkt darüber','Die Messstation für Erdbeben'],c:0,why:'„Hypo“ bedeutet „unter“: Das Hypozentrum liegt unter der Erde. Dort bricht das Gestein zuerst.'},
      {stufe:1,q:'Was ist das Epizentrum?',a:['Der Punkt an der Erdoberfläche direkt über dem Hypozentrum','Der Bebenherd tief in der Erde','Der Ort, an dem das Beben endet'],c:0,why:'„Epi“ bedeutet „auf“ oder „über“: Das Epizentrum liegt an der Oberfläche genau über dem Bebenherd.'},
      {stufe:1,q:'Wo spürt man ein Beben meistens am stärksten?',a:['In der Nähe des Epizentrums','Möglichst weit vom Epizentrum entfernt','Überall auf der Erde gleich stark'],c:0,why:'Die Erdbebenwellen werden schwächer, je weiter sie laufen. Nahe am Epizentrum wackelt es deshalb meist am stärksten.'}
    ],
    // Quest 4 – Messstation (3 × Stufe 1, 2 × Stufe 2)
    seismo: [
      {stufe:1,q:'Was ist ein Seismograph?',a:['Ein Gerät, das Erschütterungen des Bodens misst und aufzeichnet','Ein Gerät, das Vulkanasche sammelt','Eine Landkarte mit Plattengrenzen'],c:0,why:'Ein Seismograph spürt selbst kleinste Bodenbewegungen auf und zeichnet sie auf.'},
      {stufe:1,q:'Wie heißt die Aufzeichnung eines Seismographen?',a:['Seismogramm','Thermometer','Barometer'],c:0,why:'Die Zickzack-Linie, die ein Seismograph zeichnet, heißt Seismogramm.'},
      {stufe:1,q:'Was bedeutet ein großer Ausschlag im Seismogramm?',a:['Eine starke Erschütterung','Dass das Gerät kaputt ist','Dass es gerade regnet'],c:0,why:'Je stärker der Boden wackelt, desto größer werden die Ausschläge der Linie.'},
      {stufe:2,q:'Womit gibt man die Stärke eines Erdbebens an?',a:['Mit der Magnitude, zum Beispiel auf der Richterskala','In Grad Celsius','In Kilometern pro Stunde'],c:0,why:'Die Magnitude beschreibt, wie viel Energie ein Beben freisetzt. Bekannt ist dafür die Richterskala.'},
      {stufe:2,q:'Welche Auswirkung kann ein starkes Erdbeben haben?',a:['Gebäude stürzen ein und Erdrutsche entstehen','Es wird sofort Winter','Der Meeresspiegel sinkt auf der ganzen Welt'],c:0,why:'Starke Beben können Häuser, Brücken und Straßen beschädigen und an Hängen Erdrutsche auslösen.'}
    ],
    // Quest 5 – Das Beben unter dem Meer (Stufe 2)
    seebeben: [
      {stufe:2,q:'Was passiert an einer divergenten Plattengrenze?',a:['Die Platten bewegen sich auseinander','Die Platten stoßen zusammen','Die Platten gleiten aneinander vorbei'],c:0,why:'„Divergent“ heißt auseinanderlaufend. Ein Beispiel ist der Mittelatlantische Rücken.'},
      {stufe:2,q:'Was passiert an einer konvergenten Plattengrenze?',a:['Die Platten bewegen sich aufeinander zu','Die Platten bewegen sich auseinander','Die Platten bleiben völlig still'],c:0,why:'„Konvergent“ heißt zusammenlaufend. Dabei kann eine Platte unter die andere abtauchen.'},
      {stufe:2,q:'Wie heißt eine Grenze, an der Platten aneinander vorbeigleiten?',a:['Transformgrenze, zum Beispiel die San-Andreas-Verwerfung','Divergente Grenze','Vulkangrenze'],c:0,why:'An Transformgrenzen schrammen die Platten seitlich aneinander vorbei, etwa in Kalifornien.'},
      {stufe:2,q:'Was ist ein Seebeben?',a:['Ein Erdbeben, dessen Herd unter dem Meeresboden liegt','Ein Sturm mit hohen Wellen','Eine starke Meeresströmung'],c:0,why:'Bei einem Seebeben liegt der Bebenherd unter dem Meer. Es kann einen Tsunami auslösen.'}
    ],
    // Quest 6 – Die große Welle (Stufe 2)
    tsunami: [
      {stufe:2,q:'Wie entsteht ein Tsunami meistens?',a:['Ein starkes Seebeben hebt oder senkt den Meeresboden und schiebt das Wasser darüber an','Starker Wind treibt die Wellen an','Durch Ebbe und Flut'],c:0,why:'Bewegt sich der Meeresboden ruckartig, wird die ganze Wassersäule darüber angehoben oder abgesenkt. So entsteht die Welle.'},
      {stufe:2,q:'Wodurch kann ein Tsunami außer durch Seebeben ausgelöst werden?',a:['Durch Erdrutsche oder Vulkanausbrüche','Durch Gewitter an Land','Durch große Schiffe'],c:0,why:'Auch wenn viel Gestein ins Meer rutscht oder ein Vulkan ausbricht, kann Wasser plötzlich verdrängt werden.'},
      {stufe:2,q:'Wie schnell kann ein Tsunami im tiefen Ozean sein?',a:['Etwa so schnell wie ein Flugzeug, rund 700 bis 800 km/h','So schnell wie ein Fußgänger','Etwa 10 km/h'],c:0,why:'Im tiefen Wasser rasen Tsunamis mit Flugzeug-Geschwindigkeit über den Ozean.'},
      {stufe:2,q:'Warum bemerkt man einen Tsunami auf dem offenen Meer kaum?',a:['Die Welle ist dort sehr lang, aber nur niedrig','Er ist im Meer unsichtbar, weil das Wasser dunkel ist','Er entsteht erst direkt an der Küste'],c:0,why:'Auf hoher See ist ein Tsunami oft nicht einmal einen Meter hoch, aber hunderte Kilometer lang.'},
      {stufe:2,q:'Warum wird ein Tsunami an der Küste so hoch?',a:['Im flachen Wasser wird er langsamer und das Wasser türmt sich auf','Weil an der Küste mehr Wind weht','Weil das Wasser an der Küste wärmer ist'],c:0,why:'Vorne bremst das flache Wasser die Welle, hinten drückt Wasser nach. Dadurch wird sie immer höher.'}
    ],
    // Quest 7 – Warnung an der Küste (Stufe 2)
    warnung: [
      {stufe:2,q:'Was kann ein natürliches Warnzeichen für einen Tsunami sein?',a:['Das Meer zieht sich plötzlich weit zurück','Es wird plötzlich windstill','Die Sonne scheint besonders hell'],c:0,why:'Zieht sich das Wasser ungewöhnlich weit zurück, kann eine Tsunamiwelle kurz bevorstehen.'},
      {stufe:2,q:'Wozu dient ein Tsunami-Frühwarnsystem?',a:['Es warnt Menschen rechtzeitig, damit sie sich in Sicherheit bringen können','Es verhindert, dass Tsunamis entstehen','Es stoppt Erdbeben'],c:0,why:'Tsunamis lassen sich nicht verhindern. Aber eine frühe Warnung gibt den Menschen Zeit zur Flucht.'},
      {stufe:2,q:'Welche Geräte im Meer helfen, einen Tsunami zu erkennen?',a:['Drucksensoren am Meeresboden und Messbojen','Windräder','Leuchttürme'],c:0,why:'Sensoren am Meeresboden messen Veränderungen des Wasserdrucks. Bojen an der Oberfläche leiten die Daten weiter.'},
      {stufe:2,q:'Was solltest du tun, wenn du an der Küste ein starkes Erdbeben spürst?',a:['Sofort auf höheres Gelände oder ins Landesinnere gehen','Zum Strand gehen und aufs Meer schauen','Warten, bis man eine Welle sieht'],c:0,why:'Ein starkes Beben an der Küste ist selbst schon eine Warnung. Wer sofort geht, gewinnt wertvolle Zeit.'}
    ],
    // Quest 9 – Wissenschaftlerprüfung (Stufe 3)
    experte: [
      {stufe:3,q:'Was ist Subduktion?',a:['Eine schwerere Platte taucht unter eine andere Platte ab','Zwei Platten entfernen sich voneinander','Eine Platte schmilzt an der Erdoberfläche'],c:0,why:'Meist taucht die schwerere ozeanische Platte unter eine andere Platte in den Erdmantel ab.'},
      {stufe:3,q:'Warum gibt es an Subduktionszonen oft besonders starke Erdbeben?',a:['Die Platten verhaken sich auf großer Fläche und lösen sich ruckartig','Weil dort das Meerwasser kocht','Weil sich dort keine Spannung aufbauen kann'],c:0,why:'Die abtauchende Platte bleibt an der oberen Platte hängen. Riesige Flächen speichern Spannung – die stärksten Beben der Welt entstehen so.'},
      {stufe:3,q:'Warum entstehen Tsunamis häufig an Subduktionszonen im Meer?',a:['Bei starken Beben kann sich dort der Meeresboden ruckartig heben oder senken','Weil dort besonders viele Schiffe fahren','Weil das Wasser dort salziger ist'],c:0,why:'Schnellt die obere Platte beim Beben hoch, wird die Wassersäule angehoben – der Tsunami startet.'},
      {stufe:3,q:'Warum lösen Beben an Transformgrenzen seltener große Tsunamis aus?',a:['Die Platten bewegen sich dort vor allem seitlich, der Meeresboden hebt sich kaum','Weil Transformgrenzen nur an Land liegen','Weil es dort nie Erdbeben gibt'],c:0,why:'Für einen Tsunami muss Wasser nach oben oder unten verdrängt werden. Seitliche Bewegungen schaffen das kaum.'},
      {stufe:3,q:'Welche Faktoren beeinflussen, wie schlimm ein Erdbeben wirkt?',a:['Stärke, Tiefe des Bebenherds, Entfernung und Bauweise der Gebäude','Nur die Uhrzeit','Nur die Jahreszeit'],c:0,why:'Ein gleich starkes Beben richtet in einer Stadt mit erdbebensicheren Häusern viel weniger Schaden an.'},
      {stufe:3,q:'Warum richtet ein flaches Beben oft mehr Schaden an als ein gleich starkes tiefes Beben?',a:['Der Herd liegt näher an der Oberfläche, die Wellen verlieren auf dem kurzen Weg weniger Energie','Flache Beben dauern immer mehrere Tage','Tiefe Beben gibt es gar nicht'],c:0,why:'Je kürzer der Weg der Wellen bis zur Oberfläche, desto stärker kommen sie dort an.'},
      {stufe:3,q:'Warum ist die erste Tsunamiwelle nicht immer die größte?',a:['Ein Tsunami besteht aus mehreren Wellen, spätere können höher sein','Weil die erste Welle immer verdunstet','Weil ein Tsunami immer nur aus einer Welle besteht'],c:0,why:'Tsunamis kommen als Wellenzug. Spätere Wellen können sich überlagern und höher sein – manchmal Stunden später.'},
      {stufe:3,q:'Wie erkennt ein Frühwarnsystem, ob ein Seebeben einen Tsunami ausgelöst hat?',a:['Drucksensoren am Meeresboden messen Veränderungen der Wassersäule und senden die Daten über Bojen und Satelliten','Es misst die Lufttemperatur am Strand','Es wartet, bis die Welle die Küste erreicht'],c:0,why:'Erdbebenmessungen geben den ersten Hinweis. Ob wirklich eine Welle unterwegs ist, zeigen die Drucksensoren im Meer.'},
      {stufe:3,q:'Welche Rolle spielt die Wassertiefe für einen Tsunami?',a:['Je flacher das Wasser, desto langsamer und höher wird die Welle','Je flacher das Wasser, desto schneller und niedriger wird die Welle','Die Wassertiefe spielt keine Rolle'],c:0,why:'Im tiefen Ozean ist der Tsunami schnell und flach, im flachen Küstenwasser langsam und hoch.'},
      {stufe:3,q:'Warum sind enge Buchten bei einem Tsunami besonders gefährdet?',a:['Das Wasser wird wie in einem Trichter zusammengedrängt und steigt höher','Weil Buchten tiefer sind als das offene Meer','Weil es in Buchten keine Strände gibt'],c:0,why:'Die Form der Küste ist wichtig: In engen, trichterförmigen Buchten kann das Wasser besonders hoch auflaufen.'}
    ]
  },

  // ===== QUEST 8: DIE SICHERE ROUTE (Evakuierungs-Übung) =====
  // Fiktive Übung in der erfundenen Küstenstadt Wellendorf.
  // ziel = Wohin die Figur nach der richtigen Entscheidung läuft (x, y auf der Karte).
  evakuierung: [
    {text:'Du bist am Strand von Wellendorf. Plötzlich bebt die Erde stark und lange. Kurz danach zieht sich das Meer weit zurück.',hinweis:'Ein starkes Beben an der Küste und zurückweichendes Wasser sind natürliche Warnzeichen.',a:['Sofort weg vom Strand und auf höheres Gelände gehen','Zum Wasser gehen und nachsehen, warum es weg ist','Am Strand warten, bis eine offizielle Warnung kommt'],c:0,why:'Natürliche Warnzeichen reichen aus: sofort handeln! Auf eine offizielle Warnung zu warten, kostet wertvolle Zeit.',ziel:[300,700]},
    {text:'Du stehst an der Küstenstraße. Links und rechts führt sie am Meer entlang. Geradeaus geht eine Straße bergauf – dort hängt ein grünes Schild mit Pfeil.',hinweis:'Grüne Evakuierungsschilder zeigen den Weg zu sicheren Orten.',a:['Den grünen Schildern bergauf folgen','Auf der Küstenstraße am Meer entlanggehen','Ins Strandcafé gehen und dort abwarten'],c:0,why:'Die Schilder führen weg vom Wasser auf höheres Gelände. Wege direkt am Meer und Gebäude in Strandnähe sind gefährlich.',ziel:[300,450]},
    {text:'An der Kreuzung stehen viele Autos im Stau. Tom ruft: „Soll ich schnell mein Auto holen?“',hinweis:'Bei einer Evakuierung zählt jede Minute.',a:['Zu Fuß weitergehen und Tom mitnehmen','Mit dem Auto im Stau weiterfahren','Stehen bleiben und warten, bis die Straße frei ist'],c:0,why:'Wenn möglich, geht man zu Fuß. Autos bleiben schnell im Stau stecken und versperren Wege für Rettungskräfte.',ziel:[300,170]},
    {text:'Du bist am Sammelplatz auf dem Hügel angekommen. Unten ist die erste Welle zurückgegangen. Das Meer sieht wieder ruhig aus.',hinweis:'Ein Tsunami besteht oft aus mehreren Wellen.',a:['Am Sammelplatz bleiben, bis offiziell Entwarnung gegeben wird','Sofort zurück zum Strand gehen','Schnell nach Hause laufen und Sachen holen'],c:0,why:'Weitere Wellen können noch Stunden später kommen und sogar größer sein. Erst nach der offiziellen Entwarnung ist es sicher.',ziel:null}
  ],
  evakFazit:'Deine Route war sicher: Du hast die Warnzeichen erkannt, bist sofort zu Fuß den grünen Schildern bergauf gefolgt und am Sammelplatz geblieben, bis Entwarnung kam. Genau das empfehlen Katastrophenschutz-Stellen für Küsten mit Tsunami-Gefahr.'
};
