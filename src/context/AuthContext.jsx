import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase/config';
import { createOrUpdateUserProfile } from '../services/firestore';

const AuthContext = createContext(null);
const AUTH_BOOT_TIMEOUT_MS = 5000;

async function withTimeout(task, timeoutMs) {
  return Promise.race([
    task,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error('CampusFlow auth bootstrap timed out')), timeoutMs);
    }),
  ]);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadingFallback = setTimeout(() => {
      setLoading(false);
    }, AUTH_BOOT_TIMEOUT_MS);

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        setUser(currentUser);
        if (currentUser) {
          await withTimeout(createOrUpdateUserProfile(currentUser), AUTH_BOOT_TIMEOUT_MS);
        }
      } catch (error) {
        // Firebase profile sync should not block the whole app from rendering.
        console.error('CampusFlow auth bootstrap failed:', error);
      } finally {
        clearTimeout(loadingFallback);
        setLoading(false);
      }
    });

    return () => {
      clearTimeout(loadingFallback);
      unsubscribe();
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      login: (email, password) => signInWithEmailAndPassword(auth, email, password),
      signup: async (email, password) => {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        try {
          await withTimeout(createOrUpdateUserProfile(result.user), AUTH_BOOT_TIMEOUT_MS);
        } catch (error) {
          console.error('CampusFlow signup profile sync failed:', error);
        }
        return result;
      },
      loginWithGoogle: async () => {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        try {
          await withTimeout(createOrUpdateUserProfile(result.user), AUTH_BOOT_TIMEOUT_MS);
        } catch (error) {
          console.error('CampusFlow Google profile sync failed:', error);
        }
        return result;
      },
      logout: () => signOut(auth),
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
