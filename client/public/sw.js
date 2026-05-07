// public/sw.js  — Service Worker for Push Notifications
// Paste this file in client/public/sw.js

self.addEventListener("install", (e) => {
  console.log("✅ Service Worker installed");
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  console.log("✅ Service Worker activated");
});

// Handle push events
self.addEventListener("push", (e) => {
  const data = e.data?.json() || {};
  const title   = data.title   || "FoodRush 🍔";
  const options = {
    body:    data.body    || "You have a new notification",
    icon:    data.icon    || "/logo192.png",
    badge:   data.badge   || "/logo192.png",
    image:   data.image   || null,
    tag:     data.tag     || "foodrush",
    data:    data.data    || {},
    actions: data.actions || [],
    vibrate: [200, 100, 200],
  };
  e.waitUntil(self.registration.showNotification(title, options));
});

// Handle notification click
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = e.notification.data?.url || "/orders";
  e.waitUntil(
    clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === url && "focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});