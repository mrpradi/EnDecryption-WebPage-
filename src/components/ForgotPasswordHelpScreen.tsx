import { useNavigate } from 'react-router';
import { ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';

export function ForgotPasswordHelpScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] px-6 py-8">
      <div className="max-w-md mx-auto">
        <button
          onClick={() => navigate('/forgot-password')}
          className="text-teal-400 hover:text-teal-300 mb-6 flex items-center"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>
        
        <div className="flex items-center justify-center mb-8">
          <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-6 rounded-full shadow-xl">
            <AlertCircle className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-white text-3xl font-bold text-center mb-8">
          Need Help?
        </h1>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 shadow-xl space-y-6">
          <div>
            <h3 className="text-teal-300 font-semibold mb-3 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Common Issues
            </h3>
            <div className="text-white/90 space-y-3 text-sm">
              <p>• Make sure you're using the email address registered with your account</p>
              <p>• Check your spam/junk folder for the OTP email</p>
              <p>• OTP is valid for 10 minutes only</p>
              <p>• Ensure you have a stable internet connection</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-teal-300 font-semibold mb-3 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Troubleshooting Tips
            </h3>
            <div className="text-white/90 space-y-3 text-sm">
              <p>• Wait 2-3 minutes before requesting a new OTP</p>
              <p>• Clear your email app cache and refresh</p>
              <p>• Try using a different email address if you have multiple accounts</p>
              <p>• Contact support if you continue to face issues</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-teal-300 font-semibold mb-3 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Security Reminders
            </h3>
            <div className="text-white/90 space-y-3 text-sm">
              <p>• Never share your OTP with anyone</p>
              <p>• Our support team will never ask for your password</p>
              <p>• Create a strong password with mixed characters</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
