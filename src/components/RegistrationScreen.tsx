import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, User, Mail, Calendar, Lock } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';

export function RegistrationScreen() {
  const navigate = useNavigate();
  const { showConfirm } = useNotifications();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dob: '', // Changed from age to dob
    mobile: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const calculateAge = (birthDateString: string) => {
    if (!birthDateString) return 0;
    const today = new Date();
    const birthDate = new Date(birthDateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContinue = async () => {
    const { name, email, dob, password, confirmPassword } = formData;
    
    if (!name || !email || !dob || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    const ageNum = calculateAge(dob);
    if (ageNum < 0) {
      setError('Please enter a valid date of birth');
      return;
    }

    if (ageNum < 13) {
      showConfirm(
        'Age Requirement',
        'Users under 13 years are not permitted to use our app. You must be 13 or above to have access.',
        () => navigate('/login'),
        'warning'
      );
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Password validation: Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError('Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character.');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const payload = {
        name,
        email,
        age: ageNum, // Backend still expects age
        password
      };

      const response = await fetch('http://127.0.0.1:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Registration failed');
      }

      // Store registration data temporarily for OTP screen
      localStorage.setItem('registration_data', JSON.stringify({
        name,
        email,
        dob,
        age: ageNum,
        mobile: formData.mobile,
        registrationDate: new Date().toISOString()
      }));
      
      navigate('/VerifyOtpScreen');
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = formData.name && formData.email && formData.dob && formData.password && formData.confirmPassword;

  // Get today's date in YYYY-MM-DD format for the max attribute
  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] px-6 py-8">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => navigate('/login')}
          className="text-teal-400 hover:text-teal-300 mb-6 flex items-center"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
        
        <div className="flex items-center justify-center mb-8">
          <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-6 rounded-full shadow-xl">
            <User className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-white text-3xl font-bold text-center mb-2">
          Create Account
        </h1>
        <p className="text-teal-200 text-center mb-8">
          Join us to secure your files
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}
        
        <div className="space-y-4 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <User className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e: any) => handleChange('name', e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e: any) => handleChange('email', e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-teal-400 mr-3" />
              <div className="flex-1 flex flex-col">
                <span className="text-white/40 text-[10px] uppercase tracking-wider mb-1 px-1">Date of Birth</span>
                <input
                  type="date"
                  max={todayStr}
                  value={formData.dob}
                  onChange={(e: any) => handleChange('dob', e.target.value)}
                  className="bg-transparent text-white outline-none flex-1 [color-scheme:dark] cursor-pointer"
                />
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Lock className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type="password"
                placeholder="Password (Min 8 chars, 1 upper, 1 special)"
                value={formData.password}
                onChange={(e: any) => handleChange('password', e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Lock className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type="password"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e: any) => handleChange('confirmPassword', e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
            </div>
          </div>
        </div>
        
        <button
          onClick={handleContinue}
          disabled={!isFormValid || isLoading}
          className={`w-full py-4 rounded-full font-semibold shadow-lg transition-all duration-300 flex justify-center items-center ${
            isFormValid && !isLoading
              ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white transform hover:scale-105'
              : 'bg-gray-500/30 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            'Continue'
          )}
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