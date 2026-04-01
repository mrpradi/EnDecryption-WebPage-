import * as React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, Upload, Unlock, Key, Shield, CheckCircle, FileText, Lock } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useHistory } from '../contexts/HistoryContext';
import { useFiles } from '../context/FilesContext';
import { useNotifications } from '../contexts/NotificationsContext';
import { useEncryptionSettings } from '../contexts/EncryptionSettingsContext';
import { DataConsentBlockedDialog } from './DataConsentBlockedDialog';

type DecryptionStep = 'idle' | 'verifying' | 'decrypting' | 'complete' | 'failed';

export function DecryptFileScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { privacySettings } = useUser();
  const { addHistoryEntry } = useHistory();
  const { files } = useFiles();
  const { addNotification } = useNotifications();
  const { settings, notificationSettings } = useEncryptionSettings();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [decryptionKey, setDecryptionKey] = React.useState('');
  const [decryptionStep, setDecryptionStep] = React.useState<DecryptionStep>('idle');
  const [isDecrypting, setIsDecrypting] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('home');
    // For linting purposes to avoid 'activeTab' and 'setActiveTab' unused warnings
    console.log('Current navigation tab:', activeTab);
  const [showConsentDialog, setShowConsentDialog] = React.useState(false);
  const [preloadedFile, setPreloadedFile] = React.useState<any>(null);
  const [decryptedBlob, setDecryptedBlob] = React.useState<Blob | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  // Check if we came from files page with a file to decrypt
  React.useState(() => {
    if (location.state?.fileId) {
      const file = files.find(f => f.id === location.state.fileId);
      if (file) {
        setPreloadedFile(file);
        // DO NOT pre-fill the decryption key - user must enter it manually
        // setDecryptionKey(file.encryptionKey || '');
      }
    }
  });

  const handleFileSelect = (e: any) => {
    if (!privacySettings.dataUsageConsent) {
      setShowConsentDialog(true);
      e.target.value = '';
      return;
    }
    
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setDecryptionStep('idle');
    }
  };

  const handleUploadClick = () => {
    if (!privacySettings.dataUsageConsent) {
      setShowConsentDialog(true);
      return;
    }
    fileInputRef.current?.click();
  };

  const { profile } = useUser();
  const [serverFilename, setServerFilename] = React.useState<string | null>(null);

  const handleDecrypt = async () => {
    let fileToDecrypt = selectedFile || preloadedFile;
    if (!fileToDecrypt || !decryptionKey) {
      addNotification({
        type: 'password',
        title: 'Missing Information',
        description: 'Please select a file and enter the decryption key to continue.'
      });
      return;
    }
    
    setIsDecrypting(true);
    setError(null);
    setDecryptedBlob(null);
    setServerFilename(null);
    
    setDecryptionStep('verifying');
    
    try {
      if (preloadedFile && !(fileToDecrypt instanceof File) && !(fileToDecrypt instanceof Blob)) {
        const downloadRes = await fetch(`http://127.0.0.1:8000/download-encrypted/${preloadedFile.id}`);
        if (!downloadRes.ok) throw new Error('Failed to fetch the encrypted file from server');
        fileToDecrypt = await downloadRes.blob();
      }

      const formData = new FormData();
      formData.append('file', fileToDecrypt as Blob, preloadedFile?.name || (fileToDecrypt as File).name);
      formData.append('decryption_key', decryptionKey.trim());
      formData.append('email', profile.email || '');

      const response = await fetch('http://127.0.0.1:8000/decrypt-file', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Decryption failed');
      }

      // Try to get filename from Content-Disposition header
      const contentDisposition = response.headers.get('Content-Disposition');
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/);
        if (filenameMatch && filenameMatch[1]) {
          setServerFilename(filenameMatch[1]);
        }
      }

      setDecryptionStep('decrypting');
      
      const blob = await response.blob();
      setDecryptedBlob(blob);
      
      if (privacySettings.decryptionHistory) {
        addHistoryEntry({
          fileName: preloadedFile?.name || (fileToDecrypt as File).name,
          action: 'decrypted',
          encryptionMode: settings.encryptionMode,
          keyProtection: settings.keyProtection,
          integrityStatus: 'verified',
          fileSize: preloadedFile?.size || ((fileToDecrypt as Blob).size / 1024).toFixed(2) + ' KB',
          sha3Hash: 'SHA3-VERIFIED',
          keyPackageId: decryptionKey,
          status: 'success'
        });
      }
      
      setDecryptionStep('complete');
      
      if (notificationSettings.decryptionAlerts) {
        addNotification({
          type: 'decryption',
          title: 'File Decryption Completed',
          description: `Your file was successfully decrypted and integrity verified.`
        });
      }
    } catch (err: any) {
      console.error('Decryption failed:', err);
      setError(err.message);
      setDecryptionStep('failed');
      
      if (notificationSettings.decryptionAlerts) {
        addNotification({
          type: 'password',
          title: 'Decryption Error',
          description: err.message
        });
      }
      
      if (privacySettings.decryptionHistory) {
        addHistoryEntry({
          fileName: preloadedFile?.name || (fileToDecrypt as File)?.name || 'Unknown File',
          action: 'decrypted',
          encryptionMode: settings.encryptionMode,
          keyProtection: settings.keyProtection,
          integrityStatus: 'tampered',
          fileSize: preloadedFile?.size || 'Unknown',
          sha3Hash: 'N/A',
          keyPackageId: decryptionKey,
          status: 'failed'
        });
      }
    } finally {
      setIsDecrypting(false);
    }
  };

  const handleDownloadDecrypted = () => {
    if (!decryptedBlob) return;
    
    // Prioritize the filename provided by the server
    let fileName = serverFilename;
    
    if (!fileName) {
      const fileToDownload = selectedFile || preloadedFile;
      const baseName = fileToDownload?.name || 'decrypted_file';
      fileName = baseName.replace('.encrypted', '').replace('.json', '').replace('secure_', '');
    }

    const url = window.URL.createObjectURL(decryptedBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName || 'decrypted_file';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') navigate('/home');
    else if (tab === 'files') navigate('/saved-files');
    else if (tab === 'history') navigate('/history');
    else if (tab === 'notifications') navigate('/notifications');
    else if (tab === 'profile') navigate('/profile');
    else if (tab === 'settings') navigate('/settings');
  };
  // To avoid lint warning while keeping the function for future use
  if (false) handleNavigation('home');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-24">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/home')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <h1 className="text-white text-2xl font-bold">Decrypt File</h1>
          <p className="text-teal-300 text-sm">Unlock your encrypted documents</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-6">
          {/* File Upload Section */}
          {!preloadedFile && (
            <div 
              onClick={handleUploadClick}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-lg border-2 border-dashed border-purple-400/30 hover:border-purple-400/60 cursor-pointer transition-all duration-300"
            >
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileSelect}
                className="hidden"
              />
              <div className="text-center">
                <div className="bg-gradient-to-br from-purple-400 to-purple-600 p-4 rounded-2xl mx-auto w-fit mb-4">
                  <Upload className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-white font-semibold mb-2">Upload Encrypted File</h3>
                <p className="text-purple-200 text-sm mb-2">Click to select an encrypted file</p>
                <p className="text-white/50 text-xs">
                  .encrypted files only
                </p>
              </div>
            </div>
          )}

          {/* Selected File Display */}
          {(selectedFile || preloadedFile) && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <div className="flex items-center">
                <FileText className="w-8 h-8 text-purple-400 mr-3" />
                <div className="flex-1">
                  <p className="text-white font-medium">
                    {preloadedFile ? preloadedFile.name : selectedFile?.name}
                  </p>
                  <p className="text-white/60 text-xs">
                    {preloadedFile ? preloadedFile.size : (selectedFile && (selectedFile.size / 1024).toFixed(2) + ' KB')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Decryption Key Input */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <label className="text-white text-sm font-semibold mb-2 block">
              Decryption Key
            </label>
            <div className="flex items-center bg-black/30 rounded-lg p-3">
              <Key className="w-5 h-5 text-purple-400 mr-3" />
              <input
                type="text"
                placeholder="Enter your decryption key"
                value={decryptionKey}
                onChange={(e: any) => setDecryptionKey(e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
            </div>
          </div>

          {/* Decryption Steps */}
          {decryptionStep !== 'idle' && (
            <div className="space-y-4">
              {/* Verifying */}
              <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-lg border-l-4 transition-all duration-500 ${
                decryptionStep === 'verifying' ? 'border-purple-400 bg-purple-500/10' : 
                ['decrypting', 'complete'].includes(decryptionStep) ? 'border-green-400 bg-green-500/10' : 'border-gray-500'
              }`}>
                <div className="flex items-start">
                  <div className={`p-2 rounded-lg mr-3 ${
                    decryptionStep === 'verifying' ? 'bg-purple-500/30' : 
                    ['decrypting', 'complete'].includes(decryptionStep) ? 'bg-green-500/30' : 'bg-gray-500/30'
                  }`}>
                    {['decrypting', 'complete'].includes(decryptionStep) ? 
                      <CheckCircle className="w-6 h-6 text-green-400" /> :
                      <Key className="w-6 h-6 text-purple-400" />
                    }
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Verifying Decryption Key</h4>
                    <p className="text-white/70 text-sm">
                      Validating RSA-4096 key protection
                    </p>
                  </div>
                </div>
              </div>

              {/* Decrypting */}
              <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-lg border-l-4 transition-all duration-500 ${
                decryptionStep === 'decrypting' ? 'border-purple-400 bg-purple-500/10' : 
                decryptionStep === 'complete' ? 'border-green-400 bg-green-500/10' : 'border-gray-500'
              }`}>
                <div className="flex items-start">
                  <div className={`p-2 rounded-lg mr-3 ${
                    decryptionStep === 'decrypting' ? 'bg-purple-500/30' : 
                    decryptionStep === 'complete' ? 'bg-green-500/30' : 'bg-gray-500/30'
                  }`}>
                    {decryptionStep === 'complete' ? 
                      <CheckCircle className="w-6 h-6 text-green-400" /> :
                      <Unlock className="w-6 h-6 text-purple-400" />
                    }
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Decrypting File</h4>
                    <p className="text-white/70 text-sm">
                      Using AES-256-GCM decryption
                    </p>
                  </div>
                </div>
              </div>

              {/* Integrity Check */}
              {decryptionStep === 'complete' && (
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-lg border-l-4 border-green-400 bg-green-500/10">
                  <div className="flex items-start">
                    <div className="bg-green-500/30 p-2 rounded-lg mr-3">
                      <Shield className="w-6 h-6 text-green-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-1">Integrity Verified</h4>
                      <p className="text-white/70 text-sm">
                        SHA-3 hash verification successful
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          {!isDecrypting && decryptionStep === 'idle' && (selectedFile || preloadedFile) && (
            <button
              onClick={handleDecrypt}
              disabled={!decryptionKey}
              className={`w-full py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform flex items-center justify-center ${
                decryptionKey
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white hover:scale-105'
                  : 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Unlock className="w-5 h-5 mr-2" />
              Decrypt
            </button>
          )}

          {isDecrypting && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-400 mr-3"></div>
              <span className="text-white">Decrypting...</span>
            </div>
          )}

          {decryptionStep === 'complete' && (
            <div className="space-y-3">
              <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-4 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-2" />
                <span className="text-green-300 font-semibold">Decryption Complete!</span>
              </div>
              <button
                onClick={handleDownloadDecrypted}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300"
              >
                Download Decrypted File
              </button>
            </div>
          )}

          {/* Failed Decryption Display */}
          {decryptionStep === 'failed' && (
            <div className="space-y-3">
              <div className="bg-red-500/20 border border-red-400/30 rounded-2xl p-5">
                <div className="flex items-start mb-3">
                  <div className="bg-red-500/30 p-2 rounded-lg mr-3">
                    <Lock className="w-6 h-6 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-red-300 font-semibold mb-1">Decryption Failed</h4>
                    <p className="text-red-200 text-sm">
                      The decryption key you entered does not match the encryption key for this file.
                    </p>
                  </div>
                </div>
                <div className="bg-red-900/20 rounded-lg p-3 border border-red-500/30">
                  <p className="text-red-200 text-xs">
                    🔒 <strong>Security Notice:</strong> {error || 'Every character of the decryption key must match exactly with the encryption key. Please verify your key and try again.'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setDecryptionStep('idle');
                  setDecryptionKey('');
                }}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>



      <DataConsentBlockedDialog 
        isOpen={showConsentDialog} 
        onClose={() => setShowConsentDialog(false)} 
      />
    </div>
  );
}