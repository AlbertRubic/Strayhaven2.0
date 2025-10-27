import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBU8cl6SEQQo9mJFjPKIKAWPObl-s8bbpI",
  authDomain: "strayhaven-5abd8.firebaseapp.com",
  databaseURL: "https://strayhaven-5abd8-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "strayhaven-5abd8",
  storageBucket: "strayhaven-5abd8.appspot.com",
  messagingSenderId: "757590951205",
  appId: "1:757590951205:web:50fd3cd68364f04ea886cc",
};

// ✅ Only initialize once — fixes “app/duplicate-app” error
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getDatabase(app);
export const auth = getAuth(app);
