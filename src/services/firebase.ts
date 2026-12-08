import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApps, initializeApp } from 'firebase/app';
import { browserLocalPersistence, initializeAuth, onAuthStateChanged, signInAnonymously, signOut, type User } from 'firebase/auth';
import * as firebaseAuth from '@firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

const app = getApps()[0] ?? initializeApp({
  apiKey: 'AIzaSyAvXQyFMBpB5BFlW3v8U9cBcYZjKRUWstI',
  authDomain: 'q-games-9f8a2.firebaseapp.com',
  projectId: 'q-games-9f8a2',
  storageBucket: 'q-games-9f8a2.firebasestorage.app',
  messagingSenderId: '19039001665',
  appId: '1:19039001665:web:8b56edecc1e4de0ee0bac0',
});
// Firebase's public type entry omits its React Native persistence export.
const getReactNativePersistence = (firebaseAuth as unknown as { getReactNativePersistence: (storage: typeof AsyncStorage) => import('firebase/auth').Persistence }).getReactNativePersistence;
// The web build (used for previews) has no React Native persistence; it keeps the guest in browser storage.
export const auth = initializeAuth(app, { persistence: Platform.OS === 'web' ? browserLocalPersistence : getReactNativePersistence(AsyncStorage) });
export const db = getFirestore(app);
export function ensureUser(): Promise<User> {
  return new Promise((resolve, reject) => {
    const stop = onAuthStateChanged(auth, (user) => {
      stop();
      if (user) resolve(user);
      else signInAnonymously(auth).then((credential) => resolve(credential.user), reject);
    }, reject);
  });
}
export async function signOutToGuest(): Promise<User> {
  await signOut(auth);
  return (await signInAnonymously(auth)).user;
}
export async function signInWithGoogle(): Promise<User> { throw new Error('not available yet'); }
