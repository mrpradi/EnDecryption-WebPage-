import { useNavigate, useLocation } from 'react-router';
import { Home, FolderOpen, History, Bell, User, Settings, Shield, LogOut } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';
import { useUser } from '../contexts/UserContext';

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { unreadCount, showConfirm } = useNotifications();
  const { profile } = useUser();

  const handleLogout = () => {
    showConfirm(
      'Logout',
      'Are you sure you want to log out of your account?',
      () => navigate('/login'),
      'warning'
    );
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home, path: '/home' },
    { id: 'files', label: 'Files', icon: FolderOpen, path: '/saved-files' },
    { id: 'history', label: 'History', icon: History, path: '/history' },
    { id: 'notifications', label: 'Alerts', icon: Bell, path: '/notifications', badge: unreadCount },
    { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="hidden md:flex md:flex-col fixed left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] border-r border-white/10 shadow-2xl z-50">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center mb-2">
          <div className="bg-gradient-to-br from-teal-400 to-blue-500 p-3 rounded-2xl mr-3">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg">SecureFile</h1>
            <p className="text-teal-300 text-xs">Encryption System</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center px-4 py-3 rounded-2xl transition-all duration-300 group relative ${
                  active
                    ? 'bg-gradient-to-r from-teal-500/30 to-blue-500/30 text-teal-300 shadow-lg'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className={`p-2 rounded-xl mr-3 ${
                  active ? 'bg-teal-500/20' : 'bg-white/5 group-hover:bg-white/10'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-medium">{item.label}</span>
                
                {/* Badge for notifications */}
                {item.badge && item.badge > 0 && (
                  <div className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {item.badge > 99 ? '99+' : item.badge}
                  </div>
                )}

                {/* Active indicator */}
                {active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-teal-400 to-blue-500 rounded-r-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-3 rounded-2xl text-red-300 hover:bg-red-500/20 transition-all duration-300 group"
        >
          <div className="p-2 rounded-xl mr-3 bg-red-500/20 group-hover:bg-red-500/30">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="font-medium">Logout</span>
        </button>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <p className="text-white/40 text-xs text-center">
          © 2026 SecureFile System
        </p>
        <p className="text-white/40 text-xs text-center mt-1">
          AES-256-GCM • RSA-4096
        </p>
      </div>
    </div>
  );
}
