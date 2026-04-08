import { useNavigate, useLocation } from 'react-router';
import { Home, FolderOpen, History, Bell, User, Settings } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { unreadCount } = useNotifications();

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
    <div className="md:hidden">
      <div className="fixed bottom-0 left-0 right-0 bg-[#0A1F44]/95 backdrop-blur-lg border-t border-white/10 px-6 py-4 shadow-2xl z-50">
        <div className="max-w-md mx-auto flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center transition-all duration-300 ${
                  active ? 'text-teal-400' : 'text-white/50'
                }`}
              >
                <div className={`p-2 rounded-2xl mb-1 relative ${
                  active ? 'bg-teal-500/20' : ''
                }`}>
                  <Icon className="w-6 h-6" />
                  {item.badge && item.badge > 0 && (
                    <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {item.badge > 9 ? '9+' : item.badge}
                    </div>
                  )}
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
