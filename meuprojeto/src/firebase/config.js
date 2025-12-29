import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBIyNO-W5zokyq3-geS0uNr7hlDMeECRus",
  authDomain: "costec-cgtics.firebaseapp.com",
  projectId: "costec-cgtics",
  storageBucket: "costec-cgtics.firebasestorage.app",
  messagingSenderId: "712174430052",
  appId: "1:712174430052:web:0aa5fb0f60db59e4ed7c71"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
