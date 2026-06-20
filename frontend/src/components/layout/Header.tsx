'use client';

import { useState } from 'react';
import { Bell, Search, Plus, X, Sparkles, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NewPostModal } from '@/components/shared/NewPostModal';

export function Header() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm relative z-40">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-full max-w-md hidden sm:block">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
              type="search" 
              placeholder="Search locations, reviews, posts..." 
              className="w-full bg-gray-50 text-gray-900 placeholder:text-gray-500 pl-9 border border-gray-200 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-transparent rounded-lg h-9 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 relative">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className={`relative rounded-lg transition-colors ${isNotificationsOpen ? 'bg-violet-100 text-violet-700 hover:bg-violet-200' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full border-2 border-white box-content"></span>
          </Button>
          
          {/* Notifications Dropdown */}
          {isNotificationsOpen && (
            <div className="absolute top-[56px] right-0 w-[360px] bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden text-gray-900 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
                <h3 className="font-semibold text-[15px] text-gray-900">Notifications</h3>
                <button className="text-[13px] font-medium text-gray-500 hover:text-blue-600 flex items-center gap-1.5 transition-colors">
                  <CheckCheck className="w-4 h-4" /> Mark all read
                </button>
              </div>
              <div className="flex flex-col max-h-[400px] overflow-y-auto">
                {[
                  { title: 'New 1★ review at Iron Forge Gym', desc: 'Jordan K. left a review · 12m', unread: true },
                  { title: 'OAuth expiring: marketing@saffron.co', desc: 'Reconnect within 3 days · 2h', unread: true },
                  { title: 'Pixel Repair Lab suspended', desc: 'Action required · 1d', unread: true },
                ].map((notif, i) => (
                  <div key={i} className="px-4 py-3.5 border-b last:border-b-0 border-gray-100 hover:bg-gray-50 cursor-pointer flex gap-3 items-start transition-colors">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${notif.unread ? 'bg-blue-600' : 'bg-transparent'}`}></div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-[14px] leading-snug">{notif.title}</p>
                      <p className="text-[13px] text-gray-500 mt-0.5">{notif.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <Button 
            onClick={() => setIsPostModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white gap-1.5 h-9 px-4 rounded-lg font-medium shadow-sm transition-all"
          >
            <Plus className="h-4 w-4" /> New post
          </Button>
        </div>
      </header>

      <NewPostModal 
        isOpen={isPostModalOpen} 
        onClose={() => setIsPostModalOpen(false)} 
      />
    </>
  );
}
