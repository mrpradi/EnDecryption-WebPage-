import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface UserProfile {
  fullName: string;
  email: string;
  mobile: string;
  age: string;
  encryptionMode: string;
  keyProtection: string;
  integrityVerification: string;
  notifications: boolean;
  password: string;
}

interface PrivacySettings {
  dataUsageConsent: boolean;
  metadataStorage: boolean;
  decryptionHistory: boolean;
  analyticsTracking: boolean;
}

interface NotificationSettings {
  masterToggle: boolean;
  encryptionAlerts: boolean;
  decryptionAlerts: boolean;
  tamperDetection: boolean;
  keyAlerts: boolean;
  fileActivity: boolean;
}

interface AccessibilitySettings {
  textSize: string;
  voiceAssist: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
}

interface UserContextType {
  profile: UserProfile;
  updateProfile: (data: Partial<UserProfile>) => void;
  updatePassword: (newPassword: string) => void;
  verifyPassword: (password: string) => boolean;
  logout: () => void;
  privacySettings: PrivacySettings;
  updatePrivacySettings: (data: Partial<PrivacySettings>) => void;
  notificationSettings: NotificationSettings;
  updateNotificationSettings: (data: Partial<NotificationSettings>) => void;
  accessibilitySettings: AccessibilitySettings;
  updateAccessibilitySettings: (data: Partial<AccessibilitySettings>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const defaultProfile: UserProfile = {
  fullName: 'Secure User',
  email: 'user@securemail.com',
  mobile: '+1 234 567 8900',
  age: '25',
  encryptionMode: 'AES-256-GCM',
  keyProtection: 'RSA-4096 Enabled',
  integrityVerification: 'SHA-3 Active',
  notifications: true,
  password: 'Password@123'
};

const defaultPrivacySettings: PrivacySettings = {
  dataUsageConsent: true,
  metadataStorage: true,
  decryptionHistory: true,
  analyticsTracking: false
};

const defaultNotificationSettings: NotificationSettings = {
  masterToggle: true,
  encryptionAlerts: true,
  decryptionAlerts: true,
  tamperDetection: true,
  keyAlerts: true,
  fileActivity: false
};

const defaultAccessibilitySettings: AccessibilitySettings = {
  textSize: 'medium',
  voiceAssist: false,
  highContrast: false,
  reduceMotion: false
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [privacySettings, setPrivacySettings] = useState<PrivacySettings>(() => {
    const saved = localStorage.getItem('privacySettings');
    return saved ? JSON.parse(saved) : defaultPrivacySettings;
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(() => {
    const saved = localStorage.getItem('notificationSettings');
    return saved ? JSON.parse(saved) : defaultNotificationSettings;
  });

  const [accessibilitySettings, setAccessibilitySettings] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('accessibilitySettings');
    return saved ? JSON.parse(saved) : defaultAccessibilitySettings;
  });

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('privacySettings', JSON.stringify(privacySettings));
  }, [privacySettings]);

  useEffect(() => {
    localStorage.setItem('notificationSettings', JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  useEffect(() => {
    localStorage.setItem('accessibilitySettings', JSON.stringify(accessibilitySettings));
  }, [accessibilitySettings]);

  const updateProfile = (data: Partial<UserProfile>) => {
    setProfile((prev: UserProfile) => ({ ...prev, ...data }));
  };

  const updatePassword = (newPassword: string) => {
    setProfile((prev: UserProfile) => ({ ...prev, password: newPassword }));
  };

  const verifyPassword = (password: string) => {
    return profile.password === password;
  };

  const updatePrivacySettings = (data: Partial<PrivacySettings>) => {
    setPrivacySettings((prev: PrivacySettings) => ({ ...prev, ...data }));
  };

  const logout = () => {
    localStorage.removeItem('userProfile');
    localStorage.removeItem('privacySettings');
    localStorage.removeItem('notificationSettings');
    localStorage.removeItem('accessibilitySettings');
    window.location.href = '/';
  };

  const updateNotificationSettings = (data: Partial<NotificationSettings>) => {
    setNotificationSettings((prev: NotificationSettings) => ({ ...prev, ...data }));
  };

  const updateAccessibilitySettings = (data: Partial<AccessibilitySettings>) => {
    setAccessibilitySettings((prev: AccessibilitySettings) => ({ ...prev, ...data }));
  };

  return (
    <UserContext.Provider value={{
      profile,
      updateProfile,
      updatePassword,
      verifyPassword,
      logout,
      privacySettings,
      updatePrivacySettings,
      notificationSettings,
      updateNotificationSettings,
      accessibilitySettings,
      updateAccessibilitySettings
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
