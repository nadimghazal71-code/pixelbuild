// Demo only: first visit gets five invented test drives in this browser's own storage. Nothing is sent anywhere.
(function () {
  try {
    if (localStorage.getItem('probefahrten_entries')) return;
    var p = [['Laura Meier','Seestrasse 41','8800','Thalwil','+41 79 412 33 10','VW Golf GTI 2.0 TSI','10:15','11:00',0],
      ['Marco Bianchi','Bahnhofstrasse 7','8304','Wallisellen','+41 78 230 45 67','Audi A3 Sportback','09:00','10:00',0],
      ['Sandra Keller','Dorfstrasse 12','8600','Dübendorf','+41 76 551 20 88','Škoda Octavia Combi','16:30','17:15',2],
      ['Thomas Huber','Bergweg 3','8706','Meilen','+41 79 880 14 52','BMW 320d Touring','14:00','15:30',6],
      ['Elena Rossi','Limmatquai 90','8001','Zürich','+41 77 345 61 09','Tesla Model 3','11:45','12:30',8]];
    var now = Date.now();
    var e = p.map(function (x, i) { var d = new Date(now - x[8] * 864e5);
      return { datum: d.toISOString().slice(0, 10), datum_bis: '', zeit_von: x[6], zeit_bis: x[7], fahrzeug: x[5], pol_nr: 'ZH 00 000 U',
        fahrer_name: x[0], strasse: x[1], plz: x[2], ort: x[3], telefon: x[4], id: 1700000000000 + i,
        created_at: new Date(d.getTime() - (i + 1) * 1800e3).toISOString(), license_image_url: null, signature_url: null }; });
    localStorage.setItem('probefahrten_entries', JSON.stringify(e));
  } catch (err) {}
})();
