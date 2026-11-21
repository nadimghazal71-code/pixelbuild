// Demo only: on the first visit, load the invented demo data into this browser's own storage, then reload.
// Every visitor gets a private copy; nothing is sent anywhere.
(function () {
  try {
    var q = indexedDB.open('waescherei');
    q.onupgradeneeded = function () { if (!q.result.objectStoreNames.contains('kv')) q.result.createObjectStore('kv'); };
    q.onsuccess = function () {
      var db = q.result, tx = db.transaction('kv', 'readonly'), g = tx.objectStore('kv').get('data');
      g.onsuccess = function () {
        if (g.result && g.result.clients) return; // already has data
        fetch('demo-daten.json').then(function (r) { return r.json(); }).then(function (d) {
          var w = db.transaction('kv', 'readwrite'), s = w.objectStore('kv');
          var today = new Date().toISOString().slice(0, 10);
          // shift the demo entries so the newest one is yesterday (data always looks current)
          var last = d.entries.reduce(function (m, e) { return e.date > m ? e.date : m; }, '0');
          var shift = Math.round((Date.parse(today) - 864e5 - Date.parse(last)) / 864e5);
          var entries = d.entries.map(function (e) {
            var t = new Date(Date.parse(e.date) + shift * 864e5);
            var wd = t.getUTCDay(); if (wd === 0) t = new Date(t.getTime() - 2 * 864e5); if (wd === 6) t = new Date(t.getTime() - 864e5);
            return { id: e.id, cid: e.cid, date: t.toISOString().slice(0, 10), v: e.v };
          });
          d.base.entries = entries;
          s.put({ clients: d.clients, entries: entries, months: [], meta: { lang: 'de', helpSeen: true, bk: today, dirty: false } }, 'data');
          s.put(d.base, 'base');
          w.oncomplete = function () { location.reload(); };
        });
      };
    };
  } catch (e) {}
})();
