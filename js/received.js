import { db, auth } from "./firebase-config.js";

import {
collection,
getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const tbody =
document.querySelector("#receivedTable tbody");

async function loadReceived(){

const snapshot =
await getDocs(collection(db,"shares"));

snapshot.forEach((share)=>{

const data = share.data();

const currentUserEmail =
auth.currentUser.email;

if(data.receiverEmail !== currentUserEmail)
return;

const row =
document.createElement("tr");

row.innerHTML=`
<td>${data.documentId}</td>
<td>${data.senderId}</td>
<td>${new Date(data.sharedAt.seconds*1000)
.toLocaleDateString()}</td>
`;

tbody.appendChild(row);

});

}

loadReceived();