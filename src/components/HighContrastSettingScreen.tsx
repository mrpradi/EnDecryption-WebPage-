import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Contrast } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';

export function HighContrastSettingScreen() {
  const navigate = useNavigate();
  const { accessibilitySettings, updateAccessibilitySettings } = useUser();
  const { addNotification } = useNotifications();
  const [highContrast, setHighContrast] = useState(accessibilitySettings.highContrast || false);

  const handleToggle = () => {
    setHighContrast(!highContrast);
  };

  const handleSave = () => {
    updateAccessibilitySettings({ highContrast });
    
    // Apply high contrast mode to body
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
    
    addNotification({
      type: 'encryption',
      title: 'High Contrast Mode Updated',
      description: `High contrast mode has been ${highContrast ? 'enabled' : 'disabled'}.`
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
          <h1 className="text-white text-2xl font-bold">High Contrast Mode</h1>
          <p className="text-teal-300 text-sm">Improve visibility with stronger colors</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <div className="bg-yellow-500/30 p-3 rounded-lg mr-3">
                <Contrast className="w-6 h-6 text-yellow-300" />
              </div>
              <h3 className="text-white font-semibold text-lg">Contrast Control</h3>
            </div>
            
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              High contrast mode increases the color difference between text and backgrounds, 
              making content easier to read for users with visual impairments.
            </p>

            <div className="bg-blue-500/20 border border-blue-400/30 rounded-2xl p-4 mb-6">
              <p className="text-blue-200 text-sm">
                <strong>Note:</strong> This mode enhances visibility by making text bolder and 
                increasing color saturation throughout the app.
              </p>
            </div>

            <div className="flex items-center justify-between bg-black/30 rounded-2xl p-4">
              <span className="text-white font-medium">Enable High Contrast</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={highContrast}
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
