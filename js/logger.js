import { db, auth } from "./firebase-config.js";

import {
addDoc,
collection
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function logAction(action){

try{

await addDoc(
collection(db,"logs"),
{
userId:auth.currentUser?.uid || "Guest",
action,
timestamp:new Date()
}
);

}
catch(error){

console.error(error);

}

}