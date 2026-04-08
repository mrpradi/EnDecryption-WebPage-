import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, FileText } from 'lucide-react';

export function TermsConditionsScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/settings';

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate(from)}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div className="flex flex-col items-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-teal-500 p-4 rounded-2xl mb-3">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-white text-2xl font-bold">Terms & Conditions</h1>
            <p className="text-teal-300 text-sm text-center">Terms governing use of this application</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Scrollable Terms Content */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5 max-h-[400px] overflow-y-auto">
            <div className="space-y-5 text-sm">
              <div>
                <h3 className="text-white font-bold mb-2 text-base">1. Acceptance of Terms</h3>
                <p className="text-white/80 leading-relaxed">
                  By accessing or using the Secure File Encryption & Decryption System, you agree to comply 
                  with and be legally bound by these Terms & Conditions. If you do not agree, you must 
                  discontinue use of the application.
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white font-bold mb-2 text-base">2. Description of Service</h3>
                <p className="text-white/80 leading-relaxed mb-2">
                  This application provides file encryption and decryption services using hybrid cryptography including:
                </p>
                <div className="space-y-1 ml-3">
                  <p className="text-white/80">• AES-256-GCM for confidentiality and authentication</p>
                  <p className="text-white/80">• RSA-4096 for secure key protection</p>
                  <p className="text-white/80">• SHA-3 for integrity verification and tamper detection</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white font-bold mb-2 text-base">3. User Responsibilities</h3>
                <p className="text-white/80 leading-relaxed mb-2">Users are responsible for:</p>
                <div className="space-y-1 ml-3 mb-3">
                  <p className="text-white/80">• Safely storing and protecting their decryption keys</p>
                  <p className="text-white/80">• Preventing unauthorized access to their device</p>
                  <p className="text-white/80">• Ensuring lawful use of encryption features</p>
                  <p className="text-white/80">• Verifying file integrity before sharing</p>
                </div>
                <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-2xl p-3">
                  <p className="text-yellow-200 text-xs font-semibold">
                    Loss of encryption keys may result in permanent loss of access to encrypted files.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white font-bold mb-2 text-base">4. Data & Security</h3>
                <div className="space-y-1">
                  <p className="text-white/80">• Encryption and decryption operations are performed locally on the device.</p>
                  <p className="text-white/80">• The application does not transmit encrypted file contents externally.</p>
                  <p className="text-white/80">• Users retain full control over their encrypted data.</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white font-bold mb-2 text-base">5. Tamper Detection</h3>
                <p className="text-white/80 leading-relaxed">
                  The system uses SHA-3 hashing and AES-GCM authentication to detect modifications. 
                  If file integrity verification fails, decryption will be automatically stopped.
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white font-bold mb-2 text-base">6. Limitation of Liability</h3>
                <p className="text-white/80 leading-relaxed mb-2">The developers are not liable for:</p>
                <div className="space-y-1 ml-3">
                  <p className="text-white/80">• Loss of encrypted data due to lost keys</p>
                  <p className="text-white/80">• Device compromise</p>
                  <p className="text-white/80">• User misuse or negligence</p>
                  <p className="text-white/80">• Third-party unauthorized access</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white font-bold mb-2 text-base">7. Updates to Terms</h3>
                <p className="text-white/80 leading-relaxed">
                  These Terms may be updated periodically. Continued use of the application indicates 
                  acceptance of the revised Terms.
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-white/60 text-xs space-y-1 pt-2">
            <p className="font-semibold">Secure File Encryption & Decryption System</p>
            <p>Version 1.0.0</p>
            <p>© 2026 All Rights Reserved</p>
          </div>

          {/* Close Button */}
          <button
            onClick={() => navigate(from)}
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-4 rounded-full font-semibold transition-all duration-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
