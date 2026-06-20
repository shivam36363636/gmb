import { useState } from 'react';
import { X, ChevronDown, Check } from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AddLocationDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddLocationDialog({ isOpen, onClose }: AddLocationDialogProps) {
  const [googleAccount, setGoogleAccount] = useState("Choose...");
  const [verification, setVerification] = useState("Pending");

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
        
        <h2 className="text-[18px] font-bold text-gray-900 mb-1.5">Add location</h2>
        <p className="text-gray-500 text-[14px] mb-6">Connect a new business profile to your workspace.</p>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-[13px] font-bold text-gray-900 mb-1.5">Business name</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-shadow"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-bold text-gray-900 mb-1.5">Category</label>
              <input 
                type="text" 
                placeholder="e.g. Coffee shop"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-shadow"
              />
            </div>
            <div>
              <label className="block text-[13px] font-bold text-gray-900 mb-1.5">City</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-shadow"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="block text-[13px] font-bold text-gray-900 mb-1.5">Google account</label>
              <DropdownMenu>
                <DropdownMenuTrigger style={{ width: '100%' }} className="w-full flex justify-between items-center border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px] text-gray-900 bg-white focus:outline-none focus:border-blue-500 ring-4 ring-transparent focus:ring-blue-500/10 transition-shadow">
                  <span className={googleAccount === "Choose..." ? "text-gray-500" : ""}>{googleAccount}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-[var(--radix-dropdown-menu-trigger-width)] rounded-xl shadow-lg border-gray-200 p-1">
                  {["Choose...", "alex@brewandbean.com"].map(opt => (
                    <DropdownMenuItem 
                      key={opt}
                      onClick={() => setGoogleAccount(opt)}
                      className="text-[14px] text-gray-700 cursor-pointer flex justify-between items-center py-2 px-3 rounded-md focus:bg-gray-50"
                    >
                      {opt}
                      {googleAccount === opt && <Check className="w-4 h-4 text-purple-600" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="flex flex-col">
              <label className="block text-[13px] font-bold text-gray-900 mb-1.5">Verification</label>
              <DropdownMenu>
                <DropdownMenuTrigger style={{ width: '100%' }} className="w-full flex justify-between items-center border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px] text-gray-900 bg-white focus:outline-none focus:border-blue-500 ring-4 ring-transparent focus:ring-blue-500/10 transition-shadow">
                  {verification}
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-[var(--radix-dropdown-menu-trigger-width)] rounded-xl shadow-lg border-gray-200 p-1">
                  {["Pending", "Verified", "Suspended"].map(opt => (
                    <DropdownMenuItem 
                      key={opt}
                      onClick={() => setVerification(opt)}
                      className="text-[14px] text-gray-700 cursor-pointer flex justify-between items-center py-2 px-3 rounded-md focus:bg-gray-50"
                    >
                      {opt}
                      {verification === opt && <Check className="w-4 h-4 text-purple-600" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
        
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
            Add location
          </Button>
        </div>
      </div>
    </div>
  );
}
