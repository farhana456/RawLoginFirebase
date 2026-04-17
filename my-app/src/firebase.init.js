// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD0y2wN8ZrtA2RFsOOCuYRD2cS-RxxJ6Jo",
  authDomain: "rawlogin-36604.firebaseapp.com",
  projectId: "rawlogin-36604",
  storageBucket: "rawlogin-36604.firebasestorage.app",
  messagingSenderId: "108758742460",
  appId: "1:108758742460:web:faf6be1c216254457627b9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth; 