// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDcthCRtZksjgdPWmTQ7mqbWeBDNDqxV9M",
    authDomain: "blood-care-3fdde.firebaseapp.com",
    projectId: "blood-care-3fdde",
    storageBucket: "blood-care-3fdde.firebasestorage.app",
    messagingSenderId: "687798961423",
    appId: "1:687798961423:web:b2b2c780b292d8056c6a7a",
    measurementId: "G-0D3EV5Z12R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, googleProvider, analytics };
