import { useNavigate } from 'react-router';
import { ArrowLeft, Bell, Clock, Shield, FileText, AlertTriangle, Key } from 'lucide-react';
import { useEncryptionSettings } from '../contexts/EncryptionSettingsContext';

export function NotificationSettingsScreen() {
  const navigate = useNavigate();
  const { notificationSettings, updateNotificationSetting } = useEncryptionSettings();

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
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-teal-500 p-4 rounded-2xl">
              <Bell className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-white text-2xl font-bold text-center">Notification Settings</h1>
          <p className="text-teal-300 text-sm text-center">Manage your security alerts and encryption updates</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Notification Options */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
            <button
              onClick={() => navigate('/notification-settings/encryption-alerts')}
              className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
            >
              <div className="flex items-center flex-1">
                <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                  <Clock className="w-5 h-5 text-teal-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Encryption Completion Alerts</p>
                  <p className="text-white/60 text-xs">Notify when file encryption completes</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${notificationSettings.encryptionAlerts ? 'text-teal-400' : 'text-gray-400'}`}>
                  {notificationSettings.encryptionAlerts ? 'On' : 'Off'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer" onClick={(e: any) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={notificationSettings.encryptionAlerts}
                    onChange={() => updateNotificationSetting('encryptionAlerts', !notificationSettings.encryptionAlerts)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </button>

            <button
              onClick={() => navigate('/notification-settings/decryption-alerts')}
              className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
            >
              <div className="flex items-center flex-1">
                <div className="bg-purple-500/30 p-2 rounded-lg mr-3">
                  <Shield className="w-5 h-5 text-purple-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Decryption Alerts</p>
                  <p className="text-white/60 text-xs">Notify when decryption succeeds or fails</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${notificationSettings.decryptionAlerts ? 'text-teal-400' : 'text-gray-400'}`}>
                  {notificationSettings.decryptionAlerts ? 'On' : 'Off'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer" onClick={(e: any) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={notificationSettings.decryptionAlerts}
                    onChange={() => updateNotificationSetting('decryptionAlerts', !notificationSettings.decryptionAlerts)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </button>

            <button
              onClick={() => navigate('/notification-settings/security-alerts')}
              className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
            >
              <div className="flex items-center flex-1">
                <div className="bg-red-500/30 p-2 rounded-lg mr-3">
                  <AlertTriangle className="w-5 h-5 text-red-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Tamper Detection Alerts</p>
                  <p className="text-white/60 text-xs">Get notified if file integrity fails (SHA-3)</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${notificationSettings.securityAlerts ? 'text-teal-400' : 'text-gray-400'}`}>
                  {notificationSettings.securityAlerts ? 'On' : 'Off'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer" onClick={(e: any) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={notificationSettings.securityAlerts}
                    onChange={() => updateNotificationSetting('securityAlerts', !notificationSettings.securityAlerts)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </button>

            <button
              onClick={() => navigate('/notification-settings/login-alerts')}
              className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
            >
              <div className="flex items-center flex-1">
                <div className="bg-orange-500/30 p-2 rounded-lg mr-3">
                  <Key className="w-5 h-5 text-orange-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Login & Security Alerts</p>
                  <p className="text-white/60 text-xs">Receive alerts for login attempts and RSA updates</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${notificationSettings.loginAlerts ? 'text-teal-400' : 'text-gray-400'}`}>
                  {notificationSettings.loginAlerts ? 'On' : 'Off'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer" onClick={(e: any) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={notificationSettings.loginAlerts}
                    onChange={() => updateNotificationSetting('loginAlerts', !notificationSettings.loginAlerts)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </button>

            <button
              onClick={() => navigate('/notification-settings/system-updates')}
              className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all"
            >
              <div className="flex items-center flex-1">
                <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                  <FileText className="w-5 h-5 text-blue-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">System Updates</p>
                  <p className="text-white/60 text-xs">Notifications for app updates and new features</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${notificationSettings.systemUpdates ? 'text-teal-400' : 'text-gray-400'}`}>
                  {notificationSettings.systemUpdates ? 'On' : 'Off'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer" onClick={(e: any) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={notificationSettings.systemUpdates}
                    onChange={() => updateNotificationSetting('systemUpdates', !notificationSettings.systemUpdates)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </button>
          </div>

          {/* Information Card */}
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-3xl p-5">
            <div className="flex items-start">
              <Bell className="w-6 h-6 text-blue-300 mr-3 mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-1">Stay Informed</h4>
                <p className="text-blue-200 text-sm">
                  Configure individual notification preferences to stay updated on your encryption activity and security events.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
