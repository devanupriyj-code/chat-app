import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD4EgZqF8iEO7VRrmq9XD2mnVQDZzlXCME",
  authDomain: "web-app-33d4e.firebaseapp.com",
  projectId: "web-app-33d4e",
  storageBucket: "web-app-33d4e.firebasestorage.app",
  messagingSenderId: "935134730594",
  appId: "1:935134730594:web:ab0c582f16aae94dff743b",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
