// Programme Cadets : réseau d'abord (mises à jour immédiates), cache en secours hors ligne
const CACHE = "pc-v25";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-v2.svg", "icon-192-v2.png", "icon-512-v2.png", "icon-maskable-512-v2.png", "apple-touch-icon-v2.png", "vendor/chart.umd.min.js", "config.js"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("pc-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  const sdk = u.hostname === "www.gstatic.com" && u.pathname.startsWith("/firebasejs/");   // le SDK Firebase est gardé pour le hors ligne
  if (u.origin !== location.origin && !sdk) return;
  e.respondWith(fetch(e.request, sdk ? undefined : { cache: "no-cache" }).then((r) => {
    if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); }
    return r;
  }).catch(() => caches.match(e.request).then((m) => m || caches.match("index.html"))));
});

/* Rappels envoyés par le serveur de notifications (le texte est demandé au serveur) */
self.addEventListener("push", (e) => {
  const q = new URL(self.location.href).searchParams, W = q.get("w") || "", ID = q.get("id") || "";
  e.waitUntil((async () => {
    let m = { title: "Ta séance du jour t'attend", body: "Ouvre Programme Cadets." };
    try { if (W && ID) { const r = await fetch(W + "/last?id=" + encodeURIComponent(ID), { cache: "no-store" }); if (r.ok) m = await r.json(); } } catch (err) {}
    await self.registration.showNotification(m.title || "Programme Cadets", { body: m.body || "", icon: "icon-192-v2.png", badge: "icon-192-v2.png", tag: "pc-rappel" });
  })());
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) { if ("focus" in c) return c.focus(); }
    return self.clients.openWindow("./");
  })());
});
