import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Mail, HelpCircle } from 'lucide-react';

export function ForgotPasswordScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOTP = async () => {
    if (!email) {
      setError('Please enter your email');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to send OTP');
      }

      // Store email for verification
      localStorage.setItem('forgot_password_email', email);
      navigate('/otp-verification-forgot');
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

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
            <Mail className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-white text-3xl font-bold text-center mb-2">
          Forgot Password?
        </h1>
        <p className="text-teal-200 text-center mb-8">
          Enter your registered email to receive OTP
        </p>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg mb-6">
          <div className="flex items-center">
            <Mail className="w-5 h-5 text-teal-400 mr-3" />
            <input
              type="email"
              placeholder="Enter Registered Email"
              value={email}
              onChange={(e: any) => setEmail(e.target.value)}
              className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
            />
          </div>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <button
          onClick={() => navigate('/forgot-password-help')}
          className="w-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300 mb-4 flex items-center justify-center"
        >
          <HelpCircle className="w-5 h-5 mr-2" />
          Need Help?
        </button>
        
        <button
          onClick={handleSendOTP}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            'Send OTP'
          )}
        </button>
      </div>
    </div>
  );
}
