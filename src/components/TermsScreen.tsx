import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FileText } from 'lucide-react';

export function TermsScreen() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] px-6 py-8">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-center mb-6">
          <FileText className="w-12 h-12 text-teal-400" />
        </div>
        
        <h1 className="text-white text-2xl font-bold text-center mb-6">
          Terms & Conditions
        </h1>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 mb-6 max-h-96 overflow-y-auto shadow-xl">
          <div className="text-white/90 space-y-4 text-sm leading-relaxed">
            <p className="font-semibold text-teal-300">Last Updated: February 2026</p>
            
            <h3 className="font-semibold text-white">1. Acceptance of Terms</h3>
            <p>By accessing and using this Secure File Encryption & Decryption System, you accept and agree to be bound by the terms and conditions outlined in this agreement.</p>
            
            <h3 className="font-semibold text-white">2. Data Security</h3>
            <p>We employ industry-standard encryption protocols to protect your files. However, users are responsible for maintaining the confidentiality of their passwords and encryption keys.</p>
            
            <h3 className="font-semibold text-white">3. User Responsibilities</h3>
            <p>Users must not use this service for illegal activities or to encrypt/decrypt content that violates applicable laws. You are solely responsible for the content you choose to encrypt.</p>
            
            <h3 className="font-semibold text-white">4. Privacy Policy</h3>
            <p>We do not store your encryption keys or have access to your encrypted files' contents. Your privacy is our priority.</p>
            
            <h3 className="font-semibold text-white">5. Limitation of Liability</h3>
            <p>The service is provided "as is" without warranties of any kind. We are not liable for any data loss or unauthorized access resulting from user error.</p>
            
            <h3 className="font-semibold text-white">6. Account Termination</h3>
            <p>We reserve the right to suspend or terminate accounts that violate these terms or engage in suspicious activities.</p>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-6 shadow-lg">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-5 h-5 rounded border-2 border-teal-400 bg-transparent checked:bg-teal-500 checked:border-teal-500 cursor-pointer"
            />
            <span className="ml-3 text-white text-sm">
              I agree to Terms & Conditions
            </span>
          </label>
        </div>
        
        <button
          onClick={() => navigate('/login')}
          disabled={!agreed}
          className={`w-full py-4 rounded-full font-semibold shadow-lg transition-all duration-300 ${
            agreed
              ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white transform hover:scale-105'
              : 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
