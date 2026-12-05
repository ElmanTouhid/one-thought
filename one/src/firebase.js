
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyD66qRBGwgP0f6VBjTWLPseXnvrwC0BC7s",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "one-thought-607d1.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "one-thought-607d1",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "one-thought-607d1.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "925053553957",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:925053553957:web:0fa9fee0d42cf1deb2decc",
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
