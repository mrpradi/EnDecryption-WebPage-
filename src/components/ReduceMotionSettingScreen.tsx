import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Zap } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';

export function ReduceMotionSettingScreen() {
  const navigate = useNavigate();
  const { accessibilitySettings, updateAccessibilitySettings } = useUser();
  const { addNotification } = useNotifications();
  const [reduceMotion, setReduceMotion] = useState(accessibilitySettings.reduceMotion || false);

  const handleToggle = () => {
    setReduceMotion(!reduceMotion);
  };

  const handleSave = () => {
    updateAccessibilitySettings({ reduceMotion });
    
    // Apply reduce motion to body
    if (reduceMotion) {
      document.body.classList.add('reduce-motion');
    } else {
      document.body.classList.remove('reduce-motion');
    }
    
    addNotification({
      type: 'encryption',
      title: 'Reduce Motion Updated',
      description: `Reduce motion has been ${reduceMotion ? 'enabled' : 'disabled'}.`
    });
    navigate('/accessibility-settings');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/accessibility-settings')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <h1 className="text-white text-2xl font-bold">Reduce Motion</h1>
          <p className="text-teal-300 text-sm">Minimize animations for better focus</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-orange-500/30 p-3 rounded-lg mr-3">
                <Zap className="w-6 h-6 text-orange-300" />
              </div>
              <h3 className="text-white font-semibold text-lg">Motion Control</h3>
            </div>
            
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Reduce Motion minimizes animations and transitions throughout the app, 
              which can help users who are sensitive to motion or prefer a calmer interface.
            </p>

            <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-4 mb-6">
              <p className="text-green-200 text-sm">
                <strong>Benefit:</strong> Reduces distractions and may improve focus for users 
                with attention-related conditions or vestibular disorders.
              </p>
            </div>

            <div className="flex items-center justify-between bg-black/30 rounded-2xl p-4">
              <span className="text-white font-medium">Reduce Animations</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={reduceMotion}
                  onChange={handleToggle}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-teal-500"></div>
              </label>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-4 rounded-full font-semibold transition-all duration-300"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
