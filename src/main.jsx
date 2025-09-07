import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAdwsdf6e9i26qrPRMhXLbPYY4ZzjRP_I8",
  authDomain: "hemanthk-halaharavi-portfolio.firebaseapp.com",
  projectId: "hemanthk-halaharavi-portfolio",
  storageBucket: "hemanthk-halaharavi-portfolio.firebasestorage.app",
  messagingSenderId: "399135998440",
  appId: "1:399135998440:web:99d7187b8c1c7ee2f5e45d",
  measurementId: "G-F3EFSE597K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);


createRoot(document.getElementById('root')).render(

    <App />
  ,
)
