import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7xedLMYZ18jSsWxPvNNL9LUBOIjjYpD0",
  authDomain: "projetoweb2704.firebaseapp.com",
  projectId: "projetoweb2704",
  storageBucket: "projetoweb2704.firebasestorage.app",
  messagingSenderId: "533547904603",
  appId: "1:533547904603:web:fc4926c2b8a1f3f287d97e",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
