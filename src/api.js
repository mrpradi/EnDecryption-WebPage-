const API_BASE_URL = 'http://180.235.121.245:8016';

export const api = {
  // Authentication
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response;
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response;
  },

  verifyOtp: async (otpData) => {
    const response = await fetch(`${API_BASE_URL}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(otpData)
    });
    return response;
  },

  // Files
  encryptFile: async (formData) => {
    const response = await fetch(`${API_BASE_URL}/encrypt-file`, {
      method: 'POST',
      body: formData
    });
    return response;
  },

  decryptFile: async (formData) => {
    const response = await fetch(`${API_BASE_URL}/decrypt-file`, {
      method: 'POST',
      body: formData
    });
    return response;
  },

  downloadEncrypted: async (fileId) => {
    const response = await fetch(`${API_BASE_URL}/download-encrypted/${fileId}`);
    return response;
  },

  getEncryptedFiles: async (email) => {
    const response = await fetch(`${API_BASE_URL}/encrypted-files/${email}`);
    return response;
  },

  // Profile & Settings
  getProfile: async (email) => {
    const response = await fetch(`${API_BASE_URL}/profile/${email}`);
    return response;
  },

  updateProfile: async (profileData) => {
    const response = await fetch(`${API_BASE_URL}/update-profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileData)
    });
    return response;
  },

  changePassword: async (passwordData) => {
    const response = await fetch(`${API_BASE_URL}/change-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(passwordData)
    });
    return response;
  },

  // History & Notifications
  getHistory: async (email) => {
    const response = await fetch(`${API_BASE_URL}/history/${email}`);
    return response;
  },

  getNotifications: async (email) => {
    const response = await fetch(`${API_BASE_URL}/notifications/${email}`);
    return response;
  },

  // Password Reset
  forgotPassword: async (emailData) => {
    const response = await fetch(`${API_BASE_URL}/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailData)
    });
    return response;
  },

  resetPassword: async (resetData) => {
    const response = await fetch(`${API_BASE_URL}/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resetData)
    });
    return response;
  },

  wipeData: async (email) => {
    const response = await fetch(`${API_BASE_URL}/wipe-data/${email}`, {
      method: 'DELETE'
    });
    return response;
  }
};
