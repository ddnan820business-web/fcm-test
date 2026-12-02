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

// يكفي هذا السطر: الإشعارات التي تحوي notification تُعرض تلقائياً في الخلفية
firebase.messaging();
