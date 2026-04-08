import { useNavigate } from 'react-router';
import { ArrowLeft, Type, Contrast, Zap, Lightbulb, ChevronRight } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

export function AccessibilitySettingsScreen() {
  const navigate = useNavigate();
  const { accessibilitySettings, updateAccessibilitySettings } = useUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] pb-8">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-6">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/settings')}
            className="text-teal-400 hover:text-teal-300 mb-4 flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <h1 className="text-white text-2xl font-bold">Accessibility Settings</h1>
          <p className="text-teal-300 text-sm">Customize your experience</p>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Accessibility Options */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden">
            <button
              onClick={() => navigate('/text-size-setting')}
              className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all"
            >
              <div className="flex items-center flex-1">
                <div className="bg-blue-500/30 p-2 rounded-lg mr-3">
                  <Type className="w-5 h-5 text-blue-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Text Size</p>
                  <p className="text-white/60 text-xs">
                    {accessibilitySettings.textSize.charAt(0).toUpperCase() + accessibilitySettings.textSize.slice(1)}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/50" />
            </button>

            {/* High Contrast Mode */}
            <div className="w-full p-4 flex items-center justify-between border-b border-white/10 hover:bg-white/5 transition-all">
              <div className="flex items-center flex-1">
                <div className="bg-yellow-500/30 p-2 rounded-lg mr-3">
                  <Contrast className="w-5 h-5 text-yellow-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">High Contrast Mode</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${accessibilitySettings.highContrast ? 'text-teal-400' : 'text-gray-400'}`}>
                  {accessibilitySettings.highContrast ? 'Enabled' : 'Disabled'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer" onClick={(e: any) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={accessibilitySettings.highContrast}
                    onChange={() => updateAccessibilitySettings({ highContrast: !accessibilitySettings.highContrast })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>

            {/* Reduce Motion */}
            <div className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-all">
              <div className="flex items-center flex-1">
                <div className="bg-orange-500/30 p-2 rounded-lg mr-3">
                  <Zap className="w-5 h-5 text-orange-300" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white font-medium">Reduce Motion</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs font-medium ${accessibilitySettings.reduceMotion ? 'text-teal-400' : 'text-gray-400'}`}>
                  {accessibilitySettings.reduceMotion ? 'Enabled' : 'Disabled'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer" onClick={(e: any) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={accessibilitySettings.reduceMotion}
                    onChange={() => updateAccessibilitySettings({ reduceMotion: !accessibilitySettings.reduceMotion })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Information Notice */}
          <div className="bg-blue-500/20 border border-blue-400/30 rounded-3xl p-5">
            <div className="flex items-start">
              <Lightbulb className="w-6 h-6 text-blue-300 mr-3 mt-1" />
              <div>
                <p className="text-blue-200 text-sm">
                  These settings help make the app more accessible. Changes will apply immediately after saving.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
