import { useNavigate } from 'react-router';
import { ArrowLeft, User, Lock, Shield, Key, FileCheck, Bell, Globe, Accessibility, HelpCircle, Info, ChevronRight } from 'lucide-react';
import { useEncryptionSettings } from '../contexts/EncryptionSettingsContext';
import { useUser } from '../contexts/UserContext';

export function SettingsScreen() {
  const navigate = useNavigate();
  const { settings, toggleAutoIntegrityCheck } = useEncryptionSettings();
  const { profile } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-24 md:pb-0">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between">
            {/* Left Side - Back Button and Title */}
            <div className="flex-1">
              <button
                onClick={() => navigate('/profile')}
                className="text-teal-400 hover:text-teal-300 mb-4 md:mb-6 flex items-center transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="font-medium">Back</span>
              </button>
              <div>
                <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">Settings</h1>
                <p className="text-teal-300 text-sm md:text-base">Manage your app preferences and security</p>
              </div>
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

      <div className="px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* ACCOUNT Section */}
          <div>
            <h3 className="text-white/60 text-xs font-semibold mb-3 px-2 uppercase tracking-wider">Account</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
              <button 
                onClick={() => navigate('/edit-profile', { state: { from: '/settings' } })}
                className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                    <User className="w-5 h-5 text-blue-300" />
                  </div>
                  <p className="text-white font-medium">Edit Profile</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>

              <button 
                onClick={() => navigate('/change-password')}
                className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-red-500/30 p-2 rounded-lg mr-3">
                    <Lock className="w-5 h-5 text-red-300" />
                  </div>
                  <p className="text-white font-medium">Change Password</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>

              <button 
                onClick={() => navigate('/privacy-settings')}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                    <Shield className="w-5 h-5 text-teal-300" />
                  </div>
                  <p className="text-white font-medium">Privacy & Security</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>
            </div>
          </div>

          {/* ENCRYPTION SETTINGS Section */}
          <div>
            <h3 className="text-white/60 text-xs font-semibold mb-3 px-2 uppercase tracking-wider">Encryption Settings</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                    <Lock className="w-5 h-5 text-teal-300" />
                  </div>
                  <p className="text-white font-medium">Default Encryption Mode</p>
                </div>
                <span className="text-teal-300 text-sm font-medium">AES-256-GCM</span>
              </div>

              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-orange-500/30 p-2 rounded-lg mr-3">
                    <Key className="w-5 h-5 text-orange-300" />
                  </div>
                  <p className="text-white font-medium">Key Protection</p>
                </div>
                <span className="text-orange-300 text-sm font-medium">RSA-4096 Enabled</span>
              </div>

              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-green-500/30 p-2 rounded-lg mr-3">
                    <Shield className="w-5 h-5 text-green-300" />
                  </div>
                  <p className="text-white font-medium">Integrity Verification</p>
                </div>
                <span className="text-green-300 text-sm font-medium">SHA-3 Active</span>
              </div>

              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                    <FileCheck className="w-5 h-5 text-blue-300" />
                  </div>
                  <p className="text-white font-medium">Auto-Integrity Check</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoIntegrityCheck}
                    onChange={toggleAutoIntegrityCheck}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>
          </div>

          {/* PREFERENCES Section */}
          <div>
            <h3 className="text-white/60 text-xs font-semibold mb-3 px-2 uppercase tracking-wider">Preferences</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
              <button 
                onClick={() => navigate('/notification-settings')}
                className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-yellow-500/30 p-2 rounded-lg mr-3">
                    <Bell className="w-5 h-5 text-yellow-300" />
                  </div>
                  <p className="text-white font-medium">Notifications</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>

              <div className="w-full p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-indigo-500/30 p-2 rounded-lg mr-3">
                    <Globe className="w-5 h-5 text-indigo-300" />
                  </div>
                  <p className="text-white font-medium">Language</p>
                </div>
                <span className="text-white/60 text-sm">English</span>
              </div>

              <button 
                onClick={() => navigate('/accessibility-settings')}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-pink-500/30 p-2 rounded-lg mr-3">
                    <Accessibility className="w-5 h-5 text-pink-300" />
                  </div>
                  <p className="text-white font-medium">Accessibility</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>
            </div>
          </div>

          {/* SUPPORT Section */}
          <div>
            <h3 className="text-white/60 text-xs font-semibold mb-3 px-2 uppercase tracking-wider">Support</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
              <button 
                onClick={() => navigate('/help-faq')}
                className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-cyan-500/30 p-2 rounded-lg mr-3">
                    <HelpCircle className="w-5 h-5 text-cyan-300" />
                  </div>
                  <p className="text-white font-medium">Help & FAQ</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>

              <button 
                onClick={() => navigate('/about')}
                className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
              >
                <div className="flex items-center flex-1">
                  <div className="bg-gray-500/30 p-2 rounded-lg mr-3">
                    <Info className="w-5 h-5 text-gray-300" />
                  </div>
                  <p className="text-white font-medium">About</p>
                </div>
                <div className="flex items-center">
                  <span className="text-white/60 text-sm mr-2">v1.0.0</span>
                  <ChevronRight className="w-5 h-5 text-white/50" />
                </div>
              </button>

              <button
                onClick={() => navigate('/terms-conditions')}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                    <FileCheck className="w-5 h-5 text-blue-300" />
                  </div>
                  <p className="text-white font-medium">Terms & Conditions</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>
            </div>
          </div>

          {/* Security Notice Footer */}
          <div className="bg-teal-500/20 border border-teal-400/30 rounded-3xl p-5 shadow-lg">
            <div className="flex items-start">
              <Shield className="w-6 h-6 text-teal-300 mr-3 mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-1">Advanced Encryption Active</h4>
                <p className="text-teal-200 text-sm">
                  Your files are protected using AES-256-GCM, RSA-4096, and SHA-3 verification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
