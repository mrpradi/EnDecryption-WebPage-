import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Lock, Eye, EyeOff } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';

export function ChangePasswordScreen() {
  const navigate = useNavigate();
  const { verifyPassword } = useUser();
  const { addNotification } = useNotifications();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      addNotification({
        type: 'password',
        title: 'Missing Fields',
        description: 'Please fill in all password fields to continue.'
      });
      return;
    }

    if (!verifyPassword(currentPassword)) {
      addNotification({
        type: 'password',
        title: 'Incorrect Password',
        description: 'Your current password is incorrect. Please try again.'
      });
      return;
    }

    if (newPassword.length < 6) {
      addNotification({
        type: 'password',
        title: 'Password Too Short',
        description: 'Your new password must be at least 6 characters long.'
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      addNotification({
        type: 'password',
        title: 'Passwords Don\'t Match',
        description: 'The new passwords you entered do not match. Please try again.'
      });
      return;
    }

    // In a real app, this would update the password
    addNotification({
      type: 'encryption',
      title: 'Password Changed Successfully',
      description: 'Your account password has been updated successfully.'
    });
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/profile')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-br from-red-500 to-orange-500 p-4 rounded-2xl">
              <Lock className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-white text-2xl font-bold text-center">Change Password</h1>
          <p className="text-teal-300 text-sm text-center">Update your account password</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Current Password */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5">
            <label className="flex items-center mb-3">
              <Lock className="w-5 h-5 text-red-400 mr-2" />
              <span className="text-white font-semibold">Current Password</span>
            </label>
            <div className="relative">
              <input
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-white/10 text-white rounded-2xl px-4 py-3 pr-12 border border-white/20 focus:border-teal-400 focus:outline-none"
                placeholder="Enter current password"
              />
              <button
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
              >
                {showCurrent ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5">
            <label className="flex items-center mb-3">
              <Lock className="w-5 h-5 text-teal-400 mr-2" />
              <span className="text-white font-semibold">New Password</span>
            </label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-white/10 text-white rounded-2xl px-4 py-3 pr-12 border border-white/20 focus:border-teal-400 focus:outline-none"
                placeholder="Enter new password"
              />
              <button
                onClick={() => setShowNew(!showNew)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
              >
                {showNew ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5">
            <label className="flex items-center mb-3">
              <Lock className="w-5 h-5 text-blue-400 mr-2" />
              <span className="text-white font-semibold">Confirm New Password</span>
            </label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-white/10 text-white rounded-2xl px-4 py-3 pr-12 border border-white/20 focus:border-teal-400 focus:outline-none"
                placeholder="Re-enter new password"
              />
              <button
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
              >
                {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Change Password Button */}
          <button
            onClick={handleChangePassword}
            className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white py-4 rounded-full font-semibold transition-all duration-300"
          >
            Change Password
          </button>

          {/* Security Tips */}
          <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-3xl p-5">
            <h4 className="text-white font-semibold mb-2">Password Security Tips:</h4>
            <div className="space-y-1 text-sm text-yellow-100">
              <p>• Use at least 8 characters</p>
              <p>• Include uppercase and lowercase letters</p>
              <p>• Add numbers and special characters</p>
              <p>• Avoid common words or patterns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}