import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, Bell, Lock, Unlock, ShieldAlert, AlertTriangle, User, Trash2 } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';
import { useUser } from '../contexts/UserContext';

export function NotificationsScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const showBackButton = location.state?.from === '/settings';
  const [activeTab, setActiveTab] = useState('notifications');
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll, isLoading, refreshNotifications } = useNotifications();
  const { profile } = useUser();

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') navigate('/home');
    else if (tab === 'files') navigate('/saved-files');
    else if (tab === 'history') navigate('/history');
    else if (tab === 'profile') navigate('/profile');
    else if (tab === 'settings') navigate('/settings');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'encryption':
        return <Lock className="w-6 h-6 text-blue-400" />;
      case 'decryption':
        return <Unlock className="w-6 h-6 text-green-400" />;
      case 'tamper':
        return <ShieldAlert className="w-6 h-6 text-red-400" />;
      case 'password':
        return <AlertTriangle className="w-6 h-6 text-orange-400" />;
      case 'welcome':
        return <User className="w-6 h-6 text-teal-400" />;
      case 'erased':
        return <Trash2 className="w-6 h-6 text-gray-400" />;
      default:
        return <Bell className="w-6 h-6 text-white" />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'encryption':
        return 'bg-blue-500/30';
      case 'decryption':
        return 'bg-green-500/30';
      case 'tamper':
        return 'bg-red-500/30';
      case 'password':
        return 'bg-orange-500/30';
      case 'welcome':
        return 'bg-teal-500/30';
      case 'erased':
        return 'bg-gray-500/30';
      default:
        return 'bg-white/10';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-24 md:pb-0">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between">
            {/* Left Side - Back Button and Title */}
            <div className="flex-1">
              {showBackButton && (
                <button
                  onClick={() => navigate('/settings')}
                  className="text-teal-400 hover:text-teal-300 mb-4 md:mb-6 flex items-center transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  <span className="font-medium">Back</span>
                </button>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">Security Alerts</h1>
                  <div className="flex items-center">
                    <p className="text-teal-300 text-sm md:text-base mr-3">{unreadCount} new notification{unreadCount !== 1 ? 's' : ''}</p>
                    {isLoading && (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-teal-400"></div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={refreshNotifications}
                    disabled={isLoading}
                    className="md:hidden bg-white/5 p-2 rounded-xl text-teal-300"
                  >
                    <Bell className={`w-5 h-5 ${isLoading ? 'animate-pulse' : ''}`} />
                  </button>
                  {notifications.length > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-teal-400 hover:text-teal-300 text-xs font-semibold md:hidden"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            {/* Right Side - Actions & User Profile (Desktop Only) */}
            <div className="flex items-center gap-4 ml-6">
              <button 
                onClick={refreshNotifications}
                disabled={isLoading}
                className="hidden md:flex bg-white/5 hover:bg-white/10 p-3 rounded-2xl text-teal-300 transition-all active:scale-95"
                title="Refresh Notifications"
              >
                <Bell className={`w-5 h-5 ${isLoading ? 'animate-pulse' : ''}`} />
              </button>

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
          
          {/* Desktop Mark All Read Button */}
          {notifications.length > 0 && (
            <button
              onClick={markAllAsRead}
              className="hidden md:block text-teal-400 hover:text-teal-300 text-sm font-semibold transition-colors mt-4"
            >
              Mark all as read
            </button>
          )}
        </div>
      </div>

      <div className="px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-7xl mx-auto space-y-3">
          {isLoading && notifications.length === 0 ? (
            // Loading State
            <div className="flex flex-col items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400 mb-4"></div>
              <p className="text-white/60">Fetching security alerts...</p>
            </div>
          ) : notifications.length === 0 ? (
            // Empty State
            <div className="flex flex-col items-center justify-center py-16">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-full mb-4">
                <Bell className="w-16 h-16 text-white/40" />
              </div>
              <h3 className="text-white text-xl font-bold mb-2">No Notifications Yet</h3>
              <p className="text-white/60 text-center">
                Your encryption and security alerts will appear here.
              </p>
            </div>
          ) : (
            // Notification List
            notifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => markAsRead(notification.id)}
                className={`bg-white/10 backdrop-blur-sm rounded-3xl p-4 shadow-lg cursor-pointer hover:bg-white/15 transition-all ${
                  !notification.isRead ? 'border-2 border-teal-400/50' : ''
                }`}
              >
                <div className="flex items-start">
                  <div className={`${getIconBg(notification.type)} p-3 rounded-2xl mr-4`}>
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-white font-bold text-base">{notification.title}</h3>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-blue-400 rounded-full ml-2 mt-2"></div>
                      )}
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed mb-2">
                      {notification.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50 text-xs">{formatTime(notification.timestamp)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>


    </div>
  );
}
