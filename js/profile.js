import { db, auth } from "./firebase-config.js";

import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    doc,
    getDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

onAuthStateChanged(auth, async(user)=>{

    if(!user){
        window.location.href="login.html";
        return;
    }

    const userRef =
    doc(db,"users",user.uid);

    const userSnap =
    await getDoc(userRef);

    if(userSnap.exists()){

        const data =
        userSnap.data();

        document.getElementById("name").textContent =
        data.name;

        document.getElementById("email").textContent =
        data.email;

        document.getElementById("mobile").textContent =
        data.mobile;

        document.getElementById("aadhaar").textContent =
        data.aadhaar;
    }

});