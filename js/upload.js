import { db, auth } from "./firebase-config.js";
import { logAction } from "./logger.js";

import {
    addDoc,
    collection
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const uploadForm = document.getElementById("uploadForm");

uploadForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const docName = document.getElementById("docName").value;
    const docType = document.getElementById("docType").value;
    const file = document.getElementById("docFile").files[0];

    if (!file) {
        alert("Please select a file");
        return;
    }

    try {

        await addDoc(
            collection(db, "documents"),
            {
                docName,
                docType,
                fileName: file.name,
                userId: auth.currentUser.uid,
                uploadedAt: new Date()
            }
        );

        alert("Document Saved Successfully");
        await logAction("Document Uploaded");

        uploadForm.reset();

    }
    
    catch (error) {

        console.error(error);
        alert(error.message);

    }

});