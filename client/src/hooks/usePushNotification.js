// hooks/usePushNotification.js
import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";

// ── Register Service Worker ────────────────────────────────────────────────
export async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register("/sw.js");
    console.log("✅ Service Worker registered");
    return reg;
  } catch (err) {
    console.error("❌ SW registration failed:", err);
    return null;
  }
}

// ── Request notification permission ───────────────────────────────────────
export async function requestNotificationPermission() {
  if (!("Notification" in window)) return "not_supported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied")  return "denied";
  const result = await Notification.requestPermission();
  return result;
}

// ── Show local notification ────────────────────────────────────────────────
export function showLocalNotification(title, options = {}) {
  if (Notification.permission !== "granted") return;
  const reg = navigator.serviceWorker?.controller;
  if (reg) {
    navigator.serviceWorker.ready.then((swReg) => {
      swReg.showNotification(title, {
        icon:    "/logo192.png",
        badge:   "/logo192.png",
        vibrate: [200, 100, 200],
        ...options,
      });
    });
  } else {
    new Notification(title, { icon: "/logo192.png", ...options });
  }
}

// ── Notification templates ─────────────────────────────────────────────────
export const NotificationTemplates = {
  orderPlaced: (orderId) => showLocalNotification("Order Placed! 🎉", {
    body: `Your order #${orderId} has been placed successfully!`,
    tag:  "order-placed",
    data: { url: "/orders" },
  }),

  orderConfirmed: (restaurantName) => showLocalNotification("Order Confirmed! ✅", {
    body: `${restaurantName} has confirmed your order.`,
    tag:  "order-confirmed",
    data: { url: "/orders" },
  }),

  orderPreparing: () => showLocalNotification("Chef is cooking! 👨‍🍳", {
    body: "Your food is being prepared fresh for you.",
    tag:  "order-preparing",
    data: { url: "/orders" },
  }),

  orderOutForDelivery: () => showLocalNotification("On the way! 🛵", {
    body: "Your delivery partner is heading to you.",
    tag:  "order-delivery",
    data: { url: "/orders" },
  }),

  orderDelivered: () => showLocalNotification("Delivered! 🎉", {
    body: "Your order has been delivered. Enjoy your meal!",
    tag:  "order-delivered",
    data: { url: "/orders" },
  }),

  orderCancelled: () => showLocalNotification("Order Cancelled ❌", {
    body: "Your order has been cancelled.",
    tag:  "order-cancelled",
    data: { url: "/orders" },
  }),

  newOffer: (offer) => showLocalNotification("🔥 New Offer!", {
    body: offer,
    tag:  "new-offer",
    data: { url: "/restaurants" },
  }),
};

// ── Main Hook ──────────────────────────────────────────────────────────────
export function usePushNotification() {
  const [permission, setPermission] = useState(
    typeof Notification !== "undefined" ? Notification.permission : "default"
  );
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    setSupported("Notification" in window && "serviceWorker" in navigator);
    registerServiceWorker();
  }, []);

  const requestPermission = useCallback(async () => {
    const result = await requestNotificationPermission();
    setPermission(result);
    if (result === "granted") {
      toast.success("Notifications enabled! 🔔");
      showLocalNotification("FoodRush Notifications Enabled! 🔔", {
        body: "You'll get live order updates now.",
      });
    } else if (result === "denied") {
      toast.error("Notifications blocked. Enable from browser settings.");
    }
    return result;
  }, []);

  return { permission, supported, requestPermission };
}