import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore";

export const saveWardrobe = async (uid, item) => {
  const userIdentifier = uid || "guest";
  const newItem = {
    uid: userIdentifier,
    category: item.category || "Top",
    title: item.title || "Wardrobe Item",
    imageUrl: item.imageUrl || null,
    date: new Date().toISOString(),
    ...item
  };

  try {
    const docRef = await addDoc(collection(db, "wardrobe"), newItem);
    return { id: docRef.id, ...newItem };
  } catch (err) {
    console.warn("Firestore saveWardrobe failed, fallback to localStorage", err);
    const wardrobe = JSON.parse(localStorage.getItem("wardrobeItems") || "[]");
    const localItem = { id: Date.now().toString(), ...newItem };
    wardrobe.unshift(localItem);
    localStorage.setItem("wardrobeItems", JSON.stringify(wardrobe));
    return localItem;
  }
};

export const getWardrobe = async (uid) => {
  const userIdentifier = uid || "guest";
  try {
    const q = query(
      collection(db, "wardrobe"),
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
    console.warn("Firestore getWardrobe failed, fallback to localStorage", err);
  }
  return JSON.parse(localStorage.getItem("wardrobeItems") || "[]");
};

export const deleteWardrobeItem = async (id) => {
  try {
    if (id) {
      await deleteDoc(doc(db, "wardrobe", id));
    }
  } catch (err) {
    console.warn("Firestore deleteWardrobeItem failed, fallback to localStorage", err);
  }
  const wardrobe = JSON.parse(localStorage.getItem("wardrobeItems") || "[]");
  const updated = wardrobe.filter((item) => item.id !== id);
  localStorage.setItem("wardrobeItems", JSON.stringify(updated));
  return true;
};
