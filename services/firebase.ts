import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAhuTqACrmAdsgLTV1U3ANHoOXtm8k6eC0",
  authDomain: "e-commerce-jewels.firebaseapp.com",
  projectId: "e-commerce-jewels",
  storageBucket: "e-commerce-jewels.firebasestorage.app",
  messagingSenderId: "468097823509",
  appId: "1:468097823509:web:78c3fb9f96a05425faaf1c",
  measurementId: "G-HTTCX19YXX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
