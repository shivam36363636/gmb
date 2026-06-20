import { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { Select } from '@/components/shared/Select';

const LOCATION_OPTIONS = [
  { label: "All locations", value: "All locations" },
  { label: "Brew & Bean — Downtown", value: "Brew & Bean — Downtown" },
  { label: "Brew & Bean — Mission", value: "Brew & Bean — Mission" },
  { label: "Northside Dental", value: "Northside Dental" },
  { label: "Iron Forge Gym", value: "Iron Forge Gym" },
  { label: "Saffron Indian Kitchen", value: "Saffron Indian Kitchen" },
  { label: "Pixel Repair Lab", value: "Pixel Repair Lab" },
  { label: "Greenleaf Pharmacy", value: "Greenleaf Pharmacy" },
  { label: "Atlas Auto Service", value: "Atlas Auto Service" },
];

const TYPE_OPTIONS = [
  { label: "Update", value: "Update" },
  { label: "Offer", value: "Offer" },
  { label: "Event", value: "Event" },
  { label: "Product", value: "Product" },
];

const STATUS_OPTIONS = [
  { label: "Draft", value: "Draft" },
  { label: "Scheduled", value: "Scheduled" },
  { label: "Published", value: "Published" },
];

interface NewPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  postToEdit?: any | null;
  onSave?: (post: any) => void;
}

export function NewPostModal({ isOpen, onClose, postToEdit, onSave }: NewPostModalProps) {
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("Update");
  const [status, setStatus] = useState("Scheduled");
  const [date, setDate] = useState("Tomorrow 9:00 AM");

  useEffect(() => {
    if (isOpen) {
      if (postToEdit) {
        setCaption(postToEdit.title || "");
        setLocation(postToEdit.location || "");
        setType(postToEdit.type || "Update");
        setStatus(postToEdit.status || "Scheduled");
        setDate(postToEdit.date || "Tomorrow 9:00 AM");
      } else {
        setCaption("");
        setLocation("");
        setType("Update");
        setStatus("Scheduled");
        setDate("Tomorrow 9:00 AM");
      }
    }
  }, [isOpen, postToEdit]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (onSave) {
      onSave({
        id: postToEdit?.id || Date.now(),
        title: caption || "New Post",
        location: location || "All locations",
        type,
        status,
        date: date || "Just now"
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-[460px] relative animate-in zoom-in-95 duration-200 overflow-hidden" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 hover:bg-gray-100 p-1 rounded-md transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        
        <div className="p-5">
          <div className="mb-4 pr-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-0.5">{postToEdit ? 'Edit post' : 'New post'}</h2>
            <p className="text-gray-500 text-[13px]">Schedule or publish across one or many locations.</p>
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-semibold text-gray-900">Title / caption</label>
            <textarea 
              value={caption}
              onChange={e => setCaption(e.target.value)}
              placeholder="What do you want to say?" 
              className="w-full bg-white border border-gray-300 rounded-lg p-2.5 text-[13px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent h-[72px] resize-none shadow-sm transition-shadow"
            ></textarea>
          </div>

          <div className="mt-3 p-3 bg-blue-50/50 border border-blue-100 rounded-lg border-dashed">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold text-blue-700 mb-2">
              <Sparkles className="w-3.5 h-3.5" /> AI caption
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="e.g. Summer iced drinks promo" 
                className="flex-1 bg-white border border-blue-200 rounded-md px-2.5 py-1.5 text-[13px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent shadow-sm transition-shadow"
              />
              <button className="px-3 py-1.5 bg-white hover:bg-gray-50 text-blue-700 text-[13px] font-medium rounded-md transition-colors border border-blue-200 shadow-sm flex-shrink-0">
                Generate
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3">
            <div className="space-y-1">
              <label className="text-[13px] font-semibold text-gray-900">Location</label>
              <Select 
                options={LOCATION_OPTIONS}
                value={location}
                onChange={setLocation}
                placeholder="Choose..."
              />
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-semibold text-gray-900">Type</label>
              <Select 
                options={TYPE_OPTIONS}
                value={type}
                onChange={setType}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-semibold text-gray-900">Status</label>
              <Select 
                options={STATUS_OPTIONS}
                value={status}
                onChange={setStatus}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[13px] font-semibold text-gray-900">Date</label>
              <input 
                type="text"
                value={date}
                onChange={e => setDate(e.target.value)}
                placeholder="Tomorrow 9:00 AM"
                className="w-full bg-white border border-gray-300 rounded-md px-2.5 py-1.5 text-[13px] text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent shadow-sm"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-2.5">
            <button 
              onClick={onClose}
              className="px-4 py-1.5 hover:bg-gray-100 text-gray-700 text-[13px] font-medium rounded-md transition-colors border border-transparent hover:border-gray-200"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-medium rounded-md shadow-sm transition-colors"
            >
              {status === 'Published' ? 'Publish' : 'Schedule'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
