import { useNavigate } from 'react-router';
import { Lock, Unlock, User } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

export function HomeScreen() {
  const navigate = useNavigate();
  const { profile } = useUser();

  return (
    <>
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between">
            {/* Left Side - Title */}
            <div className="flex-1">
              <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">Welcome!</h1>
              <p className="text-teal-300 text-sm md:text-base">Your files are secure</p>
            </div>
            
            {/* Right Side - User Profile (Desktop Only) */}
            <div className="hidden md:flex items-center bg-white/5 hover:bg-white/10 transition-colors rounded-2xl px-4 py-2 cursor-pointer ml-6">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-full mr-3">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold text-sm truncate">{profile.fullName || 'User'}</h3>
                <p className="text-white/60 text-xs truncate">{profile.email || 'user@securemail.com'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Actions */}
      <div className="px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/encrypt-file')}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-3xl p-8 shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center">
                <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-5 rounded-2xl mr-6">
                  <Lock className="w-10 h-10 text-white" />
                </div>
                <div className="text-left flex-1">
                  <h3 className="text-white font-bold text-xl mb-1">Encrypt File</h3>
                  <p className="text-teal-200 text-sm">Secure your files with military-grade encryption</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => navigate('/decrypt-file')}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-3xl p-8 shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center">
                <div className="bg-gradient-to-br from-purple-400 to-purple-600 p-5 rounded-2xl mr-6">
                  <Unlock className="w-10 h-10 text-white" />
                </div>
                <div className="text-left flex-1">
                  <h3 className="text-white font-bold text-xl mb-1">Decrypt File</h3>
                  <p className="text-purple-200 text-sm">Unlock your encrypted documents securely</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
