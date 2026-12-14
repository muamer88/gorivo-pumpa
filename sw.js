// Čuva stranicu na mobitelu da se otvara i bez interneta.
const KES = "gorivo-pumpa-v2";
const OSNOVA = ["./", "./index.html", "./firebase-config.js", "./manifest.json", "./ikona.svg", "./ikona-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(KES).then(c => c.addAll(OSNOVA)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(x => x !== KES).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const url = new URL(r.url);
  const nasa = url.origin === location.origin;
  const firebaseSdk = url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/");
  if (!nasa && !firebaseSdk) return; // baza ide direktno, ne kroz keš
  if (nasa && url.pathname.endsWith("pregled.html")) return;

  // prvo internet (da se vide izmjene), ako ga nema – sačuvana verzija
  e.respondWith(
    fetch(r).then(odg => {
      if (odg.ok) { const kopija = odg.clone(); caches.open(KES).then(c => c.put(r, kopija)); }
      return odg;
    }).catch(() => caches.match(r, { ignoreSearch: nasa }))
  );
});
