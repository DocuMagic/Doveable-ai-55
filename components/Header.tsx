import React, { useState, useRef, useEffect } from 'react';
import type { User } from '../types';
import { GithubAuthProvider, linkWithRedirect } from 'firebase/auth';
import { auth } from '../services/firebase';
import { 
    GithubIcon, 
    UserIcon, 
    LogoutIcon, 
    DoveableLogoIcon,
    CoinsIcon,
    ChevronDownIcon,
    SettingsIcon
} from './IconComponents';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isGithubConnected = user.providerData?.some(p => p.providerId === 'github.com');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGitHubConnect = async () => {
    if (auth.currentUser) {
        try {
            const provider = new GithubAuthProvider();
            await linkWithRedirect(auth.currentUser, provider);
        } catch (error) {
            console.error('GitHub connection error:', error);
        }
    } else {
        console.error("User not signed in, cannot link GitHub account.");
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-200/80 sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <DoveableLogoIcon className="w-8 h-8"/>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">Doveable AI</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleGitHubConnect}
              disabled={!!isGithubConnected}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <GithubIcon className="w-5 h-5" />
              <span>{isGithubConnected ? 'GitHub Connected' : 'Connect GitHub'}</span>
            </button>
            <div className="relative" ref={menuRef}>
              <button 
                onClick={() => setMenuOpen(!menuOpen)} 
                className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-1">
                    <CoinsIcon className="h-5 w-5 text-yellow-500" />
                    <span className="text-sm font-medium text-gray-700">{user.coins}</span>
                </div>
                <UserIcon className="w-6 h-6 text-gray-600" />
                <ChevronDownIcon className="w-4 h-4 text-gray-500" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none origin-top-right animate-fade-in-down">
                  <div className="py-1">
                    <div className="px-4 py-2 border-b">
                      <p className="text-sm font-semibold text-gray-800">{user.username}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <a href="#" onClick={(e) => { e.preventDefault(); setMenuOpen(false); }} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <UserIcon className="w-4 h-4 mr-2" />
                      Dashboard
                    </a>
                    <a href="#" onClick={(e) => { e.preventDefault(); alert('Not implemented yet.'); setMenuOpen(false); }} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <CoinsIcon className="w-4 h-4 mr-2" />
                      Buy Coins
                    </a>
                    {user.email === 'victorybeats777@gmail.com' && (
                        <a href="#" onClick={(e) => { e.preventDefault(); alert('Not implemented yet.'); setMenuOpen(false); }} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <SettingsIcon className="w-4 h-4 mr-2" />
                            Admin Panel
                        </a>
                    )}
                    <button
                      onClick={() => { onLogout(); setMenuOpen(false); }}
                      className="w-full text-left flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogoutIcon className="w-4 h-4"/>
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
       <style>{`
        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.2s ease-out;
        }
      `}</style>
    </header>
  );
};

export default Header;