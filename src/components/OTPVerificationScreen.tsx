import * as React from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Shield } from 'lucide-react';
import { useNotifications } from '../contexts/NotificationsContext';

export function VerifyOtpScreen() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [otp, setOtp] = React.useState(['', '', '', '', '', '']);
  const [error, setError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  React.useEffect(() => {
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

  const handleKeyDown = (index: number, e: any) => {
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

    const regData = localStorage.getItem('registration_data');
    const forgotEmail = localStorage.getItem('forgot_password_email');
    
    let email = '';
    let isForgotPassword = false;

    if (forgotEmail) {
      email = forgotEmail;
      isForgotPassword = true;
    } else if (regData) {
      email = JSON.parse(regData).email;
    } else {
      setError('Session expired. Please start over.');
      return;
    }
    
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
        throw new Error(data.detail || 'Invalid OTP');
      }

      // Success
      if (isForgotPassword) {
        addNotification({
          type: 'encryption',
          title: 'OTP Verified',
          description: 'OTP verified successfully! Please set your new password.'
        });
        navigate('/new-password');
      } else {
        addNotification({
          type: 'welcome',
          title: 'Account Created',
          description: 'Your account has been successfully verified! You can now log in.'
        });
        localStorage.removeItem('registration_data');
        navigate('/login');
      }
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
        
        <div className="mb-8">
          <div className="flex gap-2 sm:gap-4 justify-center">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                placeholder="0"
                value={digit}
                onChange={(e: any) => handleChange(index, e.target.value)}
                onKeyDown={(e: any) => handleKeyDown(index, e)}
                maxLength={1}
                className="w-12 h-14 sm:w-14 sm:h-16 bg-white/10 border-2 border-white/20 rounded-2xl text-center text-white text-2xl font-bold outline-none focus:border-teal-400 focus:bg-white/20 transition-all shadow-lg"
                ref={(el: any) => (inputRefs.current[index] = el)}
              />
            ))}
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
            'Verify'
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