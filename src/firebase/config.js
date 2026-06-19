import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA-B26HqZbQBeKOWAHynRQaWpFaROSN2Hk",
  authDomain: "fashion-stylist-ai-3d2ad.firebaseapp.com",
  projectId: "fashion-stylist-ai-3d2ad",
  storageBucket: "fashion-stylist-ai-3d2ad.firebasestorage.app",
  messagingSenderId: "225039954592",
  appId: "1:225039954592:web:e0665a74ce38ac1dae0fc5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
