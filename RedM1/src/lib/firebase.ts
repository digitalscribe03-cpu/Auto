import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBNWI3NUAlYZMqMpotg9u134RHlymkk2ek",
  authDomain: "mybase-5d2d1.firebaseapp.com",
  projectId: "mybase-5d2d1",
  storageBucket: "mybase-5d2d1.firebasestorage.app",
  messagingSenderId: "880968546910",
  appId: "1:880968546910:web:d9cb2027cbf16eb70fd2cf",
  measurementId: "G-4YMYLJ05SH"
};

// Initialize Firebase safely
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Initialize Analytics conditionally
export const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);
