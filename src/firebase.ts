// Import Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ Import Authentication
import { getAnalytics } from "firebase/analytics";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmNh40VfIR21III9_CMssw_WqvtdCNesQ",
  authDomain: "notatdelingsplattform-15b34.firebaseapp.com",
  projectId: "notatdelingsplattform-15b34",
  storageBucket: "notatdelingsplattform-15b34.appspot.com", // ❌ FIXED the incorrect domain
  messagingSenderId: "656476765314",
  appId: "1:656476765314:web:00bade7c7b20b6f451489b",
  measurementId: "G-JW44QR87QS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // ✅ Export auth for authentication
export const analytics = getAnalytics(app); // ✅ Export analytics if needed
