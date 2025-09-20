import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAiTObIo9JQl_1M3GGkoTPCZCcJUf5n8Ro',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'hello-world-9090f.firebaseapp.com',
    databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || 'https://hello-world-9090f-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'hello-world-9090f',
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'hello-world-9090f.firebasestorage.app',
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '302595405328',
    appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:302595405328:web:d6a8fbe9f271f0a5e13c95',
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-X3Z2GN0FQ5',
}

if (!firebaseConfig.apiKey) {
    console.error('Firebase config missing. Check .env VITE_FIREBASE_* variables.')
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export const loginWithGoogle = () => signInWithPopup(auth, provider)
export const logout = () => signOut(auth)
export const observeAuth = (cb) => onAuthStateChanged(auth, cb)


