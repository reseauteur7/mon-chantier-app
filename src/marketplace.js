import { addDoc, collection, doc, getDoc, getDocs, limit, onSnapshot, orderBy, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "./firebase";

const requireDb = () => { if (!db) throw new Error("Firebase MON CHANTIER n'est pas configuré."); return db; };
export const MARKET_CATEGORIES = ["parcelle", "immobilier", "chantier", "travaux", "materiaux", "pro"];
export const LISTING_STATUSES = ["pending", "approved", "rejected", "modification_requested", "sold", "closed", "expired", "suspended"];
export const REPORT_REASONS = ["fraud", "inappropriate", "spam", "unsafe", "other"];

export async function submitMarketplaceListing({ ownerId, category, title, description, location, price = "", currency = "XOF", imageUrls = [], contactPhone = "", listingType = "offer" }) {
  requireDb();
  if (!ownerId) throw new Error("Connexion requise.");
  if (!MARKET_CATEGORIES.includes(category)) throw new Error("Catégorie invalide.");
  const clean = { ownerId, category, listingType, title: title.trim(), description: description.trim(), location: location.trim(), price: String(price).trim(), currency, imageUrls: imageUrls.slice(0, 8), contactPhone: contactPhone.trim(), status: "pending", createdAt: serverTimestamp(), updatedAt: serverTimestamp() };
  if (!clean.title || !clean.description || !clean.location) throw new Error("Titre, description et localisation sont obligatoires.");
  if (clean.title.length > 100 || clean.description.length > 2000 || clean.location.length > 160) throw new Error("Un champ dépasse la longueur autorisée.");
  const ref = await addDoc(collection(db, "listings"), clean);
  return ref.id;
}
export async function subscribeMarketplaceListings({ category = "all", onData, onError, pageSize = 30 }) {
  requireDb();
  const constraints = [where("status", "==", "approved"), orderBy("createdAt", "desc"), limit(pageSize)];
  if (category !== "all") constraints.unshift(where("category", "==", category));
  return onSnapshot(query(collection(db, "listings"), ...constraints), snap => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))), onError);
}
export async function getListingDetails(id) {
  requireDb(); const snap = await getDoc(doc(db, "listings", id));
  if (!snap.exists()) throw new Error("Cette annonce n'existe plus.");
  return { id: snap.id, ...snap.data() };
}
export async function getMyMarketplaceListings(uid) {
  requireDb(); if (!uid) throw new Error("Connexion requise.");
  const snap = await getDocs(query(collection(db, "listings"), where("ownerId", "==", uid), orderBy("createdAt", "desc")));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
export async function requestListingModification(id, uid, changes) {
  requireDb(); if (!id || !uid) throw new Error("Annonce ou utilisateur manquant.");
  const ref = doc(db, "listings", id); const snap = await getDoc(ref);
  if (!snap.exists() || snap.data().ownerId !== uid) throw new Error("Vous ne pouvez modifier que vos annonces.");
  const allowed = ["title", "description", "location", "price", "currency", "imageUrls", "contactPhone", "category"];
  const clean = Object.fromEntries(Object.entries(changes).filter(([k]) => allowed.includes(k)));
  clean.status = "pending"; clean.updatedAt = serverTimestamp();
  await updateDoc(ref, clean);
}
export async function moderateListing(id, moderatorId, decision, reason = "") {
  requireDb(); if (!id || !moderatorId) throw new Error("Accès modérateur requis.");
  if (!["approved", "rejected", "modification_requested", "suspended"].includes(decision)) throw new Error("Décision invalide.");
  await updateDoc(doc(db, "listings", id), { status: decision, moderationReason: reason.trim().slice(0, 500), moderatedBy: moderatorId, moderatedAt: serverTimestamp(), updatedAt: serverTimestamp() });
}
export async function createListingReport({ listingId, reporterId, reason, details = "" }) {
  requireDb(); if (!listingId || !reporterId || !REPORT_REASONS.includes(reason)) throw new Error("Signalement incomplet.");
  await addDoc(collection(db, "reports"), { listingId, reporterId, reason, details: details.trim().slice(0, 500), status: "open", createdAt: serverTimestamp() });
}
