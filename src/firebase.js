// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCOtK5By8-eoX0QsuxTELMFnnLSBmyHL4Q",
  authDomain: "test-workshop-cdc6e.firebaseapp.com",
  projectId: "test-workshop-cdc6e",
  storageBucket: "test-workshop-cdc6e.firebasestorage.app",
  messagingSenderId: "504706091516",
  appId: "1:504706091516:web:349a54f0cf0c3c2acd0a79",
  measurementId: "G-XSNYVNCYQ4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
