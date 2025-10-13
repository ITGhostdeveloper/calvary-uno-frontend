// utils/AuthApi.js
import { auth } from "./FireBase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";

// Registro de usuario
export async function registerUser(email, password, displayName) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    return { email: userCredential.user.email, name: displayName, uid: userCredential.user.uid };
  } catch (error) {
    console.error("Error en registro:", error);
    throw new Error(error.message);
  }
}

// Login de usuario
export async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { email: userCredential.user.email, name: userCredential.user.displayName, uid: userCredential.user.uid };
  } catch (error) {
    console.error("Error en login:", error);
    throw new Error(error.message);
  }
}

// Logout
export async function logoutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error en logout:", error);
    throw new Error(error.message);
  }
}
