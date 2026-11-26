import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import {
  loginWithEmail,
  loginWithGoogle,
  logoutUser,
  signUpWithEmail,
  updateAuthDisplayName,
} from '../services/authService';
import { saveUserProfile } from '../services/userService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  const signup = async (email, password, displayName) => {
    const created = await signUpWithEmail(email, password, displayName);
    saveUserProfile(created.uid, {
      displayName: displayName?.trim() || created.email?.split('@')[0] || 'User',
      email: created.email,
      currency: 'USD',
      theme: localStorage.getItem('noirledger-theme') || 'dark',
    });
    return created;
  };

  const login = (email, password) => loginWithEmail(email, password);

  const googleLogin = async () => {
    const signedIn = await loginWithGoogle();
    saveUserProfile(signedIn.uid, {
      displayName: signedIn.displayName || signedIn.email?.split('@')[0] || 'User',
      email: signedIn.email,
    });
    return signedIn;
  };

  const logout = () => logoutUser();

  const updateName = async (newName) => {
    if (!user) return;
    if (navigator.onLine) {
      await updateAuthDisplayName(newName).catch(() => {});
    }
    saveUserProfile(user.uid, { displayName: newName.trim() });
  };

  return (
    <AuthContext.Provider value={{ user, authLoading, signup, login, googleLogin, logout, updateName }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
