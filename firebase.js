// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAalUtGf_yYyqmfCsdZGzDgKgFNjJxa2ps",
  authDomain: "ferox-team.firebaseapp.com",
  databaseURL: "https://ferox-team-default-rtdb.firebaseio.com",
  projectId: "ferox-team",
  storageBucket: "ferox-team.firebasestorage.app",
  messagingSenderId: "379214399840",
  appId: "1:379214399840:web:1362b50837ade4f19f7605",
  measurementId: "G-PGZ5CPLWVQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);