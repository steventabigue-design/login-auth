import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD3edFTKxQJrGFN4D1UQPjPzyRaq9KSPMk",
  authDomain: "login-ec8d2.firebaseapp.com",
  projectId: "login-ec8d2",
  storageBucket: "login-ec8d2.firebasestorage.app",
  messagingSenderId: "797841258377",
  appId: "1:797841258377:web:d9cc108e42133e960f5358",
  measurementId: "G-XYMLCVS5Z8",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);