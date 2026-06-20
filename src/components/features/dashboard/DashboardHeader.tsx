"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ConnectGoogleDialog } from './ConnectGoogleDialog';

export function DashboardHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good morning, Shivam Mudgil</h1>
          <p className="text-gray-500 text-sm mt-1">Here's what's happening across your 128 locations today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white border-gray-200 text-gray-700 hover:bg-gray-50 font-medium h-9 px-4 rounded-md">
            Export
          </Button>
          <Button 
            onClick={() => setIsDialogOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-9 px-4 rounded-md"
          >
            Connect Google Account
          </Button>
        </div>
      </div>

      <ConnectGoogleDialog 
        isOpen={isDialogOpen} 
        onClose={() => setIsDialogOpen(false)} 
      />
    </>
  );
}
