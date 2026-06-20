"use client";

import { useState } from 'react';
import { CalendarDays, Plus, Image as ImageIcon, Sparkles, Edit2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NewPostModal } from '@/components/shared/NewPostModal';

const initialPosts = [
  {
    id: 1,
    title: "20% off all espresso drinks this weekend",
    location: "Brew & Bean (3 locations)",
    type: "Offer",
    status: "Scheduled",
    date: "Tomorrow, 9:00 AM"
  },
  {
    id: 2,
    title: "New seasonal thali menu now available",
    location: "Saffron Indian Kitchen",
    type: "Update",
    status: "Published",
    date: "2 days ago"
  },
  {
    id: 3,
    title: "Free dental check-up week",
    location: "Northside Dental",
    type: "Event",
    status: "Scheduled",
    date: "Mon, Jun 23"
  }
];

export default function PostsPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [activeTab, setActiveTab] = useState("All");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [postToEdit, setPostToEdit] = useState<any>(null);

  const filteredPosts = posts.filter(post => {
    if (activeTab === "All") return true;
    return post.status === activeTab;
  });

  const handleDelete = (id: number) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const handleEdit = (post: any) => {
    setPostToEdit(post);
    setIsDialogOpen(true);
  };

  const handleNewPost = () => {
    setPostToEdit(null);
    setIsDialogOpen(true);
  };

  const handleSavePost = (savedPost: any) => {
    if (postToEdit) {
      setPosts(posts.map(p => p.id === savedPost.id ? savedPost : p));
    } else {
      setPosts([{ ...savedPost, id: Date.now() }, ...posts]);
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Posts</h1>
          <p className="text-gray-500 text-sm">Plan and publish updates across one or hundreds of locations at once.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white border-gray-200 text-gray-700 hover:bg-gray-50 font-medium h-9 px-4 rounded-md gap-2">
            <CalendarDays className="w-4 h-4 text-gray-500" /> Calendar
          </Button>
          <Button onClick={handleNewPost} className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-9 px-4 rounded-md gap-2">
            <Plus className="w-4 h-4" /> New post
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6 p-1 bg-gray-50/80 border border-gray-200/60 rounded-lg w-fit">
        {["All", "Scheduled", "Published", "Draft"].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center px-4 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
              activeTab === tab 
                ? 'bg-white text-gray-900 shadow-sm border border-gray-200/60' 
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_350px] gap-8 items-start">
        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 border border-gray-200 border-dashed rounded-xl">
              <p className="text-gray-500 font-medium">No posts match this filter.</p>
            </div>
          ) : filteredPosts.map((post) => (
            <div key={post.id} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-center shadow-sm hover:shadow-md transition-shadow group">
              {/* Image Placeholder */}
              <div className="w-[80px] h-[80px] bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center shrink-0">
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold tracking-wide border border-gray-300 text-gray-700 bg-white">
                    {post.type}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold tracking-wide ${
                    post.status === 'Scheduled' ? 'bg-blue-100 text-blue-700' : 
                    post.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {post.status}
                  </span>
                  <span className="text-gray-400 text-[12px]">• {post.date}</span>
                </div>
                <h3 className="font-bold text-[15px] text-gray-900 truncate mb-0.5">{post.title}</h3>
                <p className="text-[13px] text-gray-500 truncate">{post.location}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => handleEdit(post)}
                  className="text-[13px] font-bold text-gray-700 hover:text-blue-600 px-3 py-1.5 transition-colors"
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(post.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Compose with AI Sidebar */}
        <div className="bg-white rounded-xl p-5 border border-gray-200 sticky top-6 shadow-sm">
          <div className="flex items-center gap-2 font-bold text-[15px] mb-2 text-gray-900">
            <Sparkles className="w-4 h-4 text-blue-600" /> Compose with AI
          </div>
          <p className="text-gray-500 text-[13px] mb-5 leading-relaxed">
            Generate captions tailored to each location's tone and category.
          </p>
          <div className="relative mb-5">
            <textarea 
              placeholder="e.g. Announce our summer iced drinks for all 12 cafés"
              className="w-full h-[120px] bg-white border border-gray-300 rounded-xl p-4 text-[13px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 resize-none transition-shadow"
            />
          </div>
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-10 rounded-lg flex items-center justify-center gap-2 shadow-sm">
            <Sparkles className="w-4 h-4" /> Generate variants
          </Button>
        </div>
      </div>

      <NewPostModal 
        isOpen={isDialogOpen} 
        onClose={() => setIsDialogOpen(false)} 
        postToEdit={postToEdit}
        onSave={handleSavePost}
      />
    </div>
  );
}
