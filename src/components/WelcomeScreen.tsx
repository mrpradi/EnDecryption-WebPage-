import { useNavigate } from 'react-router';
import { Shield } from 'lucide-react';

export function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] flex items-center justify-center px-6">
      <div className="flex flex-col items-center">
        <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-8 rounded-full mb-8 shadow-2xl">
          <Shield className="w-24 h-24 text-white" />
        </div>
        
        <h1 className="text-white text-3xl font-bold text-center mb-2">
          Secure File Encryption
        </h1>
        <h2 className="text-white text-2xl font-bold text-center mb-8">
          & Decryption System
        </h2>
        
        <p className="text-teal-200 text-center mb-12 max-w-md">
          Protect your sensitive files with military-grade encryption
        </p>
        
        <button
          onClick={() => navigate('/terms')}
          className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-12 py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
