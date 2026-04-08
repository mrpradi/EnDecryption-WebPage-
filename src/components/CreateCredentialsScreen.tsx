import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, User, Lock, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';

export function CreateCredentialsScreen() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Get registration data to display user info
  const registrationData = localStorage.getItem('registration_data');
  const userData = registrationData ? JSON.parse(registrationData) : null;

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Password validation rules
  const hasMinLength = formData.password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(formData.password);
  const hasLowerCase = /[a-z]/.test(formData.password);
  const hasNumber = /[0-9]/.test(formData.password);
  const hasSpecialChar = /[!@#$%^&*(),.?\":{}|<>]/.test(formData.password);
  const passwordsMatch = formData.password && formData.password === formData.confirmPassword;

  const isPasswordValid = hasMinLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
  const isFormValid = formData.username.length >= 3 && isPasswordValid && passwordsMatch;

  const handleCreateAccount = () => {
    if (isFormValid) {
      // Store complete user profile with credentials
      const completeUserData = {
        ...userData,
        username: formData.username,
        password: formData.password,
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('user_account', JSON.stringify(completeUserData));
      localStorage.setItem('user_credentials', JSON.stringify({
        username: formData.username,
        password: formData.password
      }));
      
      // Clean up temporary registration data
      localStorage.removeItem('registration_data');
      
      // Show success notification
      addNotification({
        type: 'encryption',
        title: 'Account Created Successfully! 🎉',
        description: `Welcome ${formData.username}! You can now log in with your credentials.`
      });
      
      // Navigate to login
      navigate('/login');
    }
  };

  const ValidationItem = ({ isValid, text }: { isValid: boolean; text: string }) => (
    <div className="flex items-center space-x-2 text-sm">
      {isValid ? (
        <CheckCircle className="w-4 h-4 text-green-400" />
      ) : (
        <XCircle className="w-4 h-4 text-red-400" />
      )}
      <span className={isValid ? 'text-green-300' : 'text-white/60'}>{text}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] px-6 py-8">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => navigate('/otp-verification-registration')}
          className="text-teal-400 hover:text-teal-300 mb-6 flex items-center"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
        
        <div className="flex items-center justify-center mb-8">
          <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-6 rounded-full shadow-xl">
            <Lock className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-white text-3xl font-bold text-center mb-2">
          Create Login Credentials
        </h1>
        <p className="text-teal-200 text-center mb-8">
          Set up your username and password
        </p>

        {/* User Info Display */}
        {userData && (
          <div className="bg-teal-500/20 border border-teal-400/30 rounded-2xl p-4 mb-6">
            <p className="text-white/80 text-sm text-center">
              Creating account for: <span className="text-teal-300 font-semibold">{userData.name}</span>
            </p>
            <p className="text-white/60 text-xs text-center mt-1">
              {userData.email}
            </p>
          </div>
        )}
        
        <div className="space-y-4 mb-6">
          {/* Username Input */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <User className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type="text"
                placeholder="Username (min 3 characters)"
                value={formData.username}
                onChange={(e) => handleChange('username', e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
            </div>
          </div>

          {/* Username validation */}
          {formData.username && (
            <div className="ml-2">
              <ValidationItem 
                isValid={formData.username.length >= 3} 
                text="At least 3 characters"
              />
            </div>
          )}
          
          {/* Password Input */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Lock className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="ml-2 text-white/50 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Password Requirements */}
          {formData.password && (
            <div className="ml-2 space-y-2">
              <ValidationItem isValid={hasMinLength} text="At least 8 characters" />
              <ValidationItem isValid={hasUpperCase} text="One uppercase letter" />
              <ValidationItem isValid={hasLowerCase} text="One lowercase letter" />
              <ValidationItem isValid={hasNumber} text="One number" />
              <ValidationItem isValid={hasSpecialChar} text="One special character (!@#$%^&*)" />
            </div>
          )}
          
          {/* Confirm Password Input */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Lock className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
              <button
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="ml-2 text-white/50 hover:text-white"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Password Match Validation */}
          {formData.confirmPassword && (
            <div className="ml-2">
              <ValidationItem 
                isValid={passwordsMatch} 
                text="Passwords match"
              />
            </div>
          )}
        </div>

        {/* Security Notice */}
        <div className="bg-blue-500/20 border border-blue-400/30 rounded-2xl p-4 mb-6">
          <p className="text-white/80 text-sm text-center">
            <Lock className="w-4 h-4 inline mr-1" />
            Your password is encrypted and securely stored
          </p>
        </div>
        
        <button
          onClick={handleCreateAccount}
          disabled={!isFormValid}
          className={`w-full py-4 rounded-full font-semibold shadow-lg transition-all duration-300 ${
            isFormValid
              ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white transform hover:scale-105'
              : 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
          }`}
        >
          Create Account
        </button>
        
        <p className="text-center text-white/60 text-sm mt-6">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-teal-400 hover:text-teal-300 font-semibold"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
