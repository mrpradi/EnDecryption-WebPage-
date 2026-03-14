import { useNavigate } from 'react-router';
import { ArrowLeft, Key } from 'lucide-react';
import { useEncryptionSettings } from '../contexts/EncryptionSettingsContext';

export function LoginAlertsSettingScreen() {
  const navigate = useNavigate();
  const { notificationSettings, updateNotificationSetting } = useEncryptionSettings();

  const handleToggle = () => {
    updateNotificationSetting('loginAlerts', !notificationSettings.loginAlerts);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/notification-settings')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-2xl">
              <Key className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-white text-2xl font-bold text-center">Login & Security Alerts</h1>
          <p className="text-teal-300 text-sm text-center">Authentication and key management notifications</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">Enable Login Alerts</h3>
                <p className="text-white/70 text-sm">Receive notifications for authentication events</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer ml-3">
                <input
                  type="checkbox"
                  checked={notificationSettings.loginAlerts}
                  onChange={handleToggle}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
              </label>
            </div>
          </div>

          <div className="bg-orange-500/20 border border-orange-400/30 rounded-3xl p-5">
            <h4 className="text-white font-semibold mb-3">What you'll receive:</h4>
            <div className="space-y-2 text-sm text-orange-100">
              <p>• Failed login attempt notifications</p>
              <p>• Incorrect password alerts</p>
              <p>• RSA key generation or updates</p>
              <p>• Welcome messages on first login</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
