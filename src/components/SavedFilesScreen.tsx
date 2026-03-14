import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, FileText, Lock, Unlock, Trash2, Download, MoreVertical, Info, User } from 'lucide-react';
import { useFiles, SavedFile } from '../context/FilesContext';
import { useNotifications } from '../contexts/NotificationsContext';
import { useUser } from '../contexts/UserContext';

export function SavedFilesScreen() {
  const navigate = useNavigate();
  const { files, removeFile } = useFiles();
  const { showConfirm } = useNotifications();
  const { privacySettings, profile } = useUser();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [backendFiles, setBackendFiles] = useState<SavedFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchFiles = async () => {
      if (!profile?.email) return;
      try {
        setIsLoading(true);
        const res = await fetch(`http://127.0.0.1:8000/encrypted-files/${profile.email}`);
        if (!res.ok) throw new Error('Failed to fetch files');
        const data = await res.json();
        
        if (data.encrypted_files) {
          const mappedFiles: SavedFile[] = data.encrypted_files.map((f: any) => ({
            id: f.id.toString(),
            name: f.file_name,
            size: 'Unknown',
            date: new Date(f.created_at).toLocaleDateString(),
            encrypted: true,
            encryptedContent: `ENCRYPTED_CONTENT_${f.file_name}`
          }));
          setBackendFiles(mappedFiles);
        }
      } catch (err) {
        console.error('Error fetching backend files:', err);
        // Fallback to local files if backend fails
        setBackendFiles(files);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFiles();
  }, [profile?.email, files]);

  // Use backendFiles as the source of truth for rendering
  const displayFiles = backendFiles.length > 0 ? backendFiles : files;

  const handleDownload = async (file: SavedFile) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/download-encrypted/${file.id}`);
      if (!response.ok) throw new Error('Download failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error downloading backend file:', err);
    }
    setActiveMenu(null);
  };

  const handleDecrypt = (fileId: string) => {
    // Navigate to decrypt page
    navigate('/decrypt-file', { state: { fileId } });
  };

  const handleOpen = (file: SavedFile) => {
    // Open the file in a new window showing encrypted content
    const content = file.encryptedContent || `ENCRYPTED_CONTENT_${file.name}_${file.id}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const newWindow = window.open(url, '_blank');
    if (newWindow) {
      newWindow.document.title = file.name;
    }
    setTimeout(() => window.URL.revokeObjectURL(url), 100);
    setActiveMenu(null);
  };

  const handleDelete = (fileId: string) => {
    showConfirm(
      'Delete File',
      'Are you sure you want to delete this file? This action cannot be undone.',
      () => removeFile(fileId),
      'danger'
    );
    setActiveMenu(null);
  };



  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-24 md:pb-0">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between">
            {/* Left Side - Back Button and Title */}
            <div className="flex-1">
              <button
                onClick={() => navigate('/home')}
                className="text-teal-400 hover:text-teal-300 mb-4 md:mb-6 flex items-center transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="font-medium">Back</span>
              </button>
              <div>
                <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">Saved Files</h1>
                <p className="text-teal-300 text-sm md:text-base">{displayFiles.length} encrypted files</p>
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
        <div className="max-w-7xl mx-auto space-y-3">
          {/* Privacy Notice for Metadata Storage */}
          {!privacySettings.metadataStorage && (
            <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-3xl p-4 mb-4">
              <div className="flex items-start">
                <Info className="w-5 h-5 text-yellow-300 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-yellow-200 font-semibold text-sm mb-1">
                    File Storage Disabled
                  </h4>
                  <p className="text-yellow-100 text-xs leading-relaxed">
                    Metadata storage is currently disabled in Privacy Settings. New encrypted files won't be saved here automatically.
                  </p>
                  <button
                    onClick={() => navigate('/privacy-settings')}
                    className="mt-2 text-yellow-200 text-xs font-semibold underline hover:text-yellow-100"
                  >
                    Change Settings
                  </button>
                </div>
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400"></div>
            </div>
          ) : displayFiles.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 text-center shadow-lg">
              <div className="bg-white/10 p-6 rounded-full mx-auto w-fit mb-4">
                <FileText className="w-16 h-16 text-white/30" />
              </div>
              <h3 className="text-white text-xl font-semibold mb-2">No Encrypted Files Here !!</h3>
              <p className="text-white/60 text-sm mb-6">Start encrypting your files to see them here</p>
              <button
                onClick={() => navigate('/encrypt-file')}
                className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300"
              >
                Encrypt Files
              </button>
            </div>
          ) : (
            displayFiles.map((file) => (
              <div
                key={file.id}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg hover:bg-white/15 transition-all duration-300 relative"
                style={{ zIndex: activeMenu === file.id ? 50 : 1 }}
              >
                <div className="flex items-center">
                  <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-3 rounded-xl mr-4">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium text-sm truncate mb-1">
                      {file.name}
                    </h3>
                    <div className="flex items-center text-xs text-white/60 space-x-3">
                      <span>{file.size}</span>
                      <span>•</span>
                      <span>{file.date}</span>
                    </div>
                    {file.encrypted && (
                      <div className="flex items-center mt-2">
                        <Lock className="w-3 h-3 text-green-400 mr-1" />
                        <span className="text-green-400 text-xs font-medium">Encrypted</span>
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <button
                      onClick={() => setActiveMenu(activeMenu === file.id ? null : file.id)}
                      className="text-white/60 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>

                    {activeMenu === file.id && (
                      <>
                        {/* Backdrop to close menu when clicking outside */}
                        <div 
                          className="fixed inset-0 z-40" 
                          onClick={() => setActiveMenu(null)}
                        />
                        
                        {/* Dropdown Menu */}
                        <div className="absolute right-0 top-10 bg-[#0A1F44] border border-white/20 rounded-xl shadow-2xl overflow-hidden w-44 z-50">
                          <button
                            onClick={() => handleOpen(file)}
                            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-all flex items-center text-sm"
                          >
                            <FileText className="w-4 h-4 mr-2 text-blue-400" />
                            Open
                          </button>
                          <button
                            onClick={() => handleDownload(file)}
                            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-all flex items-center text-sm"
                          >
                            <Download className="w-4 h-4 mr-2 text-teal-400" />
                            Download
                          </button>
                          <button
                            onClick={() => handleDecrypt(file.id)}
                            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-all flex items-center text-sm"
                          >
                            <Unlock className="w-4 h-4 mr-2 text-purple-400" />
                            Decrypt
                          </button>
                          <button
                            onClick={() => handleDelete(file.id)}
                            className="w-full px-4 py-3 text-left text-red-400 hover:bg-red-500/20 transition-all flex items-center text-sm"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Stats Section */}
      {displayFiles.length > 0 && (
        <div className="px-6 mt-6">
          <div className="max-w-md mx-auto">
            <div className="bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-400/30 rounded-3xl p-6 shadow-xl">
              <h3 className="text-white font-semibold mb-4">Storage Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-white/60 text-xs mb-1">Total Files</p>
                  <p className="text-white text-2xl font-bold">{displayFiles.length}</p>
                </div>
                <div>
                  <p className="text-white/60 text-xs mb-1">Encrypted</p>
                  <p className="text-green-400 text-2xl font-bold">
                    {displayFiles.filter(f => f.encrypted).length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}