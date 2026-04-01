import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

export function LoginScreen() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { updateProfile } = useUser();

  const handleLogin = async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Login failed');
      }

      // Fetch user profile
      try {
        const profileRes = await fetch(`http://127.0.0.1:8000/profile/${username}`);
        if (profileRes.ok) {
          const profileData = await profileRes.json();
          updateProfile({
            fullName: profileData.name,
            email: profileData.email,
            age: profileData.age ? profileData.age.toString() : '',
          });
        }
      } catch (profileErr) {
        console.error('Failed to fetch profile:', profileErr);
      }

      // Successful login
      navigate('/home');
    } catch (err: any) {
      setError(err.message || 'An error occurred during login');
    } finally {
      setIsLoading(false);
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
          Welcome Back
        </h1>
        <p className="text-teal-200 text-center mb-8">
          Login to secure your files
        </p>

        <div className="space-y-4 mb-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type="email"
                placeholder="Email Address"
                value={username}
                onChange={(e: any) => setUsername(e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1 autofill:bg-transparent autofill:text-white"
              />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center">
              <Lock className="w-5 h-5 text-teal-400 mr-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e: any) => setPassword(e.target.value)}
                className="bg-transparent text-white placeholder-white/50 outline-none flex-1 autofill:bg-transparent autofill:text-white"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="ml-2 text-teal-400 hover:text-teal-300 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <div className="flex justify-end mb-6">
          <button
            onClick={() => navigate('/forgot-password')}
            className="text-teal-400 hover:text-teal-300 text-sm font-medium transition-colors"
          >
            Forgot Password?
          </button>
        </div>

        <button
          onClick={handleLogin}
          disabled={isLoading || !username || !password}
          className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 mb-4 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            'Login'
          )}
        </button>

        <p className="text-center text-white/60 text-sm mt-6">
          Don't have an account?{' '}
          <button
            onClick={() => navigate('/registration')}
            className="text-teal-400 hover:text-teal-300 font-semibold transition-colors"
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}