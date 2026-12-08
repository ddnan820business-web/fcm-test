importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

// نفس إعدادات index.html
firebase.initializeApp({
  apiKey: "AIzaSyCINi6pv2oZqYUetvlK7Op2eheVXJyBmLU",
  authDomain: "my-test-3d558.firebaseapp.com",
  projectId: "my-test-3d558",
  storageBucket: "my-test-3d558.firebasestorage.app",
  messagingSenderId: "934335364252",
  appId: "1:934335364252:web:0bba94418323644e618159"
});

self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    let url = "https://atyabaljasim.com/tracking";
    try {
        const d = event.notification.data || {};
        const m = d.FCM_MSG || d;
        url = m.fcmOptions?.link || m.fcm_options?.link || d.link || (m.data && m.data.link) || url;
    } catch (e) { }
    event.waitUntil(clients.openWindow(url));
});
// يكفي هذا السطر: الإشعارات التي تحوي notification تُعرض تلقائياً في الخلفية
firebase.messaging();
