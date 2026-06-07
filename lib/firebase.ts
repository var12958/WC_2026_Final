import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBHYEoZ1R7W82X6b6BcTEHJzfDYUZEDrFo',
  authDomain: 'wc-2026-93e0d.firebaseapp.com',
  projectId: 'wc-2026-93e0d',
  storageBucket: 'wc-2026-93e0d.firebasestorage.app',
  messagingSenderId: '793982816909',
  appId: '1:793982816909:web:5ab040b6edca09f3e208c4',
  measurementId: 'G-K6X7RHWEMC'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
