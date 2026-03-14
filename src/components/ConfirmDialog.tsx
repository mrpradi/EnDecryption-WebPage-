import { X, AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning'
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  const colorClasses = {
    danger: 'from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600',
    warning: 'from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600',
    info: 'from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600'
  };

  const iconBgClasses = {
    danger: 'bg-red-500/30',
    warning: 'bg-orange-500/30',
    info: 'bg-blue-500/30'
  };

  const iconColorClasses = {
    danger: 'text-red-300',
    warning: 'text-orange-300',
    info: 'text-blue-300'
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] rounded-3xl shadow-2xl max-w-md w-full mx-4 border border-white/10">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center">
              <div className={`${iconBgClasses[type]} p-3 rounded-lg mr-3`}>
                <AlertTriangle className={`w-6 h-6 ${iconColorClasses[type]}`} />
              </div>
              <h3 className="text-white font-semibold text-xl">{title}</h3>
            </div>
            <button
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-white/80 text-base leading-relaxed mb-6 ml-[60px]">
            {message}
          </p>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-full font-semibold transition-all duration-300 border border-white/20"
            >
              {cancelText}
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`flex-1 bg-gradient-to-r ${colorClasses[type]} text-white py-3 rounded-full font-semibold transition-all duration-300`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
