import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBV5GHClPSQmOzBRoDCtvRyvhKF3xn5iSY",
    authDomain: "booster-paris-82a7b.firebaseapp.com",
    projectId: "booster-paris-82a7b",
    storageBucket: "booster-paris-82a7b.firebasestorage.app",
    messagingSenderId: "15761586182",
    appId: "1:15761586182:web:bebd0182b61a714d5cab87",
    measurementId: "G-8ENFDD9FVM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);