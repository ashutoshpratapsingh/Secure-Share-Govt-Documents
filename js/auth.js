import { auth, db } from "./firebase-config.js";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", async(e)=>{

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const mobile = document.getElementById("mobile").value;
const aadhaar = document.getElementById("aadhaar").value;
const password = document.getElementById("password").value;
const confirmPassword = document.getElementById("confirmPassword").value;

if(password !== confirmPassword){
    alert("Passwords do not match");
    return;
}

try{

const userCredential =
await createUserWithEmailAndPassword(
auth,
email,
password
);

const user = userCredential.user;

await setDoc(doc(db,"users",user.uid),{

name,
email,
mobile,
aadhaar,
verified:false,
createdAt:new Date()

});

await sendEmailVerification(user);

alert(
"Registration Successful. Verification email sent."
);

window.location.href="login.html";

}
catch(error){

alert(error.message);

}

});

}