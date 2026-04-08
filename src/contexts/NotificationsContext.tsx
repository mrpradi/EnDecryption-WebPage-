import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Notification {
  id: string;
  type: 'encryption' | 'decryption' | 'tamper' | 'password' | 'welcome' | 'erased';
  title: string;
  description: string;
  timestamp: Date;
  isRead: boolean;
}

interface NotificationsContextType {
  notifications: Notification[];
  unreadCount: number;
  pushNotificationsEnabled: boolean;
  setPushNotificationsEnabled: (enabled: boolean) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  wipeNotifications: () => void;
  refreshNotifications: () => void;
  isLoading: boolean;
  showConfirm: (title: string, message: string, onConfirm: () => void, type?: 'danger' | 'warning' | 'info') => void;
  confirmState: {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type: 'danger' | 'warning' | 'info';
  } | null;
  closeConfirm: () => void;
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);

import { useUser } from './UserContext';
import { api } from '../api';

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { profile } = useUser();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [pushNotificationsEnabled, setPushNotificationsEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('push_notifications_enabled');
    return saved ? JSON.parse(saved) : true;
  });

  const [confirmState, setConfirmState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type: 'danger' | 'warning' | 'info';
  } | null>(null);

  const fetchNotifications = async () => {
    if (!profile.email) return;
    setIsLoading(true);
    try {
      const response = await api.getNotifications(profile.email);
      if (!response.ok) throw new Error('Failed to fetch notifications');
      const data = await response.json();

      const mapped: Notification[] = data.notifications.map((n: any, idx: number) => {
        const msg = n.message.toLowerCase();
        let type: Notification['type'] = 'welcome';
        let title = 'Security Alert';

        if (msg.includes('encrypt')) {
          type = 'encryption';
          title = 'File Encrypted';
        } else if (msg.includes('decrypt')) {
          type = 'decryption';
          title = 'File Decrypted';
        } else if (msg.includes('tamper') || msg.includes('integrity')) {
          type = 'tamper';
          title = 'Security Integrity Alert';
        } else if (msg.includes('password') || msg.includes('login')) {
          type = 'password';
          title = 'Account Security';
        } else if (msg.includes('welcome')) {
          type = 'welcome';
          title = 'Welcome to EnDecryption';
        } else if (msg.includes('erased') || msg.includes('deleted')) {
          type = 'erased';
          title = 'Data Purged';
        }

        return {
          id: `db-notif-${idx}-${n.created_at}`,
          type,
          title,
          description: n.message,
          timestamp: new Date(n.created_at),
          isRead: true, // Assuming stored notifications are history
        };
      });

      setNotifications(mapped);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [profile.email]);

  useEffect(() => {
    if (notifications.length > 0) {
      localStorage.setItem('app_notifications', JSON.stringify(notifications));
    }
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('push_notifications_enabled', JSON.stringify(pushNotificationsEnabled));
  }, [pushNotificationsEnabled]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => {
    // Only add notification if push notifications are enabled
    if (!pushNotificationsEnabled) {
      console.log('Push notifications are disabled. Notification not added:', notification.title);
      return;
    }

    const newNotification: Notification = {
      ...notification,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      isRead: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const showConfirm = (
    title: string, 
    message: string, 
    onConfirm: () => void, 
    type: 'danger' | 'warning' | 'info' = 'warning'
  ) => {
    setConfirmState({ isOpen: true, title, message, onConfirm, type });
  };

  const closeConfirm = () => {
    setConfirmState(null);
  };

  const clearAll = () => {
    showConfirm(
      'Clear All Notifications',
      'Are you sure you want to clear all notifications? This action cannot be undone.',
      () => setNotifications([]),
      'warning'
    );
  };

  const wipeNotifications = () => {
    setNotifications([]);
    localStorage.removeItem('app_notifications');
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <NotificationsContext.Provider
      value={{ 
        notifications, 
        unreadCount, 
        pushNotificationsEnabled,
        setPushNotificationsEnabled,
        addNotification, 
        markAsRead, 
        markAllAsRead, 
        clearAll,
        wipeNotifications,
        refreshNotifications: fetchNotifications,
        isLoading,
        showConfirm,
        confirmState,
        closeConfirm
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationsProvider');
  }
  return context;
}
