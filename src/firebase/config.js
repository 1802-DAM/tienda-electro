
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { browserLocalPersistence, initializeAuth } from "firebase/auth/cordova";


const firebaseConfig = {
  apiKey: "AIzaSyCoYuH_L3YnHFWOVJKROMD6vVlE-nLCqdw",
  authDomain: "electro-productos-d6c20.firebaseapp.com",
  projectId: "electro-productos-d6c20",
  storageBucket: "electro-productos-d6c20.firebasestorage.app",
  messagingSenderId: "520049981028",
  appId: "1:520049981028:web:f90ece13c536cc10f49171",
  measurementId: "G-CJ3WK3WW41"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = initializeAuth(app, {
  persistence: browserLocalPersistence
});
export const storage = getStorage(app);