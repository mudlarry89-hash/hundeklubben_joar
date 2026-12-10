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


/* === UI - Elementer === */
const UsernameInp = document.querySelector<HTMLInputElement>("#username-input")
const createAcountBtn = document.querySelector<HTMLInputElement>("#create-acount-btn")
const showNameInp = document.querySelector<HTMLDivElement>("#names-input")
const loggedInView = document.querySelector<HTMLDivElement>("#logged-in-view")
const loggedOutView = document.querySelector<HTMLDivElement>("#logged-out-view")
const signInBnt = document.querySelector<HTMLButtonElement>("#sign-in-btn")
const registerBtn = document.querySelector<HTMLButtonElement>("#register-btn")
const emailInput = document.querySelector<HTMLInputElement>("#email-input")
const passwordInput = document.querySelector<HTMLInputElement>("#password-input")
const returnToLogin = document.querySelector<HTMLButtonElement>("#return-to-login-page")


const noOfDogsInp = document.querySelector<HTMLInputElement>("#no-of-dogs-inp")
const dateOfBirthInp = document.querySelector<HTMLInputElement>("#date-of-birth-inp")

const addToDbBtn = document.querySelector<HTMLButtonElement>("#add-to-db-btn")


/* === Event listerner === */
signInBnt?.addEventListener("click", authSignInWithEmail)
registerBtn?.addEventListener("click", authRegisterWithEmail)
addToDbBtn?.addEventListener("click", addToDb)
createAcountBtn?.addEventListener("click", createUser)
returnToLogin?.addEventListener("click", dontShowNameInpView)

/* == run code == */
showLoggedOutView()














/** === funk */
function authSignInWithEmail() {
    console.log("sign in with email")



    const password: string = passwordInput.value
    const email: string = emailInput.value
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in 
            showLoggedInView()
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorMessage)
            console.log(errorMessage)
        });
}

function authRegisterWithEmail() {
    console.log("registerd with email")
    const password: string = passwordInput.value
    const email: string = emailInput.value
    showNameInpView()
    //make button create user work for making users
}




function createUser() {
    const userNameVar:string = UsernameInp.value
    if (!userNameVar) {
        alert("ingen brukernavn oplyst")
        return
        
    }
    const email:string = emailInput.value
    const password:string = passwordInput.value
    createUserWithEmailAndPassword(auth, email, password)


        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
           
            saveUsername(userNameVar)
           
            emailInput.value = ""
            passwordInput.value = ""
            UsernameInp.value = ""
            
            
            
            
            
            
            
            showLoggedInView(
            )

            
            // ...
            
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorMessage)
            console.log(errorMessage)
            // ..
        }); 
}






/* == UI funk == */

function showLoggedInView() {
    loggedInView.style.display = "block"
    loggedOutView.style.display = "none"
    window.location.href = '/users.html'
}
function showLoggedOutView() {
    if (loggedInView) {
        loggedInView.style.display = "none"
    }
    if (loggedOutView) {
        loggedOutView.style.display = "block"
    }


}
function showNameInpView() {
    showNameInp.style.display = "block"
    signInBnt.style.display = "none"
    registerBtn.style.display = "none"
}

function dontShowNameInpView() {
    showNameInp.style.display = "none"
    signInBnt.style.display = "block"
    registerBtn.style.display = "block"
}

//await addDoc(collection(db, "users"), {
//    firstName: "john",
//    lastName: "zorn",
//    noOfDogs: "67"
//
//})

async function addUserToDb() {
    const UsernameInp: string = usernamein.value


    await addDoc(collection(db, "users"), {

        dateOfBirth: dateOfBirth
//make user creation
    })
}

async function saveUsername(username) {
  await setDoc(doc(db, "users", auth.currentUser!.uid), {
    username: username,
    createdAt: new Date()
  });
}







async function addToDb() {
    const firstName: string = firstNameInp.value
    const dateOfBirth: date = date(dateOfBirthInp.value)

    await addDoc(collection(db, "users"), {
        firstName: firstName,
        dateOfBirth: dateOfBirth
   // make dogs get added to the database
    })
}
onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("logged in")

    } else {
        console.log("logged out")
        window.location.href = "/"
    }
});
/*     createUserWithEmailAndPassword(auth, email, password)

        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            emailInput.value = ""
            passwordInput.value = ""
            // ...
            
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorMessage)
            console.log(errorMessage)
            // ..
        }); */