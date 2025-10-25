import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBskcJSPRv1J7HkVxsFRzrCAaZ7oumm6ZA',
  authDomain: 'edumentor-79784.firebaseapp.com',
  projectId: 'edumentor-79784',
  storageBucket: 'edumentor-79784.firebasestorage.app',
  messagingSenderId: '113390294553',
  appId: '1:113390294553:web:064cc2d139395eb2eb7c88',
  measurementId: 'G-GXKB0EKHHR'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
