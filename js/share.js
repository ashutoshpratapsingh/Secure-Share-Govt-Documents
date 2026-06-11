import { db, auth } from "./firebase-config.js";
import { logAction } from "./logger.js";

import {
collection,
getDocs,
addDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const documentSelect =
document.getElementById("documentSelect");

const shareForm =
document.getElementById("shareForm");

async function loadDocuments(){

const snapshot =
await getDocs(collection(db,"documents"));

snapshot.forEach(docItem=>{

const data = docItem.data();

if(data.userId !== auth.currentUser.uid)
return;

const option =
document.createElement("option");

option.value = docItem.id;
option.textContent =
data.docName + " (" + data.docType + ")";

documentSelect.appendChild(option);

});

}

loadDocuments();

shareForm.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const documentId =
documentSelect.value;

const receiverEmail =
document.getElementById("receiverEmail").value;

await addDoc(
collection(db,"shares"),
{
senderId:auth.currentUser.uid,
receiverEmail,
documentId,
sharedAt:new Date()
}
);

await logAction("Document Shared");

alert("Document Shared Successfully");

shareForm.reset();

});