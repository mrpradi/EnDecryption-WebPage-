import { useNavigate } from 'react-router';
import { ArrowLeft, Shield } from 'lucide-react';
import { useEncryptionSettings } from '../contexts/EncryptionSettingsContext';

export function DecryptionAlertsSettingScreen() {
  const navigate = useNavigate();
  const { notificationSettings, updateNotificationSetting } = useEncryptionSettings();

  const handleToggle = () => {
    updateNotificationSetting('decryptionAlerts', !notificationSettings.decryptionAlerts);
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
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-2xl">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-white text-2xl font-bold text-center">Decryption Alerts</h1>
          <p className="text-teal-300 text-sm text-center">Notifications for decryption success and failure</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">Enable Decryption Alerts</h3>
                <p className="text-white/70 text-sm">Get notified when decryption operations complete</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer ml-3">
                <input
                  type="checkbox"
                  checked={notificationSettings.decryptionAlerts}
                  onChange={handleToggle}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
              </label>
            </div>
          </div>

          <div className="bg-purple-500/20 border border-purple-400/30 rounded-3xl p-5">
            <h4 className="text-white font-semibold mb-3">What you'll receive:</h4>
            <div className="space-y-2 text-sm text-purple-100">
              <p>• Success confirmation with file details</p>
              <p>• SHA-3 integrity verification results</p>
              <p>• Failure alerts if decryption is unsuccessful</p>
              <p>• Wrong password attempt notifications</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
