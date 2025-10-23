// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBskcJSPRv1J7HkVxsFRzrCAaZ7oumm6ZA",
  authDomain: "edumentor-79784.firebaseapp.com",
  projectId: "edumentor-79784",
  storageBucket: "edumentor-79784.firebasestorage.app",
  messagingSenderId: "113390294553",
  appId: "1:113390294553:web:064cc2d139395eb2eb7c88",
  measurementId: "G-GXKB0EKHHR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);