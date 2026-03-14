import { useNavigate } from 'react-router';
import { ArrowLeft, Shield, Lock, Key, FileCheck, ArrowRight, Info } from 'lucide-react';

export function SecurityGuideScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/help-faq')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div className="flex flex-col items-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-teal-500 p-4 rounded-2xl mb-3">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-white text-2xl font-bold">Security Guide</h1>
            <p className="text-teal-300 text-sm text-center">Understand how your files stay protected</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Introduction Card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <h3 className="text-white font-semibold mb-3">Hybrid Cryptography Protection</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              This application uses a multi-layered security architecture combining AES-256-GCM encryption, 
              RSA-4096 key protection, and SHA-3 integrity verification to ensure confidentiality, 
              authentication, and tamper detection.
            </p>
          </div>

          {/* File Encryption */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                <Lock className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold">File Encryption – AES-256-GCM</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-white/80">• Files are encrypted using Advanced Encryption Standard (AES) with 256-bit keys.</p>
              <p className="text-white/80">• GCM mode provides confidentiality and authentication.</p>
              <p className="text-white/80">• Any 1-bit change in the encrypted file causes decryption failure.</p>
              <p className="text-white/80">• Built-in integrity verification ensures tamper detection.</p>
            </div>
            <div className="mt-4 bg-blue-500/20 border border-blue-400/30 rounded-2xl p-3">
              <p className="text-blue-200 text-xs">
                <strong>GCM mode automatically detects file modification.</strong>
              </p>
            </div>
          </div>

          {/* Key Protection */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                <Key className="w-6 h-6 text-teal-300" />
              </div>
              <h3 className="text-white font-semibold">Key Protection – RSA-4096</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-white/80">• A unique AES session key is generated for each file.</p>
              <p className="text-white/80">• The AES key is encrypted using RSA-4096 public key cryptography.</p>
              <p className="text-white/80">• Only the corresponding private key can decrypt the session key.</p>
              <p className="text-white/80">• Prevents brute-force and unauthorized access.</p>
            </div>
          </div>

          {/* Integrity Verification */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-3">
              <div className="bg-green-500/30 p-2 rounded-lg mr-3">
                <Shield className="w-6 h-6 text-green-300" />
              </div>
              <h3 className="text-white font-semibold">Integrity Hash – SHA-3</h3>
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-white/80">• A SHA-3 hash is computed from the original file.</p>
              <p className="text-white/80">• The hash is securely stored in encrypted metadata.</p>
              <p className="text-white/80">• During decryption, a new hash is generated and compared.</p>
              <p className="text-white/80">• If hashes mismatch → file tampering is detected.</p>
            </div>
            <div className="mt-4 bg-red-500/20 border border-red-400/30 rounded-2xl p-3">
              <p className="text-red-200 text-xs font-semibold">
                Tamper Detected if Hash Mismatch
              </p>
            </div>
          </div>

          {/* Security Flow */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <h3 className="text-white font-semibold mb-4">Visual Security Flow</h3>
            <div className="flex items-center justify-between text-xs">
              <div className="flex flex-col items-center">
                <div className="bg-purple-500/30 p-2 rounded-lg mb-1">
                  <FileCheck className="w-4 h-4 text-purple-300" />
                </div>
                <span className="text-white/60">Upload</span>
              </div>
              <ArrowRight className="w-4 h-4 text-teal-400" />
              <div className="flex flex-col items-center">
                <div className="bg-blue-500/30 p-2 rounded-lg mb-1">
                  <Lock className="w-4 h-4 text-blue-300" />
                </div>
                <span className="text-white/60">AES-256</span>
              </div>
              <ArrowRight className="w-4 h-4 text-teal-400" />
              <div className="flex flex-col items-center">
                <div className="bg-teal-500/30 p-2 rounded-lg mb-1">
                  <Key className="w-4 h-4 text-teal-300" />
                </div>
                <span className="text-white/60">RSA-4096</span>
              </div>
              <ArrowRight className="w-4 h-4 text-teal-400" />
              <div className="flex flex-col items-center">
                <div className="bg-green-500/30 p-2 rounded-lg mb-1">
                  <Shield className="w-4 h-4 text-green-300" />
                </div>
                <span className="text-white/60">SHA-3</span>
              </div>
            </div>
          </div>

          {/* Best Practices */}
          <div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-3xl p-5 shadow-lg">
            <h3 className="text-white font-semibold mb-3">Best Security Practices</h3>
            <div className="space-y-2 text-sm">
              <p className="text-white">• Store your decryption key securely</p>
              <p className="text-white">• Do not share key packages publicly</p>
              <p className="text-white">• Keep your device protected</p>
              <p className="text-white">• Verify file integrity before use</p>
            </div>
          </div>

          {/* Information Notice */}
          <div className="bg-green-500/20 border border-green-400/30 rounded-3xl p-4">
            <div className="flex items-start">
              <Info className="w-5 h-5 text-green-300 mr-3 mt-0.5" />
              <p className="text-green-200 text-sm">
                All encryption and decryption operations are performed locally on your device. 
                The app does not transmit encrypted file contents externally.
              </p>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={() => navigate('/help-faq')}
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-4 rounded-full font-semibold transition-all duration-300"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
