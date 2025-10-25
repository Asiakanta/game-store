import React, { createContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pass, setPassError] = useState("");

  const googleprovider = new GoogleAuthProvider();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
      // console.log(currentuser);
      setUser(currentuser);
      setLoading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);
  // console.log(user);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const loginUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    setLoading(true);
    return signOut(auth);
  };

  const updateProfile = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData).then(() => {
      setUser({
        displayName: updatedData.displayName,
        photoURL: updatedData.photoURL,
      });
    });
  };

  const forgetPass = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  const loginWithGoogle = () => {
    return signInWithPopup(auth, googleprovider);
  };

  const authinfo = {
    createUser,
    forgetPass,
    updateProfile,
    user,
    loginWithGoogle,
    setUser,
    logout,
    pass,
    loading,
    loginUser,
    setPassError,
  };

  return <AuthContext value={authinfo}>{children}</AuthContext>;
};

export default AuthProvider;
