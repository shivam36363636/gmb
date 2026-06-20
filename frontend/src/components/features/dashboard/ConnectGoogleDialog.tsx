import { X } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface ConnectGoogleDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConnectGoogleDialog({ isOpen, onClose }: ConnectGoogleDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-[480px] p-6 relative">
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600"
        >
          <X className="w-[18px] h-[18px]" strokeWidth={2} />
        </button>
        
        <h2 className="text-[18px] font-bold text-gray-900 mb-1.5">Connect Google account</h2>
        <p className="text-gray-500 text-[14px] mb-6">Simulated OAuth — enter the Google email to add it.</p>
        
        <input 
          type="email" 
          placeholder="you@gmail.com"
          className="w-full border border-blue-500 rounded-lg px-3.5 py-2.5 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none ring-4 ring-blue-500/10 mb-6"
          autoFocus
        />
        
        <div className="flex justify-end gap-3">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="border-gray-200 text-gray-700 hover:bg-gray-50 font-medium px-4 h-9 rounded-lg text-[13px]"
          >
            Cancel
          </Button>
          <Button 
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 h-9 rounded-lg text-[13px]"
          >
            Connect
          </Button>
        </div>
      </div>
    </div>
  );
}
