"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Send, Sparkles } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'customer';
  time: string;
}

interface Conversation {
  id: number;
  initials: string;
  name: string;
  location: string;
  lastMessage: string;
  messages: Message[];
  time: string;
}

const INITIAL_CONVERSATIONS: Conversation[] = [
  { 
    id: 1, 
    initials: 'HW', 
    name: 'Hannah W.', 
    location: 'Brew & Bean — Downtown', 
    lastMessage: 'Hi! Do you have oat milk available all day?', 
    time: '12m',
    messages: [
      { id: '1', text: 'Hi! Do you have oat milk available all day?', sender: 'customer', time: '12m' }
    ]
  },
  { 
    id: 2, 
    initials: 'ET', 
    name: 'Eli T.', 
    location: 'Northside Dental', 
    lastMessage: 'Can I move my Tuesday appointment to Wednesday morning?', 
    time: '1h',
    messages: [
      { id: '2', text: 'Can I move my Tuesday appointment to Wednesday morning?', sender: 'customer', time: '1h' }
    ]
  },
  { 
    id: 3, 
    initials: 'RP', 
    name: 'Rosa P.', 
    location: 'Saffron Indian Kitchen', 
    lastMessage: 'Do you take reservations for 8 on Friday night?', 
    time: '3h',
    messages: [
      { id: '3', text: 'Do you take reservations for 8 on Friday night?', sender: 'customer', time: '3h' }
    ]
  },
  { 
    id: 4, 
    initials: 'OK', 
    name: 'Owen K.', 
    location: 'Iron Forge Gym', 
    lastMessage: 'Trial week — what time does the box open on weekends?', 
    time: 'Yesterday',
    messages: [
      { id: '4', text: 'Trial week — what time does the box open on weekends?', sender: 'customer', time: 'Yesterday' }
    ]
  },
];

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState(1);
  const [newMessage, setNewMessage] = useState('');

  const activeChat = conversations.find(c => c.id === activeId);

  const handleSend = () => {
    if (!newMessage.trim() || !activeChat) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'user',
      time: 'Just now'
    };

    setConversations(prev => 
      prev.map(conv => {
        if (conv.id === activeId) {
          return {
            ...conv,
            lastMessage: newMessage,
            time: 'Just now',
            messages: [...conv.messages, newMsg]
          };
        }
        return conv;
      })
    );
    setNewMessage('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-1">Messages</h1>
        <p className="text-gray-500 text-sm">Unified inbox for customer chats across every location.</p>
      </div>

      {/* Main chat container — NOT using Card, just a plain div */}
      <div
        className="flex rounded-xl border border-gray-200 shadow-sm overflow-hidden bg-white"
        style={{ height: 'calc(100vh - 14rem)' }}
      >
        {/* ── Left: Inbox Sidebar ── */}
        <div className="w-[340px] flex-shrink-0 border-r border-gray-200 flex flex-col bg-white">
          <div className="px-5 py-4 border-b border-gray-100">
            <span className="text-[11px] font-bold text-gray-400 tracking-[0.15em] uppercase">
              Inbox
            </span>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.map((chat) => {
              const isActive = chat.id === activeId;
              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveId(chat.id)}
                  className={`flex items-start gap-3.5 px-5 py-4 border-b border-gray-100 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-blue-50/60 border-l-[3px] border-l-blue-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <Avatar className="h-10 w-10 flex-shrink-0 mt-0.5">
                    <AvatarFallback className="bg-gray-800 text-white text-xs font-bold">
                      {chat.initials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className="text-sm font-bold text-gray-900 truncate pr-2">
                        {chat.name}
                      </h4>
                      <span className="text-[11px] text-gray-400 whitespace-nowrap">
                        {chat.time}
                      </span>
                    </div>
                    <p className="text-[12px] text-gray-400 mb-1 truncate">{chat.location}</p>
                    <p className={`text-[13px] truncate ${isActive ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>
                      {chat.lastMessage}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Right: Chat Area ── */}
        <div className="flex-1 flex flex-col min-w-0 bg-gray-50/50">
          {activeChat ? (
            <>
              {/* Chat header */}
              <div className="px-8 py-5 bg-white border-b border-gray-100 flex-shrink-0">
                <h2 className="text-[15px] font-bold text-gray-900">{activeChat.name}</h2>
                <p className="text-[13px] text-gray-400 mt-0.5">{activeChat.location}</p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4 flex flex-col">
                {activeChat.messages.map((msg) => (
                  <div key={msg.id} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`rounded-2xl px-5 py-3.5 max-w-[75%] shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-blue-600 text-white rounded-tr-sm' 
                        : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm'
                    }`}>
                      <p className="text-[14px] leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input area */}
              <div className="px-8 py-5 bg-white border-t border-gray-100 flex-shrink-0">
                <div className="flex items-end gap-3">
                  <div className="flex-1 border border-gray-200 rounded-xl bg-gray-50/80 overflow-hidden focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type a reply..."
                      rows={2}
                      className="w-full resize-none bg-transparent px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 pb-0.5">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                    >
                      <Sparkles className="w-5 h-5" />
                    </Button>
                    <Button 
                      onClick={handleSend}
                      disabled={!newMessage.trim()}
                      className="h-10 w-10 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
