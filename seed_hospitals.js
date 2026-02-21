import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc, addDoc, collection, Timestamp } from "firebase/firestore";

// Config from your project
const firebaseConfig = {
    apiKey: "AIzaSyDcthCRtZksjgdPWmTQ7mqbWeBDNDqxV9M",
    authDomain: "blood-care-3fdde.firebaseapp.com",
    projectId: "blood-care-3fdde",
    storageBucket: "blood-care-3fdde.firebasestorage.app",
    messagingSenderId: "687798961423",
    appId: "1:687798961423:web:b2b2c780b292d8056c6a7a",
    measurementId: "G-0D3EV5Z12R"
};

// Initialize Firebase (No Analytics to avoid window error in Node)
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const hospitals = [
    {
        name: "Apollo Hospitals",
        email: "apollo@bloodcare.com",
        password: "password123",
        phone: "040-23607777",
        address: "Jubilee Hills, Hyderabad, Telangana",
        location: { latitude: 17.4326, longitude: 78.4071 },
        inventory: [
            { bloodGroup: 'A+', quantity: 15 },
            { bloodGroup: 'O+', quantity: 20 },
            { bloodGroup: 'B-', quantity: 5 }
        ]
    },
    {
        name: "Neelima Hospitals",
        email: "neelima@bloodcare.com",
        password: "password123",
        phone: "040-23046666",
        address: "Sanath Nagar, Hyderabad, Telangana",
        location: { latitude: 17.4565, longitude: 78.4464 },
        inventory: [
            { bloodGroup: 'AB+', quantity: 8 },
            { bloodGroup: 'O-', quantity: 12 },
            { bloodGroup: 'A-', quantity: 7 }
        ]
    },
    {
        name: "Yashoda Hospitals",
        email: "yashoda@bloodcare.com",
        password: "password123",
        phone: "040-45678900",
        address: "Somajiguda, Hyderabad, Telangana",
        location: { latitude: 17.4229, longitude: 78.4608 },
        inventory: [
            { bloodGroup: 'B+', quantity: 25 },
            { bloodGroup: 'A+', quantity: 10 },
            { bloodGroup: 'O+', quantity: 30 }
        ]
    },
    {
        name: "KIMS Hospitals",
        email: "kims@bloodcare.com",
        password: "password123",
        phone: "040-44885000",
        address: "Secunderabad, Telangana",
        location: { latitude: 17.4399, longitude: 78.4983 },
        inventory: [
            { bloodGroup: 'AB-', quantity: 4 },
            { bloodGroup: 'O+', quantity: 18 },
            { bloodGroup: 'A+', quantity: 12 }
        ]
    }
];

async function seedHospitals() {
    console.log("Starting Hospital Seeding...");

    for (const hospital of hospitals) {
        try {
            console.log(`Processing ${hospital.name}...`);
            let user;

            // Try to create user
            try {
                const userCredential = await createUserWithEmailAndPassword(auth, hospital.email, hospital.password);
                user = userCredential.user;
                console.log(`  - Created user account: ${user.uid}`);
            } catch (error) {
                if (error.code === 'auth/email-already-in-use') {
                    console.log(`  - User already exists, logging in...`);
                    const userCredential = await signInWithEmailAndPassword(auth, hospital.email, hospital.password);
                    user = userCredential.user;
                } else {
                    throw error;
                }
            }

            // Create/Update User Profile in Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                name: hospital.name,
                email: hospital.email,
                phone: hospital.phone,
                role: 'hospital',
                bloodGroup: null,
                address: hospital.address,
                location: hospital.location,
                createdAt: new Date() // Updates timestamp on re-seed
            });
            console.log(`  - Updated Profile.`);

            // Add Inventory Items
            // Note: We are strictly adding new docs here. In a real seed script you might wipe old ones first.
            // For safety, we'll just add them.
            for (const item of hospital.inventory) {
                await addDoc(collection(db, 'inventory'), {
                    hospitalId: user.uid,
                    hospitalName: hospital.name,
                    hospitalAddress: hospital.address,
                    location: hospital.location,
                    bloodGroup: item.bloodGroup,
                    quantity: item.quantity,
                    lastUpdated: Timestamp.now()
                });
            }
            console.log(`  - Added ${hospital.inventory.length} inventory items.`);

        } catch (error) {
            console.error(`Error processing ${hospital.name}:`, error.message);
        }
    }

    console.log("\nSeeding Complete!");
    console.log("You can now login with:");
    console.log("  Email: apollo@bloodcare.com");
    console.log("  Password: password123");
    process.exit(0);
}

seedHospitals();
