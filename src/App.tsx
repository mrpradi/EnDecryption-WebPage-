import { RouterProvider } from 'react-router';
import { router } from './routes';
import { FilesProvider } from './context/FilesContext';
import { UserProvider, useUser } from './contexts/UserContext';
import { HistoryProvider } from './contexts/HistoryContext';
import { NotificationsProvider, useNotifications } from './contexts/NotificationsContext';
import { EncryptionSettingsProvider } from './contexts/EncryptionSettingsContext';
import { useEffect } from 'react';
import { ConfirmDialog } from './components/ConfirmDialog';

// Component to apply accessibility settings
function AccessibilityApplier() {
  const { accessibilitySettings } = useUser();

  useEffect(() => {
    // Apply text size
    const textSizeMap = {
      'small': '14px',
      'medium': '16px',
      'large': '18px',
      'x-large': '20px'
    };
    document.documentElement.style.setProperty('--font-size', textSizeMap[accessibilitySettings.textSize as keyof typeof textSizeMap] || '16px');

    // Apply high contrast mode
    if (accessibilitySettings.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    // Apply reduce motion
    if (accessibilitySettings.reduceMotion) {
      document.body.classList.add('reduce-motion');
    } else {
      document.body.classList.remove('reduce-motion');
    }
  }, [accessibilitySettings]);

  return null;
}

// Component to render global confirm dialog
function GlobalConfirmDialog() {
  const { confirmState, closeConfirm } = useNotifications();

  if (!confirmState) return null;

  return (
    <ConfirmDialog
      isOpen={confirmState.isOpen}
      onClose={closeConfirm}
      onConfirm={confirmState.onConfirm}
      title={confirmState.title}
      message={confirmState.message}
      type={confirmState.type}
    />
  );
}

function AppContent() {
  return (
    <>
      <AccessibilityApplier />
      <GlobalConfirmDialog />
      <RouterProvider router={router} />
    </>
  );
}

function App() {
  return (
    <UserProvider>
      <EncryptionSettingsProvider>
        <NotificationsProvider>
          <HistoryProvider>
            <FilesProvider>
              <AppContent />
            </FilesProvider>
          </HistoryProvider>
        </NotificationsProvider>
      </EncryptionSettingsProvider>
    </UserProvider>
  );
}

export default App;
