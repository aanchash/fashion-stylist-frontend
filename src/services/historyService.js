import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
  orderBy
} from "firebase/firestore";

// ─── HISTORY SERVICE ─────────────────────────────────────────

export const saveHistory = async (uid, data) => {
  const userIdentifier = uid || "guest";
  const newEntry = {
    uid: userIdentifier,
    date: new Date().toISOString(),
    ...data,
  };

  try {
    const docRef = await addDoc(collection(db, "history"), newEntry);
    return { id: docRef.id, ...newEntry };
  } catch (err) {
    console.warn("Firestore saveHistory failed, falling back to localStorage", err);
    const history = JSON.parse(localStorage.getItem("recommendationHistory") || "[]");
    const localEntry = { id: Date.now().toString(), ...newEntry };
    history.unshift(localEntry);
    localStorage.setItem("recommendationHistory", JSON.stringify(history));
    return localEntry;
  }
};

export const getHistory = async (uid) => {
  const userIdentifier = uid || "guest";
  try {
    const q = query(
      collection(db, "history"),
      where("uid", "==", userIdentifier)
    );
    const querySnapshot = await getDocs(q);
    const items = [];
    querySnapshot.forEach((docSnap) => {
      items.push({ id: docSnap.id, ...docSnap.data() });
    });
    // Sort in memory by date descending
    items.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
    if (items.length > 0) return items;
  } catch (err) {
    console.warn("Firestore getHistory failed, falling back to localStorage", err);
  }
  return JSON.parse(localStorage.getItem("recommendationHistory") || "[]");
};

export const deleteHistory = async (id) => {
  try {
    if (id) {
      await deleteDoc(doc(db, "history", id));
    }
  } catch (err) {
    console.warn("Firestore deleteHistory failed, fallback to localStorage", err);
  }
  const history = JSON.parse(localStorage.getItem("recommendationHistory") || "[]");
  const updated = history.filter((item) => item.id !== id);
  localStorage.setItem("recommendationHistory", JSON.stringify(updated));
  return true;
};

// ─── SAVED LOOKS SERVICE ─────────────────────────────────────

export const saveLook = async (uid, lookData) => {
  const userIdentifier = uid || "guest";
  const newLook = {
    uid: userIdentifier,
    date: new Date().toISOString(),
    ...lookData
  };

  try {
    const docRef = await addDoc(collection(db, "saved_looks"), newLook);
    return { id: docRef.id, ...newLook };
  } catch (err) {
    console.warn("Firestore saveLook failed, fallback to localStorage", err);
    const saved = JSON.parse(localStorage.getItem("savedLooks") || "[]");
    const localEntry = { id: Date.now().toString(), ...newLook };
    saved.unshift(localEntry);
    localStorage.setItem("savedLooks", JSON.stringify(saved));
    return localEntry;
  }
};

export const getSavedLooks = async (uid) => {
  const userIdentifier = uid || "guest";
  try {
    const q = query(
      collection(db, "saved_looks"),
      where("uid", "==", userIdentifier)
    );
    const querySnapshot = await getDocs(q);
    const items = [];
    querySnapshot.forEach((docSnap) => {
      items.push({ id: docSnap.id, ...docSnap.data() });
    });
    items.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
    if (items.length > 0) return items;
  } catch (err) {
    console.warn("Firestore getSavedLooks failed, fallback to localStorage", err);
  }
  return JSON.parse(localStorage.getItem("savedLooks") || "[]");
};

export const deleteSavedLook = async (id) => {
  try {
    if (id) {
      await deleteDoc(doc(db, "saved_looks", id));
    }
  } catch (err) {
    console.warn("Firestore deleteSavedLook failed, fallback to localStorage", err);
  }
  const saved = JSON.parse(localStorage.getItem("savedLooks") || "[]");
  const updated = saved.filter((item, index) => item.id !== id && index !== id);
  localStorage.setItem("savedLooks", JSON.stringify(updated));
  return true;
};
