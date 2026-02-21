import React, { createContext, useState, useEffect } from 'react';
import { auth, db, googleProvider } from '../firebase';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                // Fetch additional user data from Firestore
                const userDoc = await getDoc(doc(db, "users", currentUser.uid));
                if (userDoc.exists()) {
                    setUser({ ...currentUser, ...userDoc.data() });
                } else {
                    // Fallback if firestore record doesn't exist yet (e.g. initial google signin)
                    setUser(currentUser);
                }
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = async (email, password, role = 'user', hospitalCode = '') => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Fetch user details to verify role and hospital code
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data();

                // Verify Role
                if (userData.role !== role) {
                    await signOut(auth);
                    return {
                        success: false,
                        error: `Access denied. Please login as ${userData.role}.`
                    };
                }

                // Verify Hospital Code (Name)
                if (role === 'hospital') {
                    if (userData.name !== hospitalCode) {
                        await signOut(auth);
                        return {
                            success: false,
                            error: "Invalid Hospital Code. Please check your Hospital Name."
                        };
                    }
                }
            }

            // User state updated by onAuthStateChanged
            return { success: true };
        } catch (err) {
            console.error(err);
            return {
                success: false,
                error: err.message
            };
        }
    };

    const register = async (formData, role) => {
        try {
            const { email, password, name, phone, bloodGroup, address, location } = formData;
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Save extra details to Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                name,
                email,
                phone,
                role,
                bloodGroup: role === 'user' ? bloodGroup : null,
                address,
                location,
                createdAt: new Date()
            });

            return { success: true };
        } catch (err) {
            console.error(err);
            return {
                success: false,
                error: err.message
            };
        }
    };

    const logout = async () => {
        await signOut(auth);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                loading,
                login,
                register,
                logout
            }}
        >
            {!loading && children}
        </AuthContext.Provider>
    );
};
