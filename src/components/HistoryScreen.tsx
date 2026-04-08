import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Lock, Unlock, AlertTriangle, ChevronDown, ChevronUp, Shield, Trash2, Download, User, Info } from 'lucide-react';
import { useHistory } from '../contexts/HistoryContext';
import { useNotifications } from '../contexts/NotificationsContext';
import { useUser } from '../contexts/UserContext';

export function HistoryScreen() {
  const navigate = useNavigate();
  const { history, clearHistory, isLoading, refreshHistory } = useHistory();
  const { unreadCount, addNotification, showConfirm } = useNotifications();
  const { privacySettings, profile } = useUser();
  const [filter, setFilter] = useState<'all' | 'encrypted' | 'decrypted' | 'tampered'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('history');

  const getFilteredHistory = () => {
    let filtered = history;
    
    if (filter !== 'all') {
      filtered = history.filter(entry => {
        if (filter === 'encrypted') return entry.action === 'encrypted';
        if (filter === 'decrypted') return entry.action === 'decrypted';
        if (filter === 'tampered') return entry.integrityStatus === 'tampered';
        return true;
      });
    }

    return sortOrder === 'newest' ? filtered : [...filtered].reverse();
  };

  const toggleExpand = (id: string) => {
    setExpandedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (entry: any) => {
    if (entry.integrityStatus === 'tampered') {
      return <AlertTriangle className="w-6 h-6 text-red-300" />;
    }
    if (entry.action === 'encrypted') {
      return <Lock className="w-6 h-6 text-teal-300" />;
    }
    return <Unlock className="w-6 h-6 text-green-300" />;
  };

  const getStatusColor = (entry: any) => {
    if (entry.integrityStatus === 'tampered') return 'from-red-500/30 to-red-600/30';
    if (entry.action === 'encrypted') return 'from-blue-500/30 to-teal-500/30';
    return 'from-green-500/30 to-green-600/30';
  };

  const handleClearHistory = () => {
    showConfirm(
      'Clear All History',
      'Are you sure you want to clear all history? This action cannot be undone.',
      () => {
        clearHistory();
        addNotification({
          type: 'password',
          title: 'History Cleared',
          description: 'All encryption and decryption history has been successfully deleted.'
        });
      },
      'danger'
    );
  };

  const handleExportLog = () => {
    if (filteredHistory.length === 0) {
      addNotification({
        type: 'password',
        title: 'No History Available',
        description: 'There is no history to export. Perform some encryption or decryption operations first.'
      });
      return;
    }

    // Create a detailed log file
    const logContent = [
      '='.repeat(80),
      'SECURE FILE ENCRYPTION & DECRYPTION SYSTEM',
      'ACTIVITY LOG EXPORT',
      '='.repeat(80),
      '',
      `Export Date: ${new Date().toLocaleString()}`,
      `Total Entries: ${filteredHistory.length}`,
      `Filter: ${filter === 'all' ? 'All Activities' : filter}`,
      `Sort Order: ${sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}`,
      '',
      '='.repeat(80),
      '',
      ...filteredHistory.map((entry, index) => {
        return [
          `Entry #${index + 1}`,
          '-'.repeat(80),
          `File Name: ${entry.fileName}`,
          `Action: ${entry.action.toUpperCase()}`,
          `Status: ${entry.status.toUpperCase()}`,
          `Timestamp: ${formatDate(entry.timestamp)}`,
          `File Size: ${entry.fileSize}`,
          `Encryption Mode: ${entry.encryptionMode}`,
          `Key Protection: ${entry.keyProtection}`,
          `Integrity Status: ${entry.integrityStatus}`,
          `SHA-3 Hash: ${entry.sha3Hash}`,
          `Key Package ID: ${entry.keyPackageId}`,
          '',
        ].join('\\n');
      }),
      '='.repeat(80),
      'END OF LOG',
      '='.repeat(80),
    ].join('\\n');

    // Create and download the file
    const blob = new Blob([logContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `encryption_log_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    addNotification({
      type: 'encryption',
      title: 'Log Exported Successfully',
      description: `Your encryption activity log has been saved as encryption_log_${new Date().toISOString().split('T')[0]}.txt`
    });
  };

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') navigate('/home');
    else if (tab === 'files') navigate('/saved-files');
    else if (tab === 'history') return; // Already on history
    else if (tab === 'notifications') navigate('/notifications');
    else if (tab === 'profile') navigate('/profile');
    else if (tab === 'settings') navigate('/settings');
  };

  const filteredHistory = getFilteredHistory();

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
                <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">Encryption & Decryption History</h1>
                <div className="flex items-center">
                  <p className="text-teal-300 text-sm md:text-base mr-3">Track all your secure file activities</p>
                  {isLoading && (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-teal-400"></div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Right Side - Actions */}
            <div className="flex items-center gap-4">
              <button 
                onClick={refreshHistory}
                disabled={isLoading}
                className="bg-white/5 hover:bg-white/10 p-3 rounded-2xl text-teal-300 transition-all active:scale-95"
                title="Refresh History"
              >
                <Shield className={`w-5 h-5 ${isLoading ? 'animate-pulse' : ''}`} />
              </button>
              
              {/* User Profile (Desktop Only) */}
              <div className="hidden md:flex items-center bg-white/5 hover:bg-white/10 transition-colors rounded-2xl px-4 py-2 cursor-pointer">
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
      </div>

      <div className="px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Filter & Sort */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex gap-3">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="flex-1 bg-black/30 text-white rounded-xl p-2 text-sm outline-none"
              >
                <option value="all">All Activities</option>
                <option value="encrypted">Encrypted</option>
                <option value="decrypted">Decrypted</option>
                <option value="tampered">Tamper Detected</option>
              </select>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="flex-1 bg-black/30 text-white rounded-xl p-2 text-sm outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Privacy Notice for History Logging */}
          {!privacySettings.decryptionHistory && (
            <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-3xl p-4">
              <div className="flex items-start">
                <Info className="w-5 h-5 text-yellow-300 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-yellow-200 font-semibold text-sm mb-1">
                    History Logging Disabled
                  </h4>
                  <p className="text-yellow-100 text-xs leading-relaxed">
                    Activity history logging is currently disabled. New encryption and decryption operations won't be recorded.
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

          {/* History List */}
          {isLoading && history.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-20 text-center shadow-lg">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400 mx-auto mb-4"></div>
              <p className="text-white/60 text-sm">Fetching your activity history...</p>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 text-center shadow-lg">
              <div className="bg-gradient-to-br from-teal-500/30 to-blue-500/30 p-6 rounded-full mx-auto w-fit mb-4">
                <Shield className="w-12 h-12 text-teal-300" />
              </div>
              <h3 className="text-white font-semibold mb-2">No encryption activity yet</h3>
              <p className="text-white/60 text-sm">
                Your encrypted and decrypted files will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredHistory.map((entry) => (
                <div key={entry.id} className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
                  <button
                    onClick={() => toggleExpand(entry.id)}
                    className="w-full p-4 hover:bg-white/5 transition-all"
                  >
                    <div className="flex items-start">
                      <div className={`bg-gradient-to-br ${getStatusColor(entry)} p-3 rounded-2xl mr-3`}>
                        {getStatusIcon(entry)}
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="text-white font-semibold mb-1">{entry.fileName}</h4>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            entry.action === 'encrypted' ? 'bg-blue-500/30 text-blue-300' :
                            entry.action === 'decrypted' ? 'bg-green-500/30 text-green-300' :
                            'bg-red-500/30 text-red-300'
                          }`}>
                            {entry.action === 'encrypted' ? 'Encrypted' :
                             entry.action === 'decrypted' ? 'Decrypted' : 'Tamper Detected'}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            entry.integrityStatus === 'verified' ? 'bg-green-500/30 text-green-300' : 'bg-red-500/30 text-red-300'
                          }`}>
                            {entry.integrityStatus === 'verified' ? 'Verified' : 'Tampered'}
                          </span>
                        </div>
                        <p className="text-white/60 text-xs mb-1">{entry.encryptionMode} • {entry.keyProtection}</p>
                        <p className="text-teal-300 text-xs">{formatDate(entry.timestamp)}</p>
                      </div>
                      {expandedItems.includes(entry.id) ? (
                        <ChevronUp className="w-5 h-5 text-white/50" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-white/50" />
                      )}
                    </div>
                  </button>

                  {expandedItems.includes(entry.id) && (
                    <div className="px-4 pb-4 border-t border-white/10 pt-4">
                      <div className="bg-black/30 rounded-2xl p-4 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-white/60 text-xs">File Size:</span>
                          <span className="text-white text-xs font-medium">{entry.fileSize}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/60 text-xs">Encryption Model:</span>
                          <span className="text-white text-xs font-medium">{entry.encryptionMode}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/60 text-xs">Key Protection:</span>
                          <span className="text-white text-xs font-medium">{entry.keyProtection}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/60 text-xs">SHA-3 Hash:</span>
                          <span className="text-teal-300 text-xs font-mono">{entry.sha3Hash}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/60 text-xs">Key Package ID:</span>
                          <span className="text-purple-300 text-xs font-mono">{entry.keyPackageId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/60 text-xs">Status:</span>
                          <span className={`text-xs font-medium ${
                            entry.status === 'success' ? 'text-green-300' : 'text-red-300'
                          }`}>
                            {entry.status === 'success' ? 'Success' : 'Failed'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Bottom Actions */}
          {filteredHistory.length > 0 && (
            <div className="flex gap-3">
              <button
                onClick={handleClearHistory}
                className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center border border-red-500/30"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear History
              </button>
              <button
                onClick={handleExportLog}
                className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center border border-blue-500/30"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Log
              </button>
            </div>
          )}
        </div>
      </div>


    </div>
  );
}
