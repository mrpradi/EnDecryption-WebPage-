import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Lock, Eye, EyeOff, Check } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';

export function NewPasswordScreen() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const canSubmit = password.length >= 6 && password === confirmPassword;

  const handleContinue = () => {
    if (canSubmit) {
      // Simulate password reset success
      addNotification({
        type: 'encryption',
        title: 'Password Reset Successful',
        description: 'Your password has been reset successfully. You can now log in with your new password.'
      });
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] px-6 py-12 flex items-center">
      <div className="max-w-md mx-auto w-full">
        <div className="flex items-center justify-center mb-8">
          <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-6 rounded-full shadow-xl">
            <Lock className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-white text-3xl font-bold text-center mb-2">
          Create New Password
        </h1>
        <p className="text-teal-200 text-center mb-8">
          Set a strong password for your account
        </p>
        
        <div className="space-y-4 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Lock className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="ml-2 text-teal-400 hover:text-teal-300"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Lock className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type={showConfirm ? 'text' : 'password'}
                placeholder="Re-enter Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
              <button
                onClick={() => setShowConfirm(!showConfirm)}
                className="ml-2 text-teal-400 hover:text-teal-300"
              >
                {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
        
        {confirmPassword && (
          <div className={`mb-6 p-4 rounded-2xl flex items-center ${
            password === confirmPassword ? 'bg-green-500/20 border border-green-400/30' : 'bg-red-500/20 border border-red-400/30'
          }`}>
            {password === confirmPassword ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                <span className="text-green-300 text-sm">Passwords match!</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-red-400 mr-2" />
                <span className="text-red-300 text-sm">Passwords do not match</span>
              </>
            )}
          </div>
        )}
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-6">
          <p className="text-white/80 text-sm mb-2 font-semibold">Password Requirements:</p>
          <ul className="text-white/60 text-xs space-y-1">
            <li className="flex items-center">
              <span className={password.length >= 6 ? 'text-green-400' : ''}>
                • At least 6 characters
              </span>
            </li>
            <li>• Mix of uppercase and lowercase letters</li>
            <li>• Include numbers and special characters</li>
          </ul>
        </div>
        
        <button
          onClick={handleContinue}
          disabled={!canSubmit}
          className={`w-full py-4 rounded-full font-semibold shadow-lg transition-all duration-300 ${
            canSubmit
              ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white transform hover:scale-105'
              : 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}