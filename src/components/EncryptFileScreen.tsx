import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Upload, Lock, Key, Shield, CheckCircle, FileText, Download } from 'lucide-react';
import { useFiles } from '../context/FilesContext';
import { useUser } from '../contexts/UserContext';
import { useHistory } from '../contexts/HistoryContext';
import { useNotifications } from '../contexts/NotificationsContext';
import { useEncryptionSettings } from '../contexts/EncryptionSettingsContext';
import { DataConsentBlockedDialog } from './DataConsentBlockedDialog';

type EncryptionStep = 'idle' | 'step1' | 'step2' | 'step3' | 'complete';

export function EncryptFileScreen() {
  const navigate = useNavigate();
  const { addFile } = useFiles();
  const { privacySettings, profile } = useUser();
  const { addHistoryEntry } = useHistory();
  const { addNotification, unreadCount } = useNotifications();
  const { settings, notificationSettings } = useEncryptionSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [encryptionStep, setEncryptionStep] = useState<EncryptionStep>('idle');
  const [decryptionKey, setDecryptionKey] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [encryptError, setEncryptError] = useState('');
  const [encryptedFileId, setEncryptedFileId] = useState<string | null>(null);
  const [showConsentDialog, setShowConsentDialog] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!privacySettings.dataUsageConsent) {
      setShowConsentDialog(true);
      e.target.value = '';
      return;
    }
    
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setEncryptionStep('idle');
      setEncryptError('');
      setDecryptionKey('');
      setEncryptedFileId(null);
    }
  };

  const handleUploadClick = () => {
    if (!privacySettings.dataUsageConsent) {
      setShowConsentDialog(true);
      return;
    }
    fileInputRef.current?.click();
  };

  const handleEncrypt = async () => {
    if (!selectedFile) return;
    
    setIsEncrypting(true);
    setEncryptError('');
    
    try {
      // Step 1: Send to backend for Hybrid Encryption
      setEncryptionStep('step1');

      const formData = new FormData();
      formData.append('email', profile.email || 'guest@example.com');
      formData.append('file', selectedFile);

      const response = await fetch('http://127.0.0.1:8000/encrypt-file', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Encryption failed on server');
      }

      setEncryptionStep('step2');
      
      // Step 2: Handle JSON response with decryption key
      const data = await response.json();
      console.log('Encryption Response:', data); // DEBUG
      
      const realKey = data.decryption_key;
      setDecryptionKey(realKey);
      
      if (data.file_id !== undefined && data.file_id !== null) {
        setEncryptedFileId(data.file_id.toString());
      } else {
        console.warn('Backend missing file_id in response');
        setEncryptedFileId(null);
      }
      
      setEncryptionStep('step3');

      // Add to saved files list only if metadata storage is enabled
      if (privacySettings.metadataStorage) {
      const encryptedFile = {
        id: (data.file_id || Date.now()).toString(),
        name: selectedFile.name + '.encrypted',
        size: (selectedFile.size / 1024).toFixed(2) + ' KB',
        date: new Date().toLocaleDateString(),
        encrypted: true,
        encryptionKey: realKey,
        encryptedContent: 'ENCRYPTED_JSON_PACKAGE'
      };
      addFile(encryptedFile);
    }
    
    // Add to history if decryption history is enabled
    if (privacySettings.decryptionHistory) {
      addHistoryEntry({
        fileName: selectedFile.name,
        action: 'encrypted',
        encryptionMode: settings.encryptionMode,
        keyProtection: settings.keyProtection,
        integrityStatus: 'verified',
        fileSize: (selectedFile.size / 1024).toFixed(2) + ' KB',
        sha3Hash: 'SHA3-VERIFIED',
        keyPackageId: realKey,
        status: 'success'
      });
    }
    
    setEncryptionStep('complete');
    setIsEncrypting(false);
    
    // Add notification if enabled
    if (notificationSettings.encryptionAlerts) {
      addNotification({
        type: 'encryption',
        title: 'File Encrypted Successfully',
        description: `Your file '${selectedFile.name}' was encrypted using Hybrid AES+RSA protection.`
      });
    }

    } catch (err: any) {
      console.error('Encryption error:', err);
      setEncryptError(err.message || 'An error occurred during encryption');
      setEncryptionStep('idle');
    } finally {
      setIsEncrypting(false);
    }
  };

  const handleDownload = async () => {
    if (!selectedFile) return;
    
    try {
      console.log('Attempting download for fileId:', encryptedFileId); // DEBUG
      
      // If we have a file_id, download from backend
      if (encryptedFileId) {
        const response = await fetch(`http://127.0.0.1:8000/download-encrypted/${encryptedFileId}`);
        if (!response.ok) {
          const errorMsg = await response.text();
          throw new Error(`Server returned ${response.status}: ${errorMsg}`);
        }
        
        const blob = await response.blob();
        if (blob.size === 0) throw new Error('Received an empty file from the server');
        
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `secure_${selectedFile.name}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } else {
        // Fallback or error if no file_id returned
        setEncryptError('Missing file_id from server. Did you update your backend Python code to return "file_id": file_id?');
      }
    } catch (err: any) {
      console.error('Download error:', err);
      setEncryptError('Frontend Error: ' + err.message);
    }
  };

  const handleSaveFile = () => {
    navigate('/saved-files');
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
          <h1 className="text-white text-2xl font-bold">Encrypt File</h1>
          <p className="text-teal-300 text-sm">Secure your documents with military-grade encryption</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-6">
          {/* File Upload Section */}
          <div 
            onClick={handleUploadClick}
            className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-lg border-2 border-dashed border-teal-400/30 hover:border-teal-400/60 cursor-pointer transition-all duration-300"
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileSelect}
              className="hidden"
            />
            <div className="text-center">
              <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-4 rounded-2xl mx-auto w-fit mb-4">
                <Upload className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-2">Upload File</h3>
              <p className="text-teal-200 text-sm mb-2">Click to select a file</p>
              <p className="text-white/50 text-xs">
                Supported: PDF, PNG, JPG, DOCX, TXT
              </p>
            </div>
          </div>

          {/* Selected File Display */}
          {selectedFile && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <div className="flex items-center">
                <FileText className="w-8 h-8 text-teal-400 mr-3" />
                <div className="flex-1">
                  <p className="text-white font-medium">{selectedFile.name}</p>
                  <p className="text-white/60 text-xs">
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {encryptError && (
            <div className="bg-red-500/20 border border-red-500/30 rounded-2xl p-4 flex items-center">
              <span className="text-red-200 text-sm">{encryptError}</span>
            </div>
          )}

          {/* Encryption Steps */}
          {encryptionStep !== 'idle' && (
            <div className="space-y-4">
              {/* Step 1: AES-256-GCM */}
              <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-lg border-l-4 transition-all duration-500 ${
                encryptionStep === 'step1' ? 'border-teal-400 bg-teal-500/10' : 
                ['step2', 'step3', 'complete'].includes(encryptionStep) ? 'border-green-400 bg-green-500/10' : 'border-gray-500'
              }`}>
                <div className="flex items-start">
                  <div className={`p-2 rounded-lg mr-3 ${
                    encryptionStep === 'step1' ? 'bg-teal-500/30' : 
                    ['step2', 'step3', 'complete'].includes(encryptionStep) ? 'bg-green-500/30' : 'bg-gray-500/30'
                  }`}>
                    {['step2', 'step3', 'complete'].includes(encryptionStep) ? 
                      <CheckCircle className="w-6 h-6 text-green-400" /> :
                      <Lock className="w-6 h-6 text-teal-400" />
                    }
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Step 1: AES-256-GCM Encryption</h4>
                    <p className="text-white/70 text-sm mb-2">
                      Encrypt file using AES-256-GCM algorithm
                    </p>
                    <p className="text-teal-300 text-xs">
                      ✓ Confidentiality, authentication, and integrity
                    </p>
                    {encryptionStep === 'step1' && (
                      <div className="mt-2 bg-teal-500/20 rounded px-2 py-1 inline-block">
                        <span className="text-teal-300 text-xs font-medium">Tamper detection enabled</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 2: RSA-4096 */}
              <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-lg border-l-4 transition-all duration-500 ${
                encryptionStep === 'step2' ? 'border-teal-400 bg-teal-500/10' : 
                ['step3', 'complete'].includes(encryptionStep) ? 'border-green-400 bg-green-500/10' : 'border-gray-500'
              }`}>
                <div className="flex items-start">
                  <div className={`p-2 rounded-lg mr-3 ${
                    encryptionStep === 'step2' ? 'bg-teal-500/30' : 
                    ['step3', 'complete'].includes(encryptionStep) ? 'bg-green-500/30' : 'bg-gray-500/30'
                  }`}>
                    {['step3', 'complete'].includes(encryptionStep) ? 
                      <CheckCircle className="w-6 h-6 text-green-400" /> :
                      <Key className="w-6 h-6 text-teal-400" />
                    }
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Step 2: RSA-4096 Key Protection</h4>
                    <p className="text-white/70 text-sm mb-2">
                      Generate AES session key and encrypt using RSA-4096
                    </p>
                    <p className="text-teal-300 text-xs">
                      ✓ Secure key output generated
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3: SHA-3 */}
              <div className={`bg-white/10 backdrop-blur-sm rounded-2xl p-5 shadow-lg border-l-4 transition-all duration-500 ${
                encryptionStep === 'step3' ? 'border-teal-400 bg-teal-500/10' : 
                encryptionStep === 'complete' ? 'border-green-400 bg-green-500/10' : 'border-gray-500'
              }`}>
                <div className="flex items-start">
                  <div className={`p-2 rounded-lg mr-3 ${
                    encryptionStep === 'step3' ? 'bg-teal-500/30' : 
                    encryptionStep === 'complete' ? 'bg-green-500/30' : 'bg-gray-500/30'
                  }`}>
                    {encryptionStep === 'complete' ? 
                      <CheckCircle className="w-6 h-6 text-green-400" /> :
                      <Shield className="w-6 h-6 text-teal-400" />
                    }
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Step 3: SHA-3 Integrity Hash</h4>
                    <p className="text-white/70 text-sm mb-2">
                      Compute SHA-3 hash and store metadata
                    </p>
                    <p className="text-teal-300 text-xs">
                      ✓ Integrity verification enabled
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Decryption Key Display */}
          {decryptionKey && (
            <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/30 rounded-2xl p-5 shadow-lg">
              <label className="text-orange-300 text-sm font-semibold mb-2 block">
                Decryption Key
              </label>
              <div className="bg-black/30 rounded-lg p-3 mb-2">
                <p className="text-white font-mono text-sm break-all">{decryptionKey}</p>
              </div>
              <p className="text-orange-200 text-xs">
                ⚠️ Save this key securely. You'll need it to decrypt your file.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          {!isEncrypting && encryptionStep === 'idle' && selectedFile && (
            <button
              onClick={handleEncrypt}
              className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <Lock className="w-5 h-5 mr-2" />
              Encrypt
            </button>
          )}

          {isEncrypting && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-teal-400 mr-3"></div>
              <span className="text-white">Encrypting...</span>
            </div>
          )}

          {encryptionStep === 'complete' && (
            <div className="space-y-3">
              <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-4 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-2" />
                <span className="text-green-300 font-semibold">Encryption Complete!</span>
              </div>
              <button
                onClick={handleDownload}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300 flex items-center justify-center"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Encrypted File
              </button>
              <button
                onClick={handleSaveFile}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300"
              >
                View in Saved Files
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