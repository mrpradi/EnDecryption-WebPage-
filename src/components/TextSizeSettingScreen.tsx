import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Type, CheckCircle } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationsContext';

export function TextSizeSettingScreen() {
  const navigate = useNavigate();
  const { accessibilitySettings, updateAccessibilitySettings } = useUser();
  const { addNotification } = useNotifications();
  const [textSize, setTextSize] = useState(accessibilitySettings.textSize || 'medium');

  const sizes = [
    { value: 'small', label: 'Small', example: 'text-sm' },
    { value: 'medium', label: 'Medium', example: 'text-base' },
    { value: 'large', label: 'Large', example: 'text-lg' },
    { value: 'x-large', label: 'Extra Large', example: 'text-xl' }
  ];

  const handleSave = () => {
    updateAccessibilitySettings({ textSize });
    addNotification({
      type: 'encryption',
      title: 'Text Size Updated',
      description: `Text size has been changed to ${textSize}.`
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
          <h1 className="text-white text-2xl font-bold">Text Size</h1>
          <p className="text-teal-300 text-sm">Adjust the size of text throughout the app</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg p-5">
            <div className="flex items-center mb-4">
              <div className="bg-blue-500/30 p-3 rounded-lg mr-3">
                <Type className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-white font-semibold text-lg">Choose Text Size</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {sizes.map((size) => (
                <button
                  key={size.value}
                  onClick={() => setTextSize(size.value)}
                  className={`p-3 rounded-2xl font-medium transition-all ${
                    textSize === size.value
                      ? 'bg-teal-500/30 border-2 border-teal-400 text-white'
                      : 'bg-black/30 border-2 border-transparent text-white/60 hover:bg-black/40'
                  }`}
                >
                  {textSize === size.value && (
                    <CheckCircle className="w-4 h-4 text-teal-400 inline mr-2" />
                  )}
                  {size.label}
                </button>
              ))}
            </div>

            <div className="bg-black/30 rounded-2xl p-4">
              <p className="text-white/60 text-xs mb-2">Preview:</p>
              <p className={`text-white ${sizes.find(s => s.value === textSize)?.example || 'text-base'}`}>
                This is how text will appear in the app
              </p>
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
