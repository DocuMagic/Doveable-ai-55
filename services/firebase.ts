import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCzJteGz-eIEnuFkRJf6vh3qJotvI9TGo4",
  authDomain: "doveable-ai-c9a43.firebaseapp.com",
  projectId: "doveable-ai-c9a43",
  storageBucket: "doveable-ai-c9a43.firebasestorage.app",
  messagingSenderId: "298132833819",
  appId: "1:298132833819:web:725e859b1b67f57e119abe",
  measurementId: "G-NMZME790GL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
