import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { auth } from './services/firebase';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import type { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Helper to map Firebase user to our app's user type
    const mapFirebaseUserToAppUser = (firebaseUser: FirebaseUser): User => {
      return {
          id: firebaseUser.uid,
          email: firebaseUser.email || '',
          username: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          coins: 100, // Default coins for new users
          providerData: firebaseUser.providerData,
      };
    };

    // Listen for auth state changes (login, logout)
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(mapFirebaseUserToAppUser(firebaseUser));
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Error logging out:", error);
    }
    // The onAuthStateChanged listener will handle setting user to null
  };
  
  if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-xl font-semibold text-gray-700">Loading...</div>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <LandingPage />
      )}
    </div>
  );
};

export default App;