import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from './firebase';

export const authService = {
  async register(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  },

  async login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  },

  async logout() {
    return signOut(auth);
  },

  async getCurrentToken() {
    if (!auth.currentUser) return null;
    return auth.currentUser.getIdToken(true);
  }
};
