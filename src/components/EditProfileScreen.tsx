import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ArrowLeft, User, Calendar, Save } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';

export function EditProfileScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, updateProfile } = useUser();
  const { addNotification } = useNotifications();
  const [fullName, setFullName] = useState(profile.fullName || '');
  const [age, setAge] = useState(profile.age || '');
  const [isLoading, setIsLoading] = useState(false);

  const backPath = location.state?.from || '/profile';

  const handleSave = async () => {
    if (!fullName || !age) {
      addNotification({
        type: 'password',
        title: 'Missing Fields',
        description: 'Please provide both your name and age.'
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/update-profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: fullName,
          email: profile.email,
          age: parseInt(age.toString(), 10),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to update profile');
      }

      // Update local context
      updateProfile({
        fullName,
        age: age.toString(),
      });

      addNotification({
        type: 'encryption',
        title: 'Profile Updated',
        description: 'Your profile information has been updated successfully.'
      });
      
      navigate(backPath);
    } catch (err: any) {
      addNotification({
        type: 'password',
        title: 'Update Failed',
        description: err.message || 'An error occurred while updating your profile.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate(backPath)}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-teal-500 p-4 rounded-2xl">
              <User className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-white text-2xl font-bold text-center">Edit Profile</h1>
          <p className="text-teal-300 text-sm text-center">Update your personal information</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Full Name */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5">
            <label className="flex items-center mb-3">
              <User className="w-5 h-5 text-teal-400 mr-2" />
              <span className="text-white font-semibold">Full Name</span>
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e: any) => setFullName(e.target.value)}
              className="w-full bg-white/10 text-white rounded-2xl px-4 py-3 border border-white/20 focus:border-teal-400 focus:outline-none"
              placeholder="Enter your full name"
            />
          </div>


          {/* Age */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5">
            <label className="flex items-center mb-3">
              <Calendar className="w-5 h-5 text-purple-400 mr-2" />
              <span className="text-white font-semibold">Age</span>
            </label>
            <input
              type="number"
              value={age}
              onChange={(e: any) => setAge(e.target.value)}
              className="w-full bg-white/10 text-white rounded-2xl px-4 py-3 border border-white/20 focus:border-teal-400 focus:outline-none"
              placeholder="Enter your age"
              min="1"
              max="150"
            />
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={isLoading}
            className={`w-full py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              isLoading 
                ? 'bg-gray-500 cursor-not-allowed opacity-70' 
                : 'bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white'
            }`}
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Changes
              </>
            )}
          </button>

          {/* Info Card */}
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-3xl p-5">
            <p className="text-blue-200 text-sm">
              📝 Your profile information is stored locally and is used to personalize your app experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}