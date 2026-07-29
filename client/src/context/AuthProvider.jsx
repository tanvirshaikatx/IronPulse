import {
  createContext,
  useEffect,
  useState,
} from "react";

import {
  auth,
  googleProvider,
} from "../firebase";

import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import api from "../api";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncUser = async (currentUser) => {
    if (!currentUser) return;
    const token = await currentUser.getIdToken();
    await api.post("/auth/login", { token });
    await api.post("/users", {
      name: currentUser.displayName,
      email: currentUser.email,
      image: currentUser.photoURL,
    });
  };

  const register = async (
    name,
    photo,
    email,
    password
  ) => {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(result.user, {
      displayName: name,
      photoURL: photo,
    });

    await result.user.reload();
    await syncUser(auth.currentUser);

    return result;
  };

  // ==========================
  // Login
  // ==========================
  const login = (email, password) =>
    signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  // ==========================
  // Google Login
  // ==========================
  const googleLogin = () =>
    signInWithPopup(
      auth,
      googleProvider
    );

  // ==========================
  // Logout
  // ==========================
  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  // ==========================
  // Auth State
  // ==========================
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        try {
          setUser(currentUser);

          if (currentUser) {
            await syncUser(currentUser);
          } else {
            await api.post("/auth/logout");
          }
        } catch (error) {
          console.error(
            "Authentication Error:",
            error
          );
        } finally {
          setLoading(false);
        }
      }
    );

    return () => unsubscribe();
  }, []);

  const value = {
    user,
    loading,
    register,
    login,
    googleLogin,
    logout,
    syncUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
