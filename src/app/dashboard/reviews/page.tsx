"use client";

import { useState, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Check, Edit2, X, Star, AlertCircle, Bot, Filter, Sparkles, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mockReviews = [
  {
    id: 1,
    reviewer: 'Rahul S.',
    rating: 5,
    date: '2 days ago',
    text: "Great service at the dental clinic. Dr. Sharma was very gentle and professional. Highly recommend their teeth whitening service.",
    sentiment: 'positive',
    status: 'ai_suggested',
    isUnread: false,
    aiSuggestion: "Thank you, Rahul! We're delighted to hear you had a positive experience with Dr. Sharma and our teeth whitening service. Your kind words motivate our team. We look forward to serving you again!",
  },
  {
    id: 2,
    reviewer: 'Priya M.',
    rating: 1,
    date: 'Yesterday',
    text: "Waited 45 minutes past my appointment time. Very unprofessional staff at the reception.",
    sentiment: 'negative',
    status: 'ai_suggested',
    isUnread: true,
    aiSuggestion: "Dear Priya, we sincerely apologize for the long wait and the behavior you experienced. This is not the standard we aim to provide. We are reviewing our scheduling and front desk protocols. Please reach out to us at 9876543210 so we can make it right.",
  },
  {
    id: 3,
    reviewer: 'Maya Chen',
    rating: 5,
    date: '1 week ago',
    text: "Best oat latte in the city. The barista remembered my order on day two.",
    sentiment: 'positive',
    status: 'replied',
    isUnread: false,
  }
];

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredReviews = mockReviews.filter(review => {
    if (activeTab === "All") return true;
    if (activeTab === "Unread") return review.isUnread;
    if (activeTab === "Negative (1-2★)") return review.rating <= 2;
    if (activeTab === "Awaiting reply") return review.status === 'ai_suggested';
    return true;
  });

  const tabs = [
    { label: "All", count: mockReviews.length },
    { label: "Unread", count: mockReviews.filter(r => r.isUnread).length },
    { label: "Negative (1-2★)", count: mockReviews.filter(r => r.rating <= 2).length },
    { label: "Awaiting reply", count: mockReviews.filter(r => r.status === 'ai_suggested').length },
  ];

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Reviews</h1>
          <p className="text-gray-500 text-sm">One inbox for every review, across every location.</p>
        </div>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center text-sm font-medium bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 h-9 px-4 rounded-md gap-2">
              <Filter className="w-4 h-4 text-gray-500" /> Filters
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[300px] rounded-xl shadow-lg border-gray-200 p-4">
              <div className="mb-5">
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Location</label>
                <div className="relative">
                  <select className="w-full appearance-none border border-gray-300 rounded-lg px-3.5 py-2 text-[14px] text-gray-900 bg-white focus:outline-none focus:border-blue-500 ring-4 ring-transparent focus:ring-blue-500/10 transition-shadow">
                    <option>All locations</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2">Minimum Stars</label>
                <div className="flex items-center gap-1 bg-gray-100/50 p-1 rounded-lg border border-gray-200/60">
                  {['Any', '1+', '2+', '3+', '4+', '5+'].map((star, i) => (
                    <button key={star} className={`flex-1 py-1.5 rounded-md text-[13px] font-medium transition-colors ${i === 0 ? 'bg-white text-gray-900 shadow-sm border border-gray-200' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>
                      {star}
                    </button>
                  ))}
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-9 px-4 rounded-md gap-2">
            <Sparkles className="w-4 h-4" /> Bulk AI reply
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6 p-1 bg-gray-50/80 border border-gray-200/60 rounded-lg w-fit">
        {tabs.map((tab, i) => (
          <button 
            key={i}
            onClick={() => setActiveTab(tab.label)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
              activeTab === tab.label 
                ? 'bg-white text-gray-900 shadow-sm border border-gray-200/60' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab.label}
            <span className={`text-[11px] px-1.5 rounded-full ${activeTab === tab.label ? 'bg-gray-100 text-gray-600' : 'bg-gray-200/50 text-gray-500'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-6">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 border border-gray-200 border-dashed rounded-xl">
            <p className="text-gray-500 font-medium">No reviews match this filter.</p>
          </div>
        ) : filteredReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: any }) {
  const [isEditing, setIsEditing] = useState(false);
  const [replyText, setReplyText] = useState(review.aiSuggestion || "");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  return (
    <Card className={`overflow-hidden border-l-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)] ${review.rating === 5 ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-10 h-10 border border-gray-200">
              <AvatarFallback className="bg-gray-50 text-gray-700 font-medium">{review.reviewer[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-gray-900 text-[15px]">{review.reviewer}</h3>
              <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mt-0.5">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-[13px] h-[13px] ${i < review.rating ? 'fill-[#fbbf24] text-[#fbbf24]' : 'text-gray-200 fill-gray-100'}`} />
                  ))}
                </div>
                <span className="text-gray-300 mx-0.5">•</span>
                <span>{review.date}</span>
              </div>
            </div>
          </div>
          {review.rating <= 2 ? (
            <Badge variant="destructive" className="flex items-center gap-1 bg-red-50 text-red-700 border border-red-100 hover:bg-red-50 font-semibold px-2.5 py-0.5">
              <AlertCircle className="w-3.5 h-3.5" /> Negative Alert
            </Badge>
          ) : (
            <div className="text-[13px] font-semibold text-emerald-600 px-2.5 py-0.5 rounded border border-emerald-100 bg-emerald-50">
              Replied
            </div>
          )}
        </div>
        
        <p className="text-gray-800 mb-5 text-[14px] leading-relaxed">{review.text}</p>

        {review.status === 'ai_suggested' && (
          <div className="bg-gradient-to-r from-blue-50/80 to-indigo-50/30 border border-blue-100 rounded-xl p-5 mt-2 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-blue-700 font-semibold text-[13px]">
                <Sparkles className="w-4 h-4" />
                {isEditing ? 'Editing Reply' : 'AI Suggested Reply'}
              </div>
            </div>
            <div className="relative">
              <textarea 
                readOnly={!isEditing}
                className={`w-full text-[14px] text-gray-800 bg-white border ${isEditing ? 'border-blue-400 ring-4 ring-blue-500/10' : 'border-blue-200/60'} rounded-lg p-3.5 outline-none min-h-[100px] shadow-sm transition-all resize-none ${!isEditing && 'opacity-90 cursor-default'}`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2.5 mt-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium gap-2 h-9 px-4 rounded-lg shadow-sm text-[13px]">
                <Check className="w-4 h-4" strokeWidth={2.5} /> {isEditing ? 'Send Reply' : 'Approve & Send'}
              </Button>
              {!isEditing && (
                <Button onClick={() => setIsEditing(true)} variant="outline" className="border-gray-200 bg-white text-gray-700 hover:bg-gray-50 font-medium gap-2 h-9 px-4 rounded-lg text-[13px]">
                  <Edit2 className="w-4 h-4" /> Edit
                </Button>
              )}
              {isEditing && (
                <Button onClick={() => { setIsEditing(false); setReplyText(review.aiSuggestion || ""); }} variant="outline" className="border-gray-200 bg-white text-gray-700 hover:bg-gray-50 font-medium gap-2 h-9 px-4 rounded-lg text-[13px]">
                  Cancel
                </Button>
              )}
              <Button variant="ghost" className="text-gray-500 hover:text-red-600 hover:bg-red-50 font-medium h-9 px-4 rounded-lg ml-auto text-[13px]">
                Dismiss
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
