import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"


const firebaseConfig = {
  apiKey: "AIzaSyDBayYoakSE-b5iHHCSfmptE2P2SZ8vqT0",
  authDomain: "blog-app-283d2.firebaseapp.com",
  projectId: "blog-app-283d2",
  storageBucket: "blog-app-283d2.firebasestorage.app",
  messagingSenderId: "184439713891",
  appId: "1:184439713891:web:5244e448021aba36cc8856",
  measurementId: "G-D97P4YSEW9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export default auth