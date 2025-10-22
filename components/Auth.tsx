import React from 'react';
import { GoogleAuthProvider, GithubAuthProvider, signInWithRedirect } from 'firebase/auth';
import { auth } from '../services/firebase';
import { 
    DoveableLogoIcon,
    GoogleIcon,
    GithubIcon,
    CloseIcon
} from './IconComponents';


interface LoginModalProps {
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose }) => {
    
    const handleOAuthSignIn = async (providerName: 'google' | 'github') => {
        const provider = providerName === 'google' ? new GoogleAuthProvider() : new GithubAuthProvider();
        try {
            await signInWithRedirect(auth, provider);
        } catch (error) {
            console.error('OAuth sign-in error:', error);
            // Optionally: display an error message to the user
        }
    };

    return (
         <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
             <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-8 text-left animate-slide-up relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors" aria-label="Close">
                    <CloseIcon className="w-6 h-6" />
                </button>
                
                <div className="mb-6">
                    <DoveableLogoIcon className="w-8 h-8"/>
                </div>
                
                <h2 className="text-2xl font-bold text-gray-900">Start Building.</h2>
                <p className="text-gray-500 mt-1 mb-8">Create a free account or sign in.</p>

                <div className="space-y-3">
                    <button 
                        onClick={() => handleOAuthSignIn('google')}
                        className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                    >
                        <GoogleIcon className="w-5 h-5 mr-3" />
                        Continue with Google
                    </button>
                    <button 
                        onClick={() => handleOAuthSignIn('github')}
                        className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                    >
                        <GithubIcon className="w-5 h-5 mr-3" />
                        Continue with GitHub
                    </button>
                </div>
                
                <div className="flex items-center my-6">
                    <hr className="flex-grow border-gray-200" />
                    <span className="px-2 text-xs font-medium text-gray-400">OR</span>
                    <hr className="flex-grow border-gray-200" />
                </div>
                
                <button 
                    onClick={() => alert('Email sign up is coming soon!')}
                    className="w-full bg-gray-900 text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition-colors"
                >
                    Continue with email
                </button>
                
                <p className="text-xs text-gray-500 mt-8">
                    By continuing, you agree to the <a href="#" className="underline hover:text-gray-700">Terms of Service</a> and <a href="#" className="underline hover:text-gray-700">Privacy Policy</a>.
                </p>

            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slide-up {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
                .animate-slide-up { animation: slide-up 0.3s ease-out forwards; }
            `}</style>
         </div>
    );
}

export default LoginModal;