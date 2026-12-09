// Alle Quizfragen von ETNA QUEST, eine Liste pro Figur.
// Aufbau einer Frage: ['Frage', ['Antwort A','Antwort B','Antwort C'], Nummer der richtigen Antwort (0 = A, 1 = B, 2 = C), 'Erklärung']
// Neue Fragen einfach in die passende Liste schreiben.
const FRAGEN = {
  // Mia – Vulkan-Grundlagen
  mia: [
    ['Auf welcher Insel liegt der Ätna?',['Sizilien','Sardinien','Korsika'],0,'Der Ätna liegt an der Ostküste Siziliens.'],
    ['Woraus besteht ein Schichtvulkan?',['Nur Eis','Lava und Lockermaterial','Nur Sand'],1,'Die Schichten entstehen durch wiederholte Ausbrüche.'],
    ['Wie heißt Magma an der Oberfläche?',['Lava','Asche','Granit'],0,'Magma heißt an der Erdoberfläche Lava.'],
    ['Wie heißt der Sammelraum für Magma?',['Krater','Magmakammer','Epizentrum'],1,'Magma kann sich in einer Magmakammer sammeln.'],
    ['Welcher ist ein Schildvulkan?',['Mauna Loa','Ätna','Vesuv'],0,'Mauna Loa auf Hawaii ist ein Schildvulkan.']
  ],
  // Leo – Schild- oder Schichtvulkan?
  leo: [
    ['Wie ist ein Schildvulkan geformt?',['Breit und flach','Steil und spitz','Wie eine Höhle'],0,'Dünnflüssige Lava bildet breite Hänge.'],
    ['Welche Lava fließt meist besonders weit?',['Dünnflüssige','Zähflüssige','Erstarrte'],0,'Dünnflüssige Lava kann weit fließen.'],
    ['Was lagert sich beim Schichtvulkan ab?',['Lava und Lockermaterial','Schnee und Eis','Salz und Sand'],0,'Diese Ablagerungen bilden Schichten.'],
    ['Wie ist ein Schichtvulkan häufig geformt?',['Steiler Kegel','Flache Scheibe','Tiefe Schlucht'],0,'Schichtvulkane besitzen oft steilere Flanken.'],
    ['Was kann explosiv ausgeworfen werden?',['Asche','Blüten','Salzwasser'],0,'Asche und Gesteinsfragmente können ausgeworfen werden.']
  ],
  // Professor Stein – Erdbeben verstehen
  stein: [
    ['Was sind tektonische Platten?',['Große Teile der Lithosphäre','Wolkenfelder','Meeresströmungen'],0,'Die Lithosphäre ist in große Platten gegliedert.'],
    ['Wo entstehen viele Erdbeben?',['An Plattengrenzen','Nur in Wüsten','An Flussufern'],0,'An Plattengrenzen bauen sich häufig Spannungen auf.'],
    ['Was ist das Hypozentrum?',['Ort des Bebens im Erdinneren','Höchster Berg','Tsunami-Küste'],0,'Das Hypozentrum liegt im Erdinneren.'],
    ['Was ist das Epizentrum?',['Punkt an der Oberfläche über dem Hypozentrum','Ein Messgerät','Ein Vulkanschlot'],0,'Das Epizentrum liegt direkt über dem Hypozentrum.'],
    ['Womit zeichnet man Erschütterungen auf?',['Seismograph','Thermometer','Barometer'],0,'Ein Seismograph zeichnet Erschütterungen auf.']
  ],
  // Dr. Wave – Tsunami-Wissen
  wave: [
    ['Was kann einen Tsunami auslösen?',['Starkes Seebeben mit Meeresbodenbewegung','Leichter Wind','Regenschauer'],0,'Eine plötzliche Verschiebung des Meeresbodens kann Wasser verdrängen.'],
    ['Wie breiten sich Tsunamis aus?',['Über große Entfernungen','Nur in einem Hafen','Nur flussaufwärts'],0,'Tsunamis können ganze Meeresbecken durchqueren.'],
    ['Was kann nahe der Küste geschehen?',['Wellen werden höher','Wellen gefrieren','Wellen lösen sich immer auf'],0,'In flacherem Wasser können Wellen höher auflaufen.'],
    ['Was ist ein Frühwarnsystem?',['System zum Erkennen und Warnen','Angelgerät','Sonnenschein-App'],0,'Messstationen helfen, rechtzeitig zu warnen.'],
    ['Ist die erste Welle immer die größte?',['Nein','Ja, immer','Es gibt nur eine Welle'],0,'Weitere Wellen können größer sein.']
  ],
  // Alex – Sicher zur Höhe
  alex: [
    ['Was tust du bei offizieller Tsunami-Warnung?',['Warnungen befolgen und evakuieren','Zum Strand gehen','Zum Wasser laufen'],0,'Befolge offizielle Warnungen und Anweisungen.'],
    ['Wohin führt ein sicherer Evakuierungsweg?',['Zu höherem/sicherem Gelände','Zum Strand','In eine Unterführung am Meer'],0,'Entferne dich aus dem gefährdeten Küstenbereich.'],
    ['Warum nicht nach der ersten Welle zurückkehren?',['Weitere Wellen können folgen','Das Meer ist sicher ruhig','Die Warnung gilt nur einmal'],0,'Warte auf offizielle Entwarnung.']
  ],
  // Prüfungs-Meister – Große Geographieprüfung
  master: [
    ['Was ist Magma?',['Geschmolzenes Gestein im Erdinneren','Asche in der Luft','Abgekühlte Lava'],0,'Magma ist geschmolzenes Gestein unter der Oberfläche.'],
    ['Was ist typisch für Schildvulkane?',['Dünnflüssige Lava','Sehr zähe Lava','Keine Lava'],0,'Dünnflüssige Lava bildet flache Hänge.'],
    ['Was liegt über dem Hypozentrum?',['Epizentrum','Kratersee','Magmakammer'],0,'Das Epizentrum liegt an der Oberfläche darüber.'],
    ['Wie heißt das Messgerät?',['Seismograph','Kompass','Hygrometer'],0,'Seismographen zeichnen Bodenbewegungen auf.'],
    ['Was kann einen Tsunami verursachen?',['Starkes Seebeben','Gewitter über Land','Vulkankrater ohne Ausbruch'],0,'Untermeerische Bodenbewegungen können Wasser verdrängen.']
  ]
};
