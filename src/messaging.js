import { addDoc, collection, doc, getDoc, getDocs, onSnapshot, orderBy, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "./firebase";
const requireDb = () => { if (!db) throw new Error("Firebase MON CHANTIER n'est pas configuré."); };
export async function openListingConversation({ listingId, buyerId, sellerId }) {
  requireDb(); if (!listingId || !buyerId || !sellerId || buyerId === sellerId) throw new Error("Conversation invalide.");
  const id = [listingId, buyerId, sellerId].join("_");
  const ref = doc(db, "conversations", id); const snap = await getDoc(ref);
  if (!snap.exists()) await import("firebase/firestore").then(({ setDoc }) => setDoc(ref, { listingId, participants: [buyerId, sellerId], buyerId, sellerId, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), lastMessage: "", lastMessageAt: serverTimestamp(), unread: { [buyerId]: 0, [sellerId]: 0 } }));
  return id;
}
export function subscribeConversations(uid, onData, onError) {
  requireDb(); return onSnapshot(query(collection(db, "conversations"), where("participants", "array-contains", uid), orderBy("lastMessageAt", "desc")), snap => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))), onError);
}
export function subscribeMessages(conversationId, onData, onError) {
  requireDb(); return onSnapshot(query(collection(db, "conversations", conversationId, "messages"), orderBy("createdAt", "asc")), snap => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))), onError);
}
export async function sendConversationMessage({ conversationId, senderId, text }) {
  requireDb(); const body = text.trim(); if (!body || body.length > 3000) throw new Error("Le message doit contenir entre 1 et 3000 caractères.");
  const ref = doc(db, "conversations", conversationId); const snap = await getDoc(ref);
  if (!snap.exists() || !snap.data().participants?.includes(senderId)) throw new Error("Vous n'avez pas accès à cette conversation.");
  await addDoc(collection(ref, "messages"), { senderId, text: body, createdAt: serverTimestamp(), read: false });
  if (other) await addDoc(collection(db, "notifications"), { userId: other, senderId, type: "message", title: "Nouveau message", body: body.slice(0, 160), conversationId, listingId: snap.data().listingId, read: false, createdAt: serverTimestamp() });
  const other = snap.data().participants.find(id => id !== senderId);
  await updateDoc(ref, { lastMessage: body.slice(0, 160), lastMessageAt: serverTimestamp(), updatedAt: serverTimestamp(), ...(other ? { ["unread." + other]: (snap.data().unread?.[other] || 0) + 1 } : {}) });
}
export async function markConversationRead(conversationId, uid) {
  requireDb(); await updateDoc(doc(db, "conversations", conversationId), { ["unread." + uid]: 0 });
}
