const W = new URL(self.location.href).searchParams.get("w") || "";
const ROLE = "lucas";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  e.waitUntil((async () => {
    let m = { title: "Gratte-moi", body: "Du nouveau ♥" };
    try {
      const r = await fetch(W + "/last?role=" + ROLE, { cache: "no-store" });
      if (r.ok) m = await r.json();
    } catch (err) {}
    await self.registration.showNotification(m.title || "Gratte-moi", {
      body: m.body || "",
      icon: "../icon-192.png",
      tag: "gratte-moi"
    });
  })());
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) { if ("focus" in c) return c.focus(); }
    return self.clients.openWindow("./");
  })());
});
