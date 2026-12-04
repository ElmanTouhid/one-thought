
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyD66qRBGwgP0f6VBjTWLPseXnvrwC0BC7s",
  authDomain: "one-thought-607d1.firebaseapp.com",
  projectId: "one-thought-607d1",
  storageBucket: "one-thought-607d1.firebasestorage.app",
  messagingSenderId: "925053553957",
  appId: "1:925053553957:web:0fa9fee0d42cf1deb2decc"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
