import { useNavigate } from 'react-router';
import { User, ChevronRight, LogOut, Shield, Lock, Bell, Mail, Calendar, Key, FileCheck, Settings, History } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';

export function ProfileScreen() {
  const navigate = useNavigate();
  const { profile, logout } = useUser();
  const { showConfirm, pushNotificationsEnabled, setPushNotificationsEnabled } = useNotifications();

  const handleLogout = () => {
    showConfirm(
      'Logout',
      'Are you sure you want to log out of your account?',
      () => logout(),
      'warning'
    );
  };

  const handleTogglePushNotifications = () => {
    setPushNotificationsEnabled(!pushNotificationsEnabled);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-24 md:pb-0">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between">
            {/* Left Side - Title */}
            <div className="flex-1">
              <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">Profile</h1>
              <p className="text-teal-300 text-sm md:text-base">Manage your account and security preferences</p>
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
          {/* User Card */}
          <div className="bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center mb-4">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full mr-4">
                <User className="w-12 h-12 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-white text-xl font-bold mb-1">{profile.fullName}</h2>
                <p className="text-white/80 text-sm mb-2">{profile.email}</p>
                <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 w-fit">
                  <Shield className="w-3 h-3 text-white mr-1" />
                  <span className="text-white text-xs font-semibold">Protected Mode</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Information */}
          <div>
            <h3 className="text-white font-semibold mb-3 px-2">Profile Information</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
              <div className="p-4 flex items-center border-b border-white/10">
                <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                  <User className="w-5 h-5 text-teal-300" />
                </div>
                <div className="flex-1">
                  <p className="text-white/60 text-xs mb-1">Full Name</p>
                  <p className="text-white font-medium">{profile.fullName}</p>
                </div>
              </div>

              <div className="p-4 flex items-center border-b border-white/10">
                <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                  <Mail className="w-5 h-5 text-blue-300" />
                </div>
                <div className="flex-1">
                  <p className="text-white/60 text-xs mb-1">Email</p>
                  <p className="text-white font-medium">{profile.email}</p>
                </div>
              </div>

              <div className="p-4 flex items-center border-b border-white/10">
                <div className="bg-purple-500/30 p-2 rounded-lg mr-3">
                  <Calendar className="w-5 h-5 text-purple-300" />
                </div>
                <div className="flex-1">
                  <p className="text-white/60 text-xs mb-1">Age</p>
                  <p className="text-white font-medium">{profile.age} years</p>
                </div>
              </div>

              <button
                onClick={() => navigate('/history')}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div className="flex items-center flex-1">
                  <div className="bg-orange-500/30 p-2 rounded-lg mr-3">
                    <History className="w-5 h-5 text-orange-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">History</p>
                    <p className="text-white/60 text-xs">View encryption & decryption activity</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>
            </div>
          </div>

          {/* Security Settings */}
          <div>
            <h3 className="text-white font-semibold mb-3 px-2">Security Settings</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-yellow-500/30 p-2 rounded-lg mr-3">
                    <Bell className="w-5 h-5 text-yellow-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Push Notifications</p>
                    <p className={`text-xs ${pushNotificationsEnabled ? 'text-green-300' : 'text-red-300'}`}>
                      {pushNotificationsEnabled ? 'Enabled' : 'Disabled'}
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pushNotificationsEnabled}
                    onChange={handleTogglePushNotifications}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>

              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                    <Lock className="w-5 h-5 text-teal-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Default Encryption Mode</p>
                    <p className="text-teal-300 text-xs">AES-256-GCM</p>
                  </div>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-orange-500/30 p-2 rounded-lg mr-3">
                    <Key className="w-5 h-5 text-orange-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Key Protection</p>
                    <p className="text-orange-300 text-xs">RSA-4096 Enabled</p>
                  </div>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center flex-1">
                  <div className="bg-green-500/30 p-2 rounded-lg mr-3">
                    <FileCheck className="w-5 h-5 text-green-300" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Integrity Verification</p>
                    <p className="text-green-300 text-xs">SHA-3 Active</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/edit-profile', { state: { from: '/profile' } })}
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
                onClick={() => navigate('/settings')}
                className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div className="flex items-center">
                    <Settings className="w-5 h-5 text-gray-300" />
                  <p className="text-white font-medium">App Settings</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/50" />
              </button>
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-3xl p-5 shadow-lg">
            <div className="flex items-start">
              <Shield className="w-6 h-6 text-blue-300 mr-3 mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-1">Secure Encryption Enabled</h4>
                <p className="text-blue-200 text-sm">
                  Your files are protected using AES-256-GCM, RSA-4096, and SHA-3 integrity verification.
                </p>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full bg-transparent border-2 border-red-500 hover:bg-red-500/20 text-red-400 py-4 rounded-full font-semibold shadow-lg transition-all duration-300 flex items-center justify-center"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
