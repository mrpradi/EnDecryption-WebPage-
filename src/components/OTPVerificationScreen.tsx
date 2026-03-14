import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Shield } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';

export function OTPVerificationScreen() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const fullOtp = otp.join('');
    if (fullOtp.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    const savedData = localStorage.getItem('registration_data');
    if (!savedData) {
      setError('Registration data not found. Please start over.');
      return;
    }

    const { email } = JSON.parse(savedData);
    
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp: fullOtp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'OTP Verification failed');
      }

      // Success
      addNotification({
        type: 'welcome',
        title: 'Account Created',
        description: 'Your account has been successfully verified! You can now log in.'
      });
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'An error occurred during verification');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = () => {
    // Simulate resending OTP
    addNotification({
      type: 'encryption',
      title: 'OTP Resent',
      description: 'A new verification code has been sent to your phone number.'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] px-6 py-8">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => navigate('/registration')}
          className="text-teal-400 hover:text-teal-300 mb-6 flex items-center"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
        
        <div className="flex items-center justify-center mb-8">
          <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-6 rounded-full shadow-xl">
            <Shield className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-white text-3xl font-bold text-center mb-2">
          Verify OTP
        </h1>
        <p className="text-teal-200 text-center mb-8">
          Enter the 6-digit code sent to your email
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg mb-6">
          <div className="flex items-center">
            <Shield className="w-5 h-5 text-teal-400 mr-3" />
            <div className="flex">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  placeholder="0"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  maxLength={1}
                  className="bg-transparent text-white placeholder-white/50 outline-none flex-1 text-2xl tracking-widest"
                  ref={(el) => (inputRefs.current[index] = el)}
                />
              ))}
            </div>
          </div>
        </div>
        
        <button
          onClick={handleVerify}
          disabled={isLoading || otp.join('').length !== 6}
          className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 mb-4 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            'Verify & Create Account'
          )}
        </button>
        
        <div className="text-center">
          <p className="text-white/60 text-sm mb-2">
            Didn't receive the code?
          </p>
          <button
            onClick={handleResend}
            className="text-teal-400 hover:text-teal-300 font-semibold"
          >
            Resend OTP
          </button>
        </div>
        
        <div className="mt-8 bg-teal-500/20 border border-teal-400/30 rounded-2xl p-4">
          <p className="text-white/80 text-sm text-center">
            OTP is valid for 10 minutes
          </p>
        </div>
      </div>
    </div>
  );
}