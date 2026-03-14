import { useNavigate } from 'react-router';
import { AlertTriangle, X } from 'lucide-react';

interface DataConsentBlockedDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DataConsentBlockedDialog({ isOpen, onClose }: DataConsentBlockedDialogProps) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleEnable = () => {
    navigate('/privacy-settings');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-6">
      <div className="bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] rounded-3xl shadow-2xl max-w-md w-full border border-white/10">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center">
              <div className="bg-yellow-500/30 p-3 rounded-2xl mr-3">
                <AlertTriangle className="w-7 h-7 text-yellow-300" />
              </div>
              <h3 className="text-white text-xl font-bold">Data Consent Disabled</h3>
            </div>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <p className="text-white/80 mb-6 leading-relaxed">
            Data Usage Consent is currently disabled. You need to enable it in Privacy Settings to access files for encryption or decryption.
          </p>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-full font-semibold transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleEnable}
              className="flex-1 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white py-3 rounded-full font-semibold transition-all duration-300"
            >
              Enable
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
