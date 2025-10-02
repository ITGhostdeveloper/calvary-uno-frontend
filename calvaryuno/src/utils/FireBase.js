import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBNvIU6YTNuvpgjv9pwuqO9_FetOP-dQww",
  authDomain: "calvarychurchuno.firebaseapp.com",
  projectId: "calvarychurchuno",
  storageBucket: "calvarychurchuno.firebasestorage.app",
  messagingSenderId: "688834511471",
  appId: "1:688834511471:web:169a5e52d12ea02bff839a",
  measurementId: "G-R6YMQPGQ1J"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);