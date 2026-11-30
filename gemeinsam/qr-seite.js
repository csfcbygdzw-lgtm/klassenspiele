// Erzeugt den QR-Code für das Spiel, das im selben Ordner liegt wie qr.html.
// Der Code zeigt nur auf DIESES Spiel, nicht auf die anderen Gruppen.
(function () {
  // Adresse des Spiels = Ordner dieser Seite (z. B. .../gruppe-3-abc123/)
  const spielAdresse = new URL("./", location.href).href;

  const qr = qrcode(0, "M"); // 0 = Größe automatisch, "M" = mittlere Fehlerkorrektur
  qr.addData(spielAdresse);
  qr.make();

  document.getElementById("qr").innerHTML =
    qr.createSvgTag({ cellSize: 8, margin: 4, scalable: true });
  const link = document.getElementById("adresse");
  link.textContent = spielAdresse;
  link.href = spielAdresse;

  // QR-Code als PNG-Bild speichern (z. B. für Plakat oder Arbeitsblatt)
  document.getElementById("speichern").addEventListener("click", function () {
    const anzahl = qr.getModuleCount();
    const zelle = 12, rand = 4;
    const groesse = (anzahl + rand * 2) * zelle;
    const leinwand = document.createElement("canvas");
    leinwand.width = leinwand.height = groesse;
    const stift = leinwand.getContext("2d");
    stift.fillStyle = "#fff";
    stift.fillRect(0, 0, groesse, groesse);
    stift.fillStyle = "#000";
    for (let zeile = 0; zeile < anzahl; zeile++) {
      for (let spalte = 0; spalte < anzahl; spalte++) {
        if (qr.isDark(zeile, spalte)) {
          stift.fillRect((spalte + rand) * zelle, (zeile + rand) * zelle, zelle, zelle);
        }
      }
    }
    const a = document.createElement("a");
    a.href = leinwand.toDataURL("image/png");
    a.download = (document.body.dataset.gruppe || "spiel") + "-qr-code.png";
    a.click();
  });

  document.getElementById("drucken").addEventListener("click", function () {
    window.print();
  });
})();
