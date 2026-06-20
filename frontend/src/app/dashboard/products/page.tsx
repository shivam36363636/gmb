"use client";

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, UploadCloud, Search, MoreHorizontal, Image as ImageIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { AddProductModal } from '@/components/features/dashboard/products/AddProductModal';

const mockProducts = [
  { id: 1, name: 'Teeth Whitening Kit', category: 'Cosmetic', price: '₹5,000', status: 'Active', image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=200&h=200&fit=crop" },
  { id: 2, name: 'Root Canal Consultation', category: 'Endodontics', price: '₹800', status: 'Active', image: null },
  { id: 3, name: 'Dental Implants', category: 'Surgery', price: '₹25,000', status: 'Draft', image: "https://images.unsplash.com/photo-1598256989800-fea5f6168945?w=200&h=200&fit=crop" },
  { id: 4, name: 'Routine Checkup & Cleaning', category: 'General', price: '₹1,500', status: 'Active', image: null },
];

const mockServices = [
  { id: 1, name: 'Emergency Dental Care', category: 'Emergency', price: 'Varies', status: 'Active' },
  { id: 2, name: 'Invisalign Treatment', category: 'Orthodontics', price: 'Custom Quote', status: 'Active' },
];

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState("Products");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const data = activeTab === "Products" ? mockProducts : mockServices;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products & Services</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your offerings across all Google Business Profiles.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 bg-white border-gray-200 text-gray-700 hover:bg-gray-50">
            <UploadCloud className="w-4 h-4" /> Bulk Upload (CSV)
          </Button>
          <Button onClick={() => setIsAddModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
            <Plus className="w-4 h-4" /> Add {activeTab.slice(0, -1)}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 gap-6">
        {["Products", "Services"].map((tab) => (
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

      {/* Main Card */}
      <Card className="border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
              type="search" 
              placeholder={`Search ${activeTab.toLowerCase()}...`}
              className="w-full bg-white pl-9 border-gray-200 h-9"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select className="w-full sm:w-auto h-9 px-3 border border-gray-200 rounded-md text-sm bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none">
              <option>All Categories</option>
              <option>Cosmetic</option>
              <option>General</option>
            </select>
          </div>
        </div>
        
        <CardContent className="p-0">
          {data.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 font-medium">No {activeTab.toLowerCase()} found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50/80 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 font-medium">{activeTab.slice(0, -1)} Name</th>
                    <th className="px-6 py-4 font-medium">Category</th>
                    <th className="px-6 py-4 font-medium">Price</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((item: any) => (
                    <tr key={item.id} className="bg-white border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                        {activeTab === "Products" && (
                          <div className="w-10 h-10 rounded border border-gray-200 bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                            {item.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                              <ImageIcon className="w-4 h-4 text-gray-400" />
                            )}
                          </div>
                        )}
                        <span className="group-hover:text-blue-600 transition-colors cursor-pointer">{item.name}</span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{item.category}</td>
                      <td className="px-6 py-4 text-gray-900 font-medium">{item.price}</td>
                      <td className="px-6 py-4">
                        <Badge className={item.status === 'Active' ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-100' : 'bg-gray-100 text-gray-700 hover:bg-gray-100 border border-gray-200'}>
                          {item.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-900">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <AddProductModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  );
}
