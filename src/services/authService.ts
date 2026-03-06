import { signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';

export const authService = {
  loginWithGoogle: () => signInWithPopup(auth, googleProvider),
  logout: () => signOut(auth),
  subscribe: (cb: (user: User | null) => void) => onAuthStateChanged(auth, cb)
};
