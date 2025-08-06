// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAu98Wzg95BBLSQvDpberKPm6SPwneZbsg",
  authDomain: "trabajogrupo-21f1c.firebaseapp.com",
  projectId: "trabajogrupo-21f1c",
  storageBucket: "trabajogrupo-21f1c.firebasestorage.app",
  messagingSenderId: "704487179414",
  appId: "1:704487179414:web:41eb57625b436a03e76eb7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);