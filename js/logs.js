import { db, auth } from "./firebase-config.js";

import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    collection,
    getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const tbody =
document.querySelector("#logsTable tbody");

onAuthStateChanged(auth, async(user)=>{

    if(!user){
        window.location.href="login.html";
        return;
    }

    loadLogs(user);

});

async function loadLogs(user){

    const snapshot =
    await getDocs(collection(db,"logs"));

    tbody.innerHTML="";

    snapshot.forEach((log)=>{

        const data = log.data();

        if(data.userId !== user.uid)
        return;

        const row =
        document.createElement("tr");

        let date = "N/A";

        if(data.timestamp){
            date = new Date(
                data.timestamp.seconds * 1000
            ).toLocaleString();
        }

        row.innerHTML=`
        <td>${data.action}</td>
        <td>${date}</td>
        `;

        tbody.appendChild(row);

    });

}