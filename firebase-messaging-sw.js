// @ts-nocheck
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyALdOqkxcPk9fu6qJ57t851XDxb45kxWlM",
  authDomain: "the-black-chat.firebaseapp.com",
  projectId: "the-black-chat",
  storageBucket: "the-black-chat.firebasestorage.app",
  messagingSenderId: "31136382804",
  appId: "1:31136382804:web:541d55b14e5d98f6f592c1"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const title = payload.notification?.title || "New message";
  const options = {
    body: payload.notification?.body || "",
    icon: payload.data?.icon || "/icon-192.png",
    badge: "/icon-192.png",
    data: payload.data || {},
    tag: payload.data?.chatId || "chat-msg",
    renotify: true,
    vibrate: [200, 100, 200]
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (const c of clientList) {
        if (c.url.includes(self.location.origin) && 'focus' in c) {
          return c.focus();
        }
      }
      return clients.openWindow('/');
    })
  );
});