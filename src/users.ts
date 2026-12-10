import './style.css'

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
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
const db = getFirestore(app);



// ui ellements
const dogNameInp = document.querySelector<HTMLInputElement>("#dog-name-inp")
const dogBirthInp = document.querySelector<HTMLInputElement>("#dog-birth-inp")
const dogRaceInp = document.querySelector<HTMLInputElement>("#dog-race-inp")
const addDogBnt = document.querySelector<HTMLButtonElement>("#add-dog-btn")





// event listeners
addDogBnt?.addEventListener("click", addDogFunk)





// runcode




// functions

function addDogFunk() {
    const name: string = dogNameInp
    const race: string = dogRaceInp
    const birth: Date = dogBirthInp

    addDoc(collection(db, "users", auth.currentUser!.uid, "dogs"), {
        name: name,
        breed: race,
        birth: birth
    })
}






























const UsernameInp = document.querySelector<HTMLInputElement>("#username-input")





// default code

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("logged in")

    } else {
        console.log("logged out")
        window.location.href = "/"
    }
});