import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, History } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';

export function DecryptionHistorySettingScreen() {
  const { privacySettings, updatePrivacySettings } = useUser();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const [decryptionHistory, setDecryptionHistory] = useState(privacySettings.decryptionHistory);

  const handleToggle = () => {
    const newValue = !decryptionHistory;
    setDecryptionHistory(newValue);
    updatePrivacySettings({ decryptionHistory: newValue });
  };

  const handleSave = () => {
    addNotification({
      type: 'encryption',
      title: 'Decryption History Updated',
      description: `Decryption history logging has been ${decryptionHistory ? 'enabled' : 'disabled'}.`
    });
    navigate('/privacy-settings');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/privacy-settings')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <h1 className="text-white text-2xl font-bold">Decryption History</h1>
          <p className="text-teal-300 text-sm">Control activity history logging</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-purple-500/30 p-3 rounded-lg mr-3">
                <History className="w-6 h-6 text-purple-300" />
              </div>
              <h3 className="text-white font-semibold text-lg">Activity History</h3>
            </div>
            
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              When enabled, all encryption and decryption activities are logged in your History page. 
              This helps you track and audit your file security operations.
            </p>

            <div className="bg-blue-500/20 border border-blue-400/30 rounded-2xl p-4 mb-6">
              <p className="text-blue-200 text-sm">
                <strong>Note:</strong> History includes timestamps, file names, encryption methods, 
                and integrity verification results for audit purposes.
              </p>
            </div>

            <div className="flex items-center justify-between bg-black/30 rounded-2xl p-4">
              <span className="text-white font-medium">Save Activity History</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={decryptionHistory}
                  onChange={handleToggle}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-teal-500"></div>
              </label>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-4 rounded-full font-semibold transition-all duration-300"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
