import { X } from 'lucide-react';

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  fileName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmDialog({ isOpen, fileName, onConfirm, onCancel }: DeleteConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-6">
      <div className="bg-gradient-to-b from-[#0A1F44] to-[#1A3A5C] rounded-3xl shadow-2xl max-w-md w-full border border-white/10">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-white text-xl font-bold">Delete File?</h3>
            <button
              onClick={onCancel}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <p className="text-white/80 mb-2">
            Are you sure you want to delete this file?
          </p>
          <p className="text-teal-300 text-sm font-medium mb-6 break-all">
            {fileName}
          </p>
          
          <p className="text-red-300 text-sm mb-6">
            This action cannot be undone.
          </p>
          
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-full font-semibold transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 rounded-full font-semibold transition-all duration-300"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
