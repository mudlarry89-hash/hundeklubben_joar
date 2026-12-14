import './style.css'

import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDoc, doc, getDocs, Timestamp } from "firebase/firestore";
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
const addDogBnt = document.querySelector<HTMLButtonElement>("#add-dog-bnt")
const usernameDisplay = document.querySelector<HTMLButtonElement>("#usernamedisplay")
const logOutBtn = document.querySelector<HTMLButtonElement>("#log-out-button")
const yourDogs = document.querySelector<HTMLButtonElement>("#your-dogs")




// event listeners
addDogBnt?.addEventListener("click", addDogFunk)
logOutBtn?.addEventListener("click", logOutFunk)




// runcode




// functions

function addDogFunk() {
    const name: string = dogNameInp.value
    const race: string = dogRaceInp.value
    const birth: Date = new Date(dogBirthInp.value)

    addDoc(collection(db, "users", auth.currentUser!.uid, "dogs"), {
        name: name,
        breed: race,
        birth: birth,
    })
    .then(() => {
        console.log("Dog added successfully!")
        window.location.reload()
    })
    .catch((error) => {
        console.error(error.message)
    })
}

async function getUsername() {
    const docRef = doc(db, "users", auth.currentUser!.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        usernameDisplay.textContent = docSnap.get("username");
    } else {
        // docSnap.data() will be undefined in this case
        console.log("No such document!");
    }
}

function getAgeBtwin(dateString: Date): Number {
    const today = new Date();
    const birthDate = dateString;
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}


function logOutFunk() {
    const auth = getAuth();
    signOut(auth).then(() => {
        // Sign-out successful.
        location.reload()

    }).catch((error) => {
        // An error happened.
        console.error(error.code)
    });
}


async function loadDogs() {
    const querySnapshot = await getDocs(collection(db, "users", auth.currentUser!.uid, "dogs"));
    if (!querySnapshot.empty) {
    yourDogs.innerHTML = ""
    }

    querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        console.log(doc.id, " => ", doc.data());

        const birthVar = doc.get("birth").toDate()


        const dogAge: number =  getAgeBtwin(birthVar)

        //thingee that shows the data
        yourDogs.innerHTML += `
            <div class="item" id=${doc.data().id}">
            <p>navn: ${doc.get("name")} </p>
            <p>hunder er ${dogAge} år gammel</p>
            <p>rasse: ${doc.get("breed")} </p>
            </div>`;

    });
}



























// default code

onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("logged in")
        getUsername()
        loadDogs()

    } else {
        console.log("logged out")
        window.location.href = "/"
    }
});