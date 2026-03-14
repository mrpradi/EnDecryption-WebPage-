import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, FileText, Shield, Code, Key, ChevronDown, ChevronUp } from 'lucide-react';

export function LicensesScreen() {
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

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
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-white text-2xl font-bold">Licenses</h1>
            <p className="text-teal-300 text-sm text-center">Open-source components & legal information</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Introduction */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <h3 className="text-white font-semibold mb-3">Software Licensing Information</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              This application uses industry-standard cryptographic libraries and development frameworks. 
              Below are the licensing details of the components used in this system.
            </p>
          </div>

          {/* Core Cryptography */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
            <div className="p-4">
              <div className="flex items-center mb-3">
                <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                  <Shield className="w-6 h-6 text-blue-300" />
                </div>
                <h3 className="text-white font-semibold">Cryptography Components</h3>
              </div>
              <div className="space-y-2 text-sm mb-3">
                <p className="text-white/80">• AES-256-GCM implementation – Licensed under MIT License</p>
                <p className="text-white/80">• RSA-4096 cryptographic library – Licensed under Apache License 2.0</p>
                <p className="text-white/80">• SHA-3 hashing implementation – Licensed under BSD License</p>
              </div>
              <button
                onClick={() => toggleSection('crypto')}
                className="text-teal-400 text-xs flex items-center"
              >
                View Full License Text
                {expandedSections.includes('crypto') ? (
                  <ChevronUp className="w-4 h-4 ml-1" />
                ) : (
                  <ChevronDown className="w-4 h-4 ml-1" />
                )}
              </button>
            </div>
            {expandedSections.includes('crypto') && (
              <div className="px-4 pb-4 border-t border-white/10 pt-3">
                <div className="bg-black/30 rounded-2xl p-3 max-h-32 overflow-y-auto">
                  <p className="text-white/70 text-xs leading-relaxed">
                    Permission is hereby granted, free of charge, to any person obtaining a copy of this software 
                    and associated documentation files to deal in the Software without restriction, including without 
                    limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Development Frameworks */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
            <div className="p-4">
              <div className="flex items-center mb-3">
                <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                  <Code className="w-6 h-6 text-teal-300" />
                </div>
                <h3 className="text-white font-semibold">Development Frameworks</h3>
              </div>
              <div className="space-y-2 text-sm mb-3">
                <p className="text-white/80">• Android SDK – Licensed under Android Software Development Kit License Agreement</p>
                <p className="text-white/80">• Jetpack Compose – Apache License 2.0</p>
                <p className="text-white/80">• Retrofit HTTP Client – Apache License 2.0</p>
                <p className="text-white/80">• MySQL – GPL License</p>
              </div>
              <button
                onClick={() => toggleSection('frameworks')}
                className="text-teal-400 text-xs flex items-center"
              >
                View Details
                {expandedSections.includes('frameworks') ? (
                  <ChevronUp className="w-4 h-4 ml-1" />
                ) : (
                  <ChevronDown className="w-4 h-4 ml-1" />
                )}
              </button>
            </div>
            {expandedSections.includes('frameworks') && (
              <div className="px-4 pb-4 border-t border-white/10 pt-3">
                <div className="bg-black/30 rounded-2xl p-3 max-h-32 overflow-y-auto">
                  <p className="text-white/70 text-xs leading-relaxed">
                    Apache License Version 2.0: Licensed under the Apache License. You may not use these files 
                    except in compliance with the License. You may obtain a copy at http://www.apache.org/licenses/LICENSE-2.0
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Security & Authentication */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
            <div className="p-4">
              <div className="flex items-center mb-3">
                <div className="bg-green-500/30 p-2 rounded-lg mr-3">
                  <Key className="w-6 h-6 text-green-300" />
                </div>
                <h3 className="text-white font-semibold">Security Libraries</h3>
              </div>
              <div className="space-y-2 text-sm mb-3">
                <p className="text-white/80">• JWT Authentication Library – MIT License</p>
                <p className="text-white/80">• JSON Parsing Library – Apache License 2.0</p>
              </div>
              <button
                onClick={() => toggleSection('security')}
                className="text-teal-400 text-xs flex items-center"
              >
                View License Terms
                {expandedSections.includes('security') ? (
                  <ChevronUp className="w-4 h-4 ml-1" />
                ) : (
                  <ChevronDown className="w-4 h-4 ml-1" />
                )}
              </button>
            </div>
            {expandedSections.includes('security') && (
              <div className="px-4 pb-4 border-t border-white/10 pt-3">
                <div className="bg-black/30 rounded-2xl p-3 max-h-32 overflow-y-auto">
                  <p className="text-white/70 text-xs leading-relaxed">
                    MIT License: Permission is granted to use, copy, modify, merge, publish, distribute, 
                    sublicense, and/or sell copies of the Software, subject to the following conditions...
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Legal Notice */}
          <div className="bg-gray-500/20 border border-gray-400/30 rounded-3xl p-4">
            <h3 className="text-white font-semibold mb-2 text-sm">Legal Notice</h3>
            <p className="text-white/70 text-xs leading-relaxed">
              All trademarks, logos, and product names are the property of their respective owners. 
              This application integrates licensed software components in compliance with their respective 
              open-source agreements.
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
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
