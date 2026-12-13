import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { db } from "./firebase";
export function subscribeNotifications(uid,onData,onError){if(!db)throw new Error("Firebase MON CHANTIER n'est pas configuré.");if(!uid)throw new Error("Connexion requise.");return onSnapshot(query(collection(db,"notifications"),where("userId","==",uid),orderBy("createdAt","desc")),s=>onData(s.docs.map(d=>({id:d.id,...d.data()}))),onError);}
