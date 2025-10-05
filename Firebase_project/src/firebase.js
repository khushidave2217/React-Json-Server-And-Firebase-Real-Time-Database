import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCNVzBDqFhqrvbp5obEt8qfx7ecLp1_4t8",
  authDomain: "fir-crud-e8c1e.firebaseapp.com",
  projectId: "fir-crud-e8c1e",
 storageBucket: "fir-crud-e8c1e.appspot.com",
  messagingSenderId: "491225128541",
  appId: "1:491225128541:web:27fe6cea2de2104772b7b4",
  measurementId: "G-RC1XHY9NBK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
