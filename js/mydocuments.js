import { db, auth } from "./firebase-config.js";

import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    collection,
    getDocs,
    deleteDoc,
    updateDoc,
    doc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { logAction } from "./logger.js";

const tbody =
document.querySelector("#documentsTable tbody");

onAuthStateChanged(auth, async(user)=>{

    if(!user){
        window.location.href="login.html";
        return;
    }

    loadDocuments(user);

});

async function loadDocuments(user){

    const snapshot =
    await getDocs(collection(db,"documents"));

    tbody.innerHTML="";

    snapshot.forEach((documentItem)=>{

        const data = documentItem.data();

        if(data.userId !== user.uid)
        return;

        const row =
        document.createElement("tr");

        row.innerHTML=`
        <td>${data.docName}</td>
        <td>${data.docType}</td>
        <td>${data.fileName}</td>
        <td>
            <button class="edit-btn"
            data-id="${documentItem.id}">
            Edit
            </button>

            <button class="delete-btn"
            data-id="${documentItem.id}">
            Delete
            </button>
        </td>
        `;

        tbody.appendChild(row);

    });

    // Edit

    document.querySelectorAll(".edit-btn")
    .forEach(btn=>{

        btn.addEventListener("click",
        async()=>{

            const id =
            btn.getAttribute("data-id");

            const newName =
            prompt("Enter New Document Name");

            const newType =
            prompt("Enter New Document Type");

            if(!newName || !newType)
            return;

            await updateDoc(
                doc(db,"documents",id),
                {
                    docName:newName,
                    docType:newType
                }
            );

            await logAction(
            "Document Updated"
            );

            alert("Updated");

            loadDocuments(user);

        });

    });

    // Delete

    document.querySelectorAll(".delete-btn")
    .forEach(btn=>{

        btn.addEventListener("click",
        async()=>{

            const id =
            btn.getAttribute("data-id");

            await deleteDoc(
                doc(db,"documents",id)
            );

            await logAction(
            "Document Deleted"
            );

            alert("Deleted");

            loadDocuments(user);

        });

    });

}