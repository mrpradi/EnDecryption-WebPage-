import { createBrowserRouter } from "react-router";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { TermsScreen } from "./components/TermsScreen";
import { LoginScreen } from "./components/LoginScreen";
import { ForgotPasswordScreen } from "./components/ForgotPasswordScreen";
import { ForgotPasswordHelpScreen } from "./components/ForgotPasswordHelpScreen";
import { OTPVerificationScreen } from "./components/OTPVerificationScreen";
import { NewPasswordScreen } from "./components/NewPasswordScreen";
import { RegistrationScreen } from "./components/RegistrationScreen";
import { CreateCredentialsScreen } from "./components/CreateCredentialsScreen";
import { HomeScreen } from "./components/HomeScreen";
import { EncryptFileScreen } from "./components/EncryptFileScreen";
import { DecryptFileScreen } from "./components/DecryptFileScreen";
import { SavedFilesScreen } from "./components/SavedFilesScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { EditProfileScreen } from "./components/EditProfileScreen";
import { ChangePasswordScreen } from "./components/ChangePasswordScreen";
import { PrivacySettingsScreen } from "./components/PrivacySettingsScreen";
import { NotificationSettingsScreen } from "./components/NotificationSettingsScreen";
import { AccessibilitySettingsScreen } from "./components/AccessibilitySettingsScreen";
import { TextSizeSettingScreen } from "./components/TextSizeSettingScreen";
import { HighContrastSettingScreen } from "./components/HighContrastSettingScreen";
import { ReduceMotionSettingScreen } from "./components/ReduceMotionSettingScreen";
import { HelpFAQScreen } from "./components/HelpFAQScreen";
import { AboutScreen } from "./components/AboutScreen";
import { DataUsageConsentScreen } from "./components/DataUsageConsentScreen";
import { MetadataStorageScreen } from "./components/MetadataStorageScreen";
import { DecryptionHistorySettingScreen } from "./components/DecryptionHistorySettingScreen";
import { AnalyticsTrackingScreen } from "./components/AnalyticsTrackingScreen";
import { HistoryScreen } from "./components/HistoryScreen";
import { SecurityGuideScreen } from "./components/SecurityGuideScreen";
import { PrivacyPolicyScreen } from "./components/PrivacyPolicyScreen";
import { LicensesScreen } from "./components/LicensesScreen";
import { TermsConditionsScreen } from "./components/TermsConditionsScreen";
import { NotificationsScreen } from "./components/NotificationsScreen";
import { EncryptionAlertsSettingScreen } from "./components/EncryptionAlertsSettingScreen";
import { DecryptionAlertsSettingScreen } from "./components/DecryptionAlertsSettingScreen";
import { SecurityAlertsSettingScreen } from "./components/SecurityAlertsSettingScreen";
import { LoginAlertsSettingScreen } from "./components/LoginAlertsSettingScreen";
import { SystemUpdatesSettingScreen } from "./components/SystemUpdatesSettingScreen";
import { LayoutWrapper } from "./components/LayoutWrapper";

export const router = createBrowserRouter([
  // Auth routes (no layout)
  {
    path: "/",
    Component: WelcomeScreen,
  },
  {
    path: "/terms",
    Component: TermsScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/forgot-password",
    Component: ForgotPasswordScreen,
  },
  {
    path: "/forgot-password-help",
    Component: ForgotPasswordHelpScreen,
  },
  {
    path: "/otp-verification-forgot",
    Component: OTPVerificationScreen,
  },
  {
    path: "/new-password",
    Component: NewPasswordScreen,
  },
  {
    path: "/registration",
    Component: RegistrationScreen,
  },
  {
    path: "/otp-verification-registration",
    Component: OTPVerificationScreen,
  },
  {
    path: "/create-credentials",
    Component: CreateCredentialsScreen,
  },
  // Main app routes (with layout - sidebar on desktop, bottom nav on mobile)
  {
    Component: LayoutWrapper,
    children: [
      {
        path: "/home",
        Component: HomeScreen,
      },
      {
        path: "/encrypt-file",
        Component: EncryptFileScreen,
      },
      {
        path: "/decrypt-file",
        Component: DecryptFileScreen,
      },
      {
        path: "/saved-files",
        Component: SavedFilesScreen,
      },
      {
        path: "/history",
        Component: HistoryScreen,
      },
      {
        path: "/notifications",
        Component: NotificationsScreen,
      },
      {
        path: "/profile",
        Component: ProfileScreen,
      },
      {
        path: "/settings",
        Component: SettingsScreen,
      },
      {
        path: "/edit-profile",
        Component: EditProfileScreen,
      },
      {
        path: "/change-password",
        Component: ChangePasswordScreen,
      },
      {
        path: "/privacy-settings",
        Component: PrivacySettingsScreen,
      },
      {
        path: "/notification-settings",
        Component: NotificationSettingsScreen,
      },
      {
        path: "/accessibility-settings",
        Component: AccessibilitySettingsScreen,
      },
      {
        path: "/text-size-setting",
        Component: TextSizeSettingScreen,
      },
      {
        path: "/high-contrast-setting",
        Component: HighContrastSettingScreen,
      },
      {
        path: "/reduce-motion-setting",
        Component: ReduceMotionSettingScreen,
      },
      {
        path: "/help-faq",
        Component: HelpFAQScreen,
      },
      {
        path: "/about",
        Component: AboutScreen,
      },
      {
        path: "/data-usage-consent",
        Component: DataUsageConsentScreen,
      },
      {
        path: "/metadata-storage",
        Component: MetadataStorageScreen,
      },
      {
        path: "/decryption-history-setting",
        Component: DecryptionHistorySettingScreen,
      },
      {
        path: "/analytics-tracking",
        Component: AnalyticsTrackingScreen,
      },
      {
        path: "/security-guide",
        Component: SecurityGuideScreen,
      },
      {
        path: "/privacy-policy",
        Component: PrivacyPolicyScreen,
      },
      {
        path: "/licenses",
        Component: LicensesScreen,
      },
      {
        path: "/terms-conditions",
        Component: TermsConditionsScreen,
      },
      {
        path: "/notification-settings/encryption-alerts",
        Component: EncryptionAlertsSettingScreen,
      },
      {
        path: "/notification-settings/decryption-alerts",
        Component: DecryptionAlertsSettingScreen,
      },
      {
        path: "/notification-settings/security-alerts",
        Component: SecurityAlertsSettingScreen,
      },
      {
        path: "/notification-settings/login-alerts",
        Component: LoginAlertsSettingScreen,
      },
      {
        path: "/notification-settings/system-updates",
        Component: SystemUpdatesSettingScreen,
      },
    ],
  },
]);