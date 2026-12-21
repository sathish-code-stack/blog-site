// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyB64k-C9vhWjLQhbqyDRa1ZAE1pQX1Kvwk",
  authDomain: "blog-app-5398d.firebaseapp.com",
  projectId: "blog-app-5398d",
  storageBucket: "blog-app-5398d.firebasestorage.app",
  messagingSenderId: "90878121700",
  appId: "1:90878121700:web:36b69b2cc9927e3f7a7ef1",
  measurementId: "G-3QV2NZ92V7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth