import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";
const requireDb=()=>{if(!db)throw new Error("Firebase MON CHANTIER n'est pas configuré.");};
export async function getProfile(uid){requireDb();if(!uid)throw new Error("Connexion requise.");const s=await getDoc(doc(db,"users",uid));return s.exists()?{id:s.id,...s.data()}:null;}
export async function updateProfile(uid,{displayName="",phone="",photoURL=""}){requireDb();if(!uid)throw new Error("Connexion requise.");const clean={displayName:displayName.trim().slice(0,80),phone:phone.trim().slice(0,30),photoURL:photoURL.trim().slice(0,500),updatedAt:serverTimestamp()};if(!clean.displayName)throw new Error("Le nom est obligatoire.");await setDoc(doc(db,"users",uid),clean,{merge:true});}
export async function getMyRole(uid){const p=await getProfile(uid);return p?.role||"user";}
