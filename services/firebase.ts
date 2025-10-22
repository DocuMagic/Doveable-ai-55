import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCzJteGz-eIEnuFkRJf6vh3qJotvI9TGo4",
  authDomain: "doveable-ai-c9a43.firebaseapp.com",
  projectId: "doveable-ai-c9a43",
  storageBucket: "doveable-ai-c9a43.appspot.com",
  messagingSenderId: "298132833819",
  appId: "1:298132833819:web:725e859b1b67f57e119abe",
  measurementId: "G-NMZME790GL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);