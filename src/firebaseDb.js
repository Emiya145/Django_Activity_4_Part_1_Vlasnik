// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCW1IXuxbL_wuPIwYunMbNmSYXJpFdEnew",
  authDomain: "quasartodolist-621c4.firebaseapp.com",
  projectId: "quasartodolist-621c4",
  storageBucket: "quasartodolist-621c4.firebasestorage.app",
  messagingSenderId: "829169291718",
  appId: "1:829169291718:web:116bd7954a7b99935922c7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export default db;