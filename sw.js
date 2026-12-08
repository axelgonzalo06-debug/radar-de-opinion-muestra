self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || "Radar de Opinión (muestra)", { body: d.body || "", tag: d.tag, icon: "icono-192.png", data: { url: d.url || "app.html" } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "app.html";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((v) => v[0] ? v[0].focus() : self.clients.openWindow(url)));
});
