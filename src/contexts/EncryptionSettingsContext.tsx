import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface EncryptionSettings {
  encryptionMode: 'AES-256-GCM' | 'AES-192-GCM' | 'AES-128-GCM';
  keyProtection: 'RSA-4096' | 'RSA-2048' | 'RSA-1024';
  integrityVerification: 'SHA-3' | 'SHA-256' | 'SHA-512';
  autoIntegrityCheck: boolean;
  pushNotificationsEnabled: boolean;
}

interface NotificationSettings {
  encryptionAlerts: boolean;
  decryptionAlerts: boolean;
  securityAlerts: boolean;
  loginAlerts: boolean;
  systemUpdates: boolean;
}

interface EncryptionSettingsContextType {
  settings: EncryptionSettings;
  notificationSettings: NotificationSettings;
  updateEncryptionMode: (mode: EncryptionSettings['encryptionMode']) => void;
  updateKeyProtection: (mode: EncryptionSettings['keyProtection']) => void;
  updateIntegrityVerification: (mode: EncryptionSettings['integrityVerification']) => void;
  toggleAutoIntegrityCheck: () => void;
  togglePushNotifications: () => void;
  updateNotificationSetting: (key: keyof NotificationSettings, value: boolean) => void;
}

const EncryptionSettingsContext = createContext<EncryptionSettingsContextType | undefined>(undefined);

const defaultSettings: EncryptionSettings = {
  encryptionMode: 'AES-256-GCM',
  keyProtection: 'RSA-4096',
  integrityVerification: 'SHA-3',
  autoIntegrityCheck: true,
  pushNotificationsEnabled: true,
};

const defaultNotificationSettings: NotificationSettings = {
  encryptionAlerts: true,
  decryptionAlerts: true,
  securityAlerts: true,
  loginAlerts: true,
  systemUpdates: true,
};

export function EncryptionSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<EncryptionSettings>(() => {
    const saved = localStorage.getItem('encryption_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(() => {
    const saved = localStorage.getItem('notification_settings');
    return saved ? JSON.parse(saved) : defaultNotificationSettings;
  });

  useEffect(() => {
    localStorage.setItem('encryption_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('notification_settings', JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  const updateEncryptionMode = (mode: EncryptionSettings['encryptionMode']) => {
    setSettings((prev) => ({ ...prev, encryptionMode: mode }));
  };

  const updateKeyProtection = (mode: EncryptionSettings['keyProtection']) => {
    setSettings((prev) => ({ ...prev, keyProtection: mode }));
  };

  const updateIntegrityVerification = (mode: EncryptionSettings['integrityVerification']) => {
    setSettings((prev) => ({ ...prev, integrityVerification: mode }));
  };

  const toggleAutoIntegrityCheck = () => {
    setSettings((prev) => ({ ...prev, autoIntegrityCheck: !prev.autoIntegrityCheck }));
  };

  const togglePushNotifications = () => {
    setSettings((prev) => ({ ...prev, pushNotificationsEnabled: !prev.pushNotificationsEnabled }));
  };

  const updateNotificationSetting = (key: keyof NotificationSettings, value: boolean) => {
    setNotificationSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <EncryptionSettingsContext.Provider
      value={{
        settings,
        notificationSettings,
        updateEncryptionMode,
        updateKeyProtection,
        updateIntegrityVerification,
        toggleAutoIntegrityCheck,
        togglePushNotifications,
        updateNotificationSetting,
      }}
    >
      {children}
    </EncryptionSettingsContext.Provider>
  );
}

export function useEncryptionSettings() {
  const context = useContext(EncryptionSettingsContext);
  if (!context) {
    throw new Error('useEncryptionSettings must be used within EncryptionSettingsProvider');
  }
  return context;
}
