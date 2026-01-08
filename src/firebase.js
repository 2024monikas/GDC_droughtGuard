import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyBabSJLEMvsW6K2iR7indMWW7aoXv0OKWc",
  authDomain: "drought-app-6b822.firebaseapp.com",
  projectId: "drought-app-6b822",
  storageBucket: "drought-app-6b822.firebasestorage.app",
  messagingSenderId: "215834047986",
  appId: "1:215834047986:web:7575371065b06f4a83e76b",
  measurementId: "G-K2K1DY7F67",
  databaseURL: "https://drought-app-6b822-default-rtdb.firebaseio.com"
};

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  console.warn('Firebase initialization failed. App will work with mock data.', error);
}

// Initialize services
export const auth = app ? getAuth(app) : null;
export const database = app ? getDatabase(app) : null;

// Initialize messaging (only in supported browsers)
let messaging = null;
try {
  if (app && 'Notification' in window && 'serviceWorker' in navigator) {
    messaging = getMessaging(app);
  }
} catch (error) {
  console.warn('Firebase Messaging not supported:', error);
}

export { messaging };

// Request notification permission and get FCM token
export const requestNotificationPermission = async () => {
  if (!messaging) {
    console.warn('Messaging not initialized');
    return null;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY
      });
      console.log('FCM Token:', token);
      return token;
    }
  } catch (error) {
    console.error('Error getting notification permission:', error);
  }
  return null;
};

// Listen for foreground messages
export const onMessageListener = () =>
  new Promise((resolve) => {
    if (!messaging) {
      resolve(null);
      return;
    }
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
