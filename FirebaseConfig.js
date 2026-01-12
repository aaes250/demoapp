import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAqy2ReRKzJB2xZQX9DDc8QpO9gfoJJzDY",
  authDomain: "praticals-62763.firebaseapp.com",
  projectId: "praticals-62763",
  storageBucket: "praticals-62763.appspot.com",
  messagingSenderId: "217251830822",
  appId: "1:217251830822:web:4a16d42fc41f1faccc5ae7",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ EXPORT AUTH (THIS WAS MISSING!)
export const auth = getAuth(app);
