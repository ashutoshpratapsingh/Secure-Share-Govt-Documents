// Firebase SDK Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsYiIrU-qvZkCOC1hD7kKAOHeBP8yUmHE",
  authDomain: "share-documents-83ffa.firebaseapp.com",
  projectId: "share-documents-83ffa",
  storageBucket: "share-documents-83ffa.firebasestorage.app",
  messagingSenderId: "720840994264",
  appId: "1:720840994264:web:5eb3ff883abedfa16596ad"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };