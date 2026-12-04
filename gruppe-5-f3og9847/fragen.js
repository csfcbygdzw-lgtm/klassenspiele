// Fragen für BalladenCraft.
// q = Frage, a = Antworten, c = Nummer der richtigen Antwort (0 = erste),
// e = kurze Erklärung, die man bei einer falschen Antwort sieht.
// Im Spiel werden die Antworten gemischt, darum darf die richtige hier immer vorne stehen.
// In Level 1 kommt Frage 1, in Level 2 Frage 2 usw.
const fragen = [
  // --- Was ist eine Ballade? ---
  {q:'Was ist eine Ballade?', a:['Ein erzählendes Gedicht','Ein Kochrezept','Eine Wettervorhersage','Ein Zeitungsbericht'], c:0,
   e:'Eine Ballade ist ein Gedicht, das eine Geschichte erzählt.'},
  {q:'Welche drei Elemente verbindet eine Ballade?', a:['Epik, Lyrik und Dramatik','Mathe, Sport und Kunst','Reim, Farbe und Klang','Nur Dialoge'], c:0,
   e:'Eine Ballade erzählt (Epik), ist ein Gedicht (Lyrik) und ist spannend wie ein Theaterstück (Dramatik).'},
  {q:'Was ist typisch für eine Ballade?', a:['Sie erzählt eine spannende Handlung','Sie besteht nur aus Sachinformationen','Sie hat nie Figuren','Sie ist immer ein Witz'], c:0,
   e:'In einer Ballade passiert etwas Spannendes, meistens mit Figuren.'},
  {q:'Was bedeutet „Strophe“?', a:['Ein Abschnitt eines Gedichts','Das Ende eines Buches','Eine einzelne Silbe','Ein Satzzeichen'], c:0,
   e:'Eine Strophe ist ein Abschnitt aus mehreren Versen in einem Gedicht.'},
  {q:'Was ist ein Reim?', a:['Gleicher Klang am Wortende','Ein langer Absatz','Eine Figur im Theater','Ein Kapitel'], c:0,
   e:'Wörter reimen sich, wenn sie am Ende gleich klingen, z. B. Haus und Maus.'},
  {q:'Was ist ein Vers?', a:['Eine Zeile in einem Gedicht','Ein ganzes Buch','Ein Abschnitt aus mehreren Gedichten','Der Titel eines Gedichts'], c:0,
   e:'Ein Vers ist eine einzelne Zeile in einem Gedicht. Mehrere Verse bilden eine Strophe.'},
  {q:'Warum hat eine Ballade auch etwas von einem Theaterstück?', a:['Figuren sprechen oft in wörtlicher Rede miteinander','Sie muss immer auf einer Bühne gesungen werden','Sie hat nie Reime','Sie ist immer sehr lustig'], c:0,
   e:'In Balladen gibt es oft Dialoge, also wörtliche Rede, und eine spannende Handlung wie im Theater.'},
  {q:'Wie nennt man die spannendste Stelle einer Ballade?', a:['Höhepunkt','Überschrift','Inhaltsverzeichnis','Reimschema'], c:0,
   e:'Der Höhepunkt ist die Stelle, an der es am spannendsten ist.'},
  // --- Reimschema ---
  {q:'Welches Reimschema ist ein Paarreim?', a:['aabb','abab','abba','abcd'], c:0,
   e:'Beim Paarreim reimen sich zwei Verse direkt hintereinander: aabb.'},
  {q:'Welches Reimschema ist ein Kreuzreim?', a:['abab','aabb','abba','aaaa'], c:0,
   e:'Beim Kreuzreim reimt sich jeder zweite Vers, die Reime „kreuzen“ sich: abab.'},
  {q:'Welches Reimschema ist ein umarmender Reim?', a:['abba','abab','aabb','abcb'], c:0,
   e:'Beim umarmenden Reim umschließt ein Reimpaar ein anderes: abba.'},
  // --- Bekannte Balladen ---
  {q:'Wer hat die Ballade „Erlkönig“ geschrieben?', a:['Johann Wolfgang von Goethe','Friedrich Schiller','Theodor Fontane','die Brüder Grimm'], c:0,
   e:'Der „Erlkönig“ ist von Johann Wolfgang von Goethe.'},
  {q:'Wer reitet im „Erlkönig“ durch Nacht und Wind?', a:['Ein Vater mit seinem Kind','Ein Ritter mit seinem Knappen','Ein König mit seiner Tochter','Ein Bauer mit seinem Hund'], c:0,
   e:'Ein Vater reitet mit seinem kranken Kind nach Hause.'},
  {q:'Wie endet der „Erlkönig“?', a:['Das Kind ist tot','Der Vater fängt den Erlkönig','Alle kommen fröhlich nach Hause','Das Kind wird selbst König'], c:0,
   e:'Als der Vater zu Hause ankommt, ist das Kind in seinen Armen tot.'},
  {q:'Was für eine Ballade ist der „Erlkönig“?', a:['Eine naturmagische Ballade','Eine lustige Tierballade','Ein Sachtext','Eine Heldenballade über einen Kapitän'], c:0,
   e:'In naturmagischen Balladen treffen Menschen auf unheimliche Wesen aus der Natur, wie den Erlkönig.'},
  {q:'Wer hat „Der Zauberlehrling“ geschrieben?', a:['Johann Wolfgang von Goethe','Theodor Fontane','Friedrich Schiller','Heinrich Heine'], c:0,
   e:'„Der Zauberlehrling“ ist auch von Goethe.'},
  {q:'Was passiert im „Zauberlehrling“?', a:['Ein verzauberter Besen holt immer mehr Wasser','Ein Drache bewacht einen Schatz','Ein Schiff gerät in Brand','Ein Ritter kämpft gegen einen Löwen'], c:0,
   e:'Der Lehrling verzaubert einen Besen, kann ihn aber nicht mehr stoppen, bis der Meister kommt.'},
  {q:'Wer hat die Ballade „John Maynard“ geschrieben?', a:['Theodor Fontane','Johann Wolfgang von Goethe','Friedrich Schiller','Bertolt Brecht'], c:0,
   e:'„John Maynard“ ist von Theodor Fontane.'},
  {q:'Was tut John Maynard?', a:['Er steuert das brennende Schiff ans Ufer und rettet alle','Er springt als Erster vom Schiff','Er löscht das Feuer ganz allein','Er versteckt sich im Laderaum'], c:0,
   e:'John Maynard ist Steuermann. Er bleibt am Steuer, bringt das brennende Schiff ans Ufer und stirbt dabei.'},
  {q:'Worum geht es in Schillers Ballade „Die Bürgschaft“ vor allem?', a:['Um Treue und Freundschaft','Um einen Zauberbesen','Um ein Schiffsunglück','Um einen Reiter in der Nacht'], c:0,
   e:'Ein Freund bürgt mit seinem Leben, und der andere kommt trotz aller Hindernisse rechtzeitig zurück.'},
  {q:'Was macht der Ritter am Ende von Schillers „Der Handschuh“?', a:['Er wirft der Dame den Handschuh ins Gesicht','Er heiratet die Dame','Er zähmt den Löwen','Er wird zum König gekrönt'], c:0,
   e:'Der Ritter holt den Handschuh aus dem Raubtierkäfig, wirft ihn der Dame ins Gesicht und verlässt sie.'},
  {q:'In welchem Jahr schrieben Goethe und Schiller besonders viele Balladen (das „Balladenjahr“)?', a:['1797','1897','1697','1997'], c:0,
   e:'1797 schrieben Goethe und Schiller viele berühmte Balladen, z. B. den „Zauberlehrling“ und den „Handschuh“.'}
];
