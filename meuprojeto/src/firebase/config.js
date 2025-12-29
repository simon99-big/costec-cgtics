// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBIyNO-W5zokyq3-geS0uNr7hlDMeECRus",
  authDomain: "costec-cgtics.firebaseapp.com",
  projectId: "costec-cgtics",
  storageBucket: "costec-cgtics.firebasestorage.app",
  messagingSenderId: "712174430052",
  appId: "1:712174430052:web:b28efcf806ff56c3ed7c71",
  measurementId: "G-1X4FV6QZ1F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);