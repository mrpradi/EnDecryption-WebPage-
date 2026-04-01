import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Shield, Database, History, Trash2, ShieldCheck } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';
import { useFiles } from '../context/FilesContext';
import { useHistory } from '../contexts/HistoryContext';

export function PrivacySettingsScreen() {
  const navigate = useNavigate();
  const { privacySettings, updatePrivacySettings } = useUser();
  const { addNotification, wipeNotifications } = useNotifications();
  const { clearAllFiles } = useFiles();
  const { clearHistory } = useHistory();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleSave = () => {
    addNotification({
      type: 'encryption',
      title: 'Privacy Settings Saved',
      description: 'Your privacy preferences have been updated successfully.'
    });
    navigate('/settings');
  };

  const { profile } = useUser();
  const handleDeleteAllData = async () => {
    if (!profile.email) return;

    try {
      const response = await fetch(`http://127.0.0.1:8000/wipe-data/${profile.email}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to wipe data on server');
      }

      // Clear local state
      clearAllFiles();
      clearHistory();
      wipeNotifications();
      
      addNotification({
        type: 'tamper',
        title: 'All Data Deleted',
        description: 'All encrypted files and history have been permanently deleted from your account.'
      });
      setShowDeleteDialog(false);
    } catch (err: any) {
      console.error('Failed to delete all data:', err);
      addNotification({
        type: 'password',
        title: 'Deletion Failed',
        description: 'Could not delete all data. Please try again later.'
      });
    }
  };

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
          <h1 className="text-white text-2xl font-bold">Privacy Settings</h1>
          <p className="text-teal-300 text-sm">Control how your data is used and protected</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Privacy Controls */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
            {/* Data Usage Consent */}
            <div className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all">
              <div className="flex items-center flex-1">
                <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                  <Shield className="w-5 h-5 text-blue-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Data Usage Consent</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${privacySettings.dataUsageConsent ? 'text-teal-400' : 'text-gray-400'}`}>
                  {privacySettings.dataUsageConsent ? 'Enabled' : 'Disabled'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings.dataUsageConsent}
                    onChange={() => updatePrivacySettings({ dataUsageConsent: !privacySettings.dataUsageConsent })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>

            {/* Encrypted File Metadata Storage */}
            <div className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all">
              <div className="flex items-center flex-1">
                <div className="bg-teal-500/30 p-2 rounded-lg mr-3">
                  <Database className="w-5 h-5 text-teal-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Encrypted File Metadata Storage</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${privacySettings.metadataStorage ? 'text-teal-400' : 'text-gray-400'}`}>
                  {privacySettings.metadataStorage ? 'Enabled' : 'Disabled'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings.metadataStorage}
                    onChange={() => updatePrivacySettings({ metadataStorage: !privacySettings.metadataStorage })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>

            {/* Decryption History */}
            <div className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all">
              <div className="flex items-center flex-1">
                <div className="bg-purple-500/30 p-2 rounded-lg mr-3">
                  <History className="w-5 h-5 text-purple-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Decryption History</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${privacySettings.decryptionHistory ? 'text-teal-400' : 'text-gray-400'}`}>
                  {privacySettings.decryptionHistory ? 'Enabled' : 'Disabled'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings.decryptionHistory}
                    onChange={() => updatePrivacySettings({ decryptionHistory: !privacySettings.decryptionHistory })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>

          </div>

          {/* Data Management */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
            <div className="p-4 border-b border-white/10">
              <h3 className="text-white font-semibold">Data Management</h3>
            </div>
            <button
              onClick={() => setShowDeleteDialog(true)}
              className="w-full p-4 bg-red-500/10 border-2 border-red-500/30 hover:bg-red-500/20 transition-all"
            >
              <div className="flex items-center">
                <div className="bg-red-500/30 p-2 rounded-lg mr-3">
                  <Trash2 className="w-5 h-5 text-red-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-red-300 font-medium">Delete All Encrypted Data</p>
                  <p className="text-red-200 text-xs">Permanently remove all stored encrypted files and metadata</p>
                </div>
              </div>
            </button>
          </div>

          {/* Data Protection Notice */}
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-3xl p-5">
            <div className="flex items-start">
              <ShieldCheck className="w-6 h-6 text-blue-300 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold mb-1">Data Protection</h4>
                <p className="text-blue-200 text-sm">
                  All encryption keys and user data are protected using AES-256, RSA-4096, and SHA-3 integrity verification.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/settings')}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white py-4 rounded-full font-semibold transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-4 rounded-full font-semibold transition-all duration-300"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-6">
          <div className="bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] rounded-3xl shadow-2xl max-w-md w-full border border-red-500/30">
            <div className="p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-red-500/20 p-4 rounded-full">
                  <Trash2 className="w-8 h-8 text-red-400" />
                </div>
              </div>
              
              <h3 className="text-white text-xl font-bold text-center mb-2">
                Delete All Data?
              </h3>
              
              <p className="text-white/80 text-center mb-4">
                This will permanently delete all encrypted files and metadata from your device.
              </p>
              
              <div className="bg-red-500/20 border border-red-400/30 rounded-2xl p-4 mb-6">
                <p className="text-red-200 text-sm text-center">
                  ⚠️ This action cannot be undone. All your encryption history and saved files will be lost.
                </p>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteDialog(false)}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-full font-semibold transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAllData}
                  className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 rounded-full font-semibold transition-all duration-300"
                >
                  Delete All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}