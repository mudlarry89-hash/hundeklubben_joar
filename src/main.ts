import './style.css'

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAPdao40KmwZat5blpfmTw294b52ZlZ7c4",
    authDomain: "innlogging-809c1.firebaseapp.com",
    projectId: "innlogging-809c1",
    storageBucket: "innlogging-809c1.firebasestorage.app",
    messagingSenderId: "332743097403",
    appId: "1:332743097403:web:45a6106ff6dce6578db01e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db =getFirestore(app);


/* === UI - Elementer === */

const loggedInView = document.querySelector<HTMLDivElement>("#logged-in-view")
const loggedOutView = document.querySelector<HTMLDivElement>("#logged-out-view")
const signInBnt = document.querySelector<HTMLButtonElement>("#sign-in-btn")
const registerBtn = document.querySelector<HTMLButtonElement>("#register-btn")
const emailInput = document.querySelector<HTMLInputElement>("#email-input")
const passwordInput = document.querySelector<HTMLInputElement>("#password-input")

/* === Event listerner === */
signInBnt?.addEventListener("click", authSignInWithEmail)
registerBtn?.addEventListener("click", authRegisterWithEmail)

/* == run code == */
showLoggedOutView()














/** === funk */
function authSignInWithEmail() {
    console.log("sign in with email")
   

    const auth = getAuth();
    const password: string = passwordInput.value
    const email: string = emailInput.value
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
        });
    showLoggedInView()
}
function authRegisterWithEmail() {
    console.log("registerd with email")
    const password: string = passwordInput.value
    const email: string = emailInput.value
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            // ..
        });

    emailInput.value = ""
    passwordInput.value = ""
    showLoggedInView()

}

/* == UI funk == */
function showLoggedInView() {
    loggedInView.style.display = "flex"
    loggedOutView.style.display = "none"
}
function showLoggedOutView() {
    if (loggedInView) {
        loggedInView.style.display = "none"
    }
    if (loggedOutView) {
        loggedOutView.style.display = "flex"
    }
    
    
}

//await addDoc(collection(db, "users"), {
//    firstName: "john",
//    lastName: "zorn",
//    noOfDogs: "67"
//
//})
const firstNameInp = document.querySelector<HTMLInputElement>("#first-name-inp")

const lastNameInp = document.querySelector<HTMLInputElement>("#last-name-inp")

const noOfDogsInp = document.querySelector<HTMLInputElement>("#no-of-dogs-inp")

const addToDbBtn = document.querySelector<HTMLButtonElement>("#add-to-db-btn")


addToDbBtn?.addEventListener("click", addToDb)

async function addToDb() {
    const firstName: string = firstNameInp.value
    const lastName: string = lastNameInp.value
    const noOfDogs: number = Number(noOfDogsInp.value)

    await addDoc(collection(db, "users"), {
        firstName: firstName,
        lastName: lastName,
        noOfDogs: noOfDogs
    })
}