import { useNavigate } from 'react-router';
import { ArrowLeft, Info, Shield, Code, AlertTriangle, Lock, FileText } from 'lucide-react';

export function AboutScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/settings')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div className="flex flex-col items-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-teal-500 p-5 rounded-3xl mb-4">
              <Shield className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-white text-xl font-bold text-center">Secure File Encryption & Decryption System</h1>
            <p className="text-teal-300 text-sm text-center mt-1">Advanced Hybrid Cryptography Protection</p>
            <p className="text-white/60 text-xs mt-2">Version 1.0.0</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* About This App */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                <Info className="w-5 h-5 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold">About This App</h3>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Secure File Encryption & Decryption System is a cybersecurity application designed to protect digital files using advanced hybrid cryptography. The system combines AES-256-GCM encryption for confidentiality, RSA-4096 for secure key protection, and SHA-3 hashing for tamper detection and integrity verification. It ensures that even a 1-bit modification is detected during decryption.
            </p>
          </div>

          {/* Key Features */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                <Shield className="w-5 h-5 text-teal-300" />
              </div>
              <h3 className="text-white font-semibold">Key Features</h3>
            </div>
            <div className="space-y-2">
              {[
                'AES-256-GCM file encryption',
                'RSA-4096 key protection',
                'SHA-3 integrity verification',
                'Automatic tamper detection',
                'Secure key package generation',
                'Protected local storage'
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mr-3"></div>
                  <span className="text-white/80 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Developer Information */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-purple-500/30 p-2 rounded-lg mr-3">
                <Code className="w-5 h-5 text-purple-300" />
              </div>
              <h3 className="text-white font-semibold">Developer Information</h3>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-3">
              Developed as a secure digital file protection solution focused on confidentiality, integrity, and authentication.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Release Date:</span>
                <span className="text-white">January 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Platform:</span>
                <span className="text-white">Android Application</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Security Model:</span>
                <span className="text-white">Hybrid Cryptography</span>
              </div>
            </div>
          </div>

          {/* Important Disclaimer */}
          <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-3xl shadow-lg p-5">
            <div className="flex items-start mb-3">
              <div className="bg-yellow-500/30 p-2 rounded-lg mr-3">
                <AlertTriangle className="w-5 h-5 text-yellow-300" />
              </div>
              <h3 className="text-white font-semibold">Important Disclaimer</h3>
            </div>
            <p className="text-yellow-100 text-sm leading-relaxed">
              This application provides file encryption and decryption functionality using cryptographic standards. Users are responsible for safely storing their decryption keys. Lost keys cannot be recovered, and encrypted files cannot be restored without the correct key.
            </p>
          </div>

          {/* Privacy & Data Protection */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-green-500/30 p-2 rounded-lg mr-3">
                <Lock className="w-5 h-5 text-green-300" />
              </div>
              <h3 className="text-white font-semibold">Privacy & Data Protection</h3>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              All encryption and decryption processes occur locally within the application. The app does not transmit encrypted file contents externally. User credentials and encryption metadata are securely protected.
            </p>
          </div>

          {/* Footer */}
          <div className="text-center space-y-3 pt-2">
            <div className="flex items-center justify-center space-x-3 text-xs text-white/60">
              <button
                onClick={() => navigate('/terms-conditions')}
                className="hover:text-teal-400 transition-colors"
              >
                Terms of Service
              </button>
              <span>•</span>
              <button
                onClick={() => navigate('/privacy-policy')}
                className="hover:text-teal-400 transition-colors"
              >
                Privacy Policy
              </button>
              <span>•</span>
              <button
                onClick={() => navigate('/licenses')}
                className="hover:text-teal-400 transition-colors"
              >
                Licenses
              </button>
            </div>
            <p className="text-white/40 text-xs">
              © 2026 Secure File Encryption System. All rights reserved.
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={() => navigate('/settings')}
            className="w-full bg-white/10 hover:bg-white/20 text-white py-4 rounded-full font-semibold transition-all duration-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
