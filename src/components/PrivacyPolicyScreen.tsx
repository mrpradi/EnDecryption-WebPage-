import { useNavigate } from 'react-router';
import { ArrowLeft, Shield, Database, Settings, Lock, User, Clock } from 'lucide-react';

export function PrivacyPolicyScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/about')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div className="flex flex-col items-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-teal-500 p-4 rounded-2xl mb-3">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-white text-2xl font-bold">Privacy Policy</h1>
            <p className="text-teal-300 text-sm text-center">How we collect, use, and protect your data</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Introduction */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <h3 className="text-white font-semibold mb-3">Your Privacy Matters</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              This application is designed with privacy and security as core principles. All encryption 
              and decryption operations are performed locally on your device. We are committed to protecting 
              your personal data and maintaining transparency in how information is handled.
            </p>
          </div>

          {/* Information We Collect */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                <Database className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold">Information We Collect</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-white/80">• Basic account information (Name, Email, Age, Mobile Number)</p>
              <p className="text-white/80">• Authentication credentials (secured and encrypted)</p>
              <p className="text-white/80">• Encryption history metadata (file names, timestamps, operation type)</p>
              <p className="text-white/80">• App usage preferences and settings</p>
            </div>
            <div className="mt-3 bg-blue-500/20 border border-blue-400/30 rounded-2xl p-3">
              <p className="text-blue-200 text-xs">
                <strong>We do NOT access or store the actual contents of encrypted files externally.</strong>
              </p>
            </div>
          </div>

          {/* How We Use Your Information */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                <Settings className="w-6 h-6 text-teal-300" />
              </div>
              <h3 className="text-white font-semibold">How Your Data Is Used</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-white/80">• To authenticate and secure your account</p>
              <p className="text-white/80">• To store encryption/decryption history locally</p>
              <p className="text-white/80">• To personalize app settings and preferences</p>
              <p className="text-white/80">• To improve security and performance</p>
            </div>
            <p className="text-white/80 text-xs mt-3 italic">No data is sold or shared with third parties.</p>
          </div>

          {/* Data Storage & Protection */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-green-500/30 p-2 rounded-lg mr-3">
                <Lock className="w-6 h-6 text-green-300" />
              </div>
              <h3 className="text-white font-semibold">Data Storage & Protection</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-white/80">• All sensitive data is encrypted.</p>
              <p className="text-white/80">• AES-256-GCM ensures file confidentiality and integrity.</p>
              <p className="text-white/80">• RSA-4096 protects encryption keys.</p>
              <p className="text-white/80">• SHA-3 verifies file authenticity.</p>
              <p className="text-white/80">• JWT authentication secures API communication.</p>
            </div>
            <div className="mt-3 bg-green-500/20 border border-green-400/30 rounded-2xl p-3">
              <p className="text-green-200 text-xs font-semibold">
                All encrypted files remain under your control.
              </p>
            </div>
          </div>

          {/* User Control & Rights */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-purple-500/30 p-2 rounded-lg mr-3">
                <User className="w-6 h-6 text-purple-300" />
              </div>
              <h3 className="text-white font-semibold">Your Rights</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-white/80">• You can edit or delete your account information.</p>
              <p className="text-white/80">• You can clear encryption history.</p>
              <p className="text-white/80">• You can disable analytics tracking.</p>
              <p className="text-white/80">• You can permanently delete all stored data.</p>
            </div>
          </div>

          {/* Data Retention */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-orange-500/30 p-2 rounded-lg mr-3">
                <Clock className="w-6 h-6 text-orange-300" />
              </div>
              <h3 className="text-white font-semibold">Data Retention Policy</h3>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Data remains stored locally until the user deletes it or uninstalls the application. 
              Account-related information is retained only as long as necessary to maintain secure access.
            </p>
          </div>

          {/* Security Disclaimer */}
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-3xl p-4">
            <p className="text-blue-200 text-sm leading-relaxed">
              This application is designed for secure file protection. While advanced cryptographic 
              standards are used, users are responsible for safely storing their decryption keys.
            </p>
          </div>

          {/* Footer */}
          <div className="text-center text-white/60 text-xs space-y-1">
            <p className="font-semibold">Secure File Encryption & Decryption System</p>
            <p>Version 1.0.0</p>
            <p>© 2026 All Rights Reserved</p>
          </div>

          {/* Button */}
          <button
            onClick={() => navigate('/about')}
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-4 rounded-full font-semibold transition-all duration-300"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
