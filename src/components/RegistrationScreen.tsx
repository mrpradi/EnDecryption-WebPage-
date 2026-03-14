import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, User, Mail, Calendar, Phone } from 'lucide-react';

export function RegistrationScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    mobile: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContinue = async () => {
    const { name, email, age, password } = formData;
    if (name && email && age && password) {
      setError('');
      setIsLoading(true);

      try {
        const payload = {
          name,
          email,
          age: parseInt(age, 10),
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
          age,
          mobile: formData.mobile, // Keep mobile in local storage if needed later, backend doesn't take it currently
          registrationDate: new Date().toISOString()
        }));
        
        navigate('/otp-verification-registration');
      } catch (err: any) {
        setError(err.message || 'An error occurred during registration');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const isFormValid = formData.name && formData.email && formData.age && formData.password;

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
              <input
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={(e: any) => handleChange('age', e.target.value)}
                min="0"
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1"
              />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Phone className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type="password"
                placeholder="Password (Min 8 chars, 1 uppercase, 1 special)"
                value={formData.password}
                onChange={(e: any) => handleChange('password', e.target.value)}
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