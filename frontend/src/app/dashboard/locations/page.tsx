"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Star, MoreHorizontal, CheckCircle2, Clock, AlertTriangle, ExternalLink, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from 'next/link';

const locations = [
  { 
    name: "Brew & Bean — Downtown", category: "Coffee shop", rating: 4.8, reviews: 1284, city: "San Francisco", 
    status: "Verified", updated: "2h ago", health: 96, barColor: "bg-emerald-500", barWidth: "w-[96%]" 
  },
  { 
    name: "Brew & Bean — Mission", category: "Coffee shop", rating: 4.6, reviews: 842, city: "San Francisco", 
    status: "Verified", updated: "5h ago", health: 88, barColor: "bg-emerald-500", barWidth: "w-[88%]" 
  },
  { 
    name: "Northside Dental", category: "Dentist", rating: 4.9, reviews: 412, city: "Austin", 
    status: "Verified", updated: "1d ago", health: 92, barColor: "bg-emerald-500", barWidth: "w-[92%]" 
  },
  { 
    name: "Iron Forge Gym", category: "Gym", rating: 4.3, reviews: 287, city: "Denver", 
    status: "Pending", updated: "3d ago", health: 64, barColor: "bg-amber-500", barWidth: "w-[64%]" 
  },
  { 
    name: "Saffron Indian Kitchen", category: "Restaurant", rating: 4.7, reviews: 2103, city: "Seattle", 
    status: "Verified", updated: "6h ago", health: 81, barColor: "bg-emerald-500", barWidth: "w-[81%]" 
  },
  { 
    name: "Pixel Repair Lab", category: "Electronics repair", rating: 4.2, reviews: 154, city: "Portland", 
    status: "Suspended", updated: "1w ago", health: 38, barColor: "bg-red-500", barWidth: "w-[38%]" 
  },
];

const tabs = ["All", "Verified", "Pending", "Suspended", "High rating", "Needs attention"];

import { AddLocationDialog } from '@/components/features/dashboard/locations/AddLocationDialog';

export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [isAddLocationOpen, setIsAddLocationOpen] = useState(false);

  const filteredLocations = locations.filter(loc => {
    if (activeTab === "All") return true;
    if (activeTab === "Verified") return loc.status === "Verified";
    if (activeTab === "Pending") return loc.status === "Pending";
    if (activeTab === "Suspended") return loc.status === "Suspended";
    if (activeTab === "High rating") return loc.rating >= 4.7;
    if (activeTab === "Needs attention") return loc.health < 80 || loc.status === "Suspended";
    return true;
  });

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Locations</h1>
          <p className="text-gray-500 text-sm">{filteredLocations.length} business profile{filteredLocations.length !== 1 ? 's' : ''} connected.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white border-gray-200 text-gray-700 hover:bg-gray-50 font-medium h-9 px-4 rounded-md">
            Import CSV
          </Button>
          <Button 
            onClick={() => setIsAddLocationOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium h-9 px-4 rounded-md"
          >
            Add location
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 hide-scrollbar">
        {tabs.map((tab, i) => (
          <button 
            key={i}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-md text-[14px] font-medium whitespace-nowrap transition-colors ${
              activeTab === tab 
                ? 'bg-gray-100 text-gray-900' 
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLocations.map((loc, i) => (
          <Link href={`/dashboard/locations/${i + 1}`} key={i} className="bg-white border border-gray-200/80 rounded-xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-blue-200 hover:shadow-md transition-all group">
            
            {/* Top Row: Name and Menu */}
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-gray-900 text-[14px] leading-tight group-hover:text-blue-600 transition-colors">{loc.name}</h3>
                <p className="text-gray-500 text-[12px] mt-0.5">{loc.category}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger className="text-gray-400 hover:text-gray-600 -mt-0.5 -mr-1 p-1 outline-none rounded focus-visible:ring-2 focus-visible:ring-blue-500">
                  <MoreHorizontal className="w-[18px] h-[18px]" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40 rounded-xl shadow-lg border-gray-200">
                  <DropdownMenuItem className="text-gray-700 cursor-pointer gap-2 py-2">
                    <ExternalLink className="w-4 h-4 text-gray-500" /> 
                    <span className="font-medium text-[13px]">Open</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600 focus:text-red-700 focus:bg-red-50 cursor-pointer gap-2 py-2">
                    <Trash2 className="w-4 h-4 text-red-500" /> 
                    <span className="font-medium text-[13px]">Remove</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Rating Row */}
            <div className="flex items-center gap-1.5 mt-3">
              <Star className="w-[13px] h-[13px] text-[#fbbf24] fill-[#fbbf24]" />
              <span className="font-bold text-[13px] text-gray-900">{loc.rating}</span>
              <span className="text-gray-500 text-[12px]">({loc.reviews})</span>
              <span className="text-gray-300 mx-0.5">·</span>
              <span className="text-gray-500 text-[12px]">{loc.city}</span>
            </div>

            {/* Status Row */}
            <div className="flex items-center justify-between mt-3.5">
              <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[12px] font-semibold border ${
                loc.status === 'Verified' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' :
                loc.status === 'Pending' ? 'bg-amber-50 border-amber-100 text-amber-700' :
                'bg-red-50 border-red-100 text-red-700'
              }`}>
                {loc.status === 'Verified' && <CheckCircle2 className="w-3 h-3" strokeWidth={2.5} />}
                {loc.status === 'Pending' && <Clock className="w-3 h-3" strokeWidth={2.5} />}
                {loc.status === 'Suspended' && <AlertTriangle className="w-3 h-3" strokeWidth={2.5} />}
                {loc.status}
              </div>
              <span className="text-gray-400 text-[12px]">Updated {loc.updated}</span>
            </div>

            {/* Health Score Row */}
            <div className="mt-3.5">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-gray-500 text-[12px]">Health score</span>
                <span className="font-bold text-gray-900 text-[13px] leading-none">{loc.health}</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${loc.barColor} ${loc.barWidth}`}></div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <AddLocationDialog 
        isOpen={isAddLocationOpen} 
        onClose={() => setIsAddLocationOpen(false)} 
      />
    </div>
  );
}
