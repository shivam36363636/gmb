"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Save, UploadCloud, Image as ImageIcon, CheckCircle2, Clock, MapPin, Globe, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

const mockLocation = {
  id: "1",
  name: "Brew & Bean — Downtown",
  category: "Coffee shop",
  status: "Verified",
  address: "123 Market St, San Francisco, CA 94103",
  phone: "(415) 555-0198",
  website: "https://brewandbean.com",
  description: "Specialty coffee shop in the heart of downtown SF offering artisanal roasts, fresh pastries, and a cozy atmosphere for work or meetings.",
  hours: [
    { day: "Monday", isOpen: true, open: "07:00", close: "18:00" },
    { day: "Tuesday", isOpen: true, open: "07:00", close: "18:00" },
    { day: "Wednesday", isOpen: true, open: "07:00", close: "18:00" },
    { day: "Thursday", isOpen: true, open: "07:00", close: "18:00" },
    { day: "Friday", isOpen: true, open: "07:00", close: "19:00" },
    { day: "Saturday", isOpen: true, open: "08:00", close: "19:00" },
    { day: "Sunday", isOpen: false, open: "", close: "" },
  ],
  photos: [
    { id: 1, url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80", type: "Interior" },
    { id: 2, url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&q=80", type: "Exterior" },
    { id: 3, url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80", type: "Food" },
  ]
};

export default function LocationDetailsPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("Info");
  const [hours, setHours] = useState(mockLocation.hours);

  const toggleDay = (index: number) => {
    const newHours = [...hours];
    newHours[index].isOpen = !newHours[index].isOpen;
    setHours(newHours);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <Link href="/dashboard/locations" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to locations
        </Link>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-gray-900">{mockLocation.name}</h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[12px] font-semibold bg-emerald-50 border border-emerald-100 text-emerald-700">
                <CheckCircle2 className="w-3 h-3" strokeWidth={2.5} /> {mockLocation.status}
              </span>
            </div>
            <p className="text-gray-500 text-sm flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> {mockLocation.address}
            </p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-9 px-4 rounded-md gap-2">
            <Save className="w-4 h-4" /> Save changes
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-gray-200 gap-6">
        {["Info", "Hours", "Photos"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-medium transition-colors relative ${
              activeTab === tab ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* Info Tab */}
      {activeTab === "Info" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-gray-200 shadow-sm">
              <div className="p-5 border-b border-gray-100 font-bold text-gray-900">Basic Information</div>
              <CardContent className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Business Name</label>
                    <Input defaultValue={mockLocation.name} className="h-9" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Primary Category</label>
                    <Input defaultValue={mockLocation.category} className="h-9" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Description</label>
                  <Textarea defaultValue={mockLocation.description} className="h-24 resize-none" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
              <div className="p-5 border-b border-gray-100 font-bold text-gray-900">Contact Details</div>
              <CardContent className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5"><Phone className="w-4 h-4 text-gray-400"/> Phone Number</label>
                    <Input defaultValue={mockLocation.phone} className="h-9" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5"><Globe className="w-4 h-4 text-gray-400"/> Website URL</label>
                    <Input defaultValue={mockLocation.website} className="h-9" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Hours Tab */}
      {activeTab === "Hours" && (
        <Card className="border-gray-200 shadow-sm max-w-2xl">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" /> Opening Hours
            </h3>
          </div>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {hours.map((day, index) => (
                <div key={day.day} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4 w-40">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={day.isOpen}
                        onChange={() => toggleDay(index)}
                      />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                    <span className="text-sm font-medium text-gray-700">{day.day}</span>
                  </div>
                  
                  {day.isOpen ? (
                    <div className="flex items-center gap-3">
                      <Input type="time" defaultValue={day.open} className="h-9 w-32" />
                      <span className="text-gray-400 text-sm">to</span>
                      <Input type="time" defaultValue={day.close} className="h-9 w-32" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 w-[280px]">
                      <span className="text-sm font-medium text-gray-400 italic">Closed</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Photos Tab */}
      {activeTab === "Photos" && (
        <div className="space-y-6">
          <Card className="border-gray-200 shadow-sm border-dashed bg-gray-50/50">
            <CardContent className="p-10 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <UploadCloud className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Upload new photos</h3>
              <p className="text-sm text-gray-500 mb-6 max-w-md">Drag and drop high-quality images here, or click to browse. Google recommends images at least 720x720 pixels.</p>
              <Button className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 h-9 font-medium shadow-sm">
                Select files
              </Button>
            </CardContent>
          </Card>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Existing Photos ({mockLocation.photos.length})</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {mockLocation.photos.map((photo) => (
                <div key={photo.id} className="group relative rounded-xl overflow-hidden border border-gray-200 bg-gray-100 aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.url} alt={photo.type} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-3 left-3 text-white text-xs font-medium bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
                      {photo.type}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
