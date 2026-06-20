"use client";

import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Mock Data
const viewsData = [
  { name: 'Mon', views: 4200 },
  { name: 'Tue', views: 4810 },
  { name: 'Wed', views: 5200 },
  { name: 'Thu', views: 5000 },
  { name: 'Fri', views: 6100 },
  { name: 'Sat', views: 7400 },
  { name: 'Sun', views: 7000 },
];

const callsData = [
  { name: 'Mon', calls: 140, directions: 75 },
  { name: 'Tue', calls: 165, directions: 90 },
  { name: 'Wed', calls: 155, directions: 85 },
  { name: 'Thu', calls: 180, directions: 110 },
  { name: 'Fri', calls: 220, directions: 135 },
  { name: 'Sat', calls: 270, directions: 155 },
  { name: 'Sun', calls: 240, directions: 120 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7D');
  
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-1">Analytics</h1>
          <p className="text-gray-500 text-[14px]">Searches, views, calls, directions, and clicks across every location.</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Segmented Control */}
          <div className="flex p-1 bg-gray-100/80 rounded-lg">
            {['Today', '7D', '30D', '90D', 'Custom'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 text-[13px] font-bold rounded-md transition-all ${
                  timeRange === range 
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200/50' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <Button variant="outline" className="h-9 px-4 text-[13px] font-bold border-gray-200 text-gray-700 bg-white hover:bg-gray-50 shadow-sm">
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="px-4 py-3 border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
          <p className="text-[12px] font-medium text-gray-500">Total searches</p>
          <h3 className="text-[22px] font-bold text-gray-900 tracking-tight leading-tight mt-0.5">39,570</h3>
        </Card>
        <Card className="px-4 py-3 border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
          <p className="text-[12px] font-medium text-gray-500">Profile views</p>
          <h3 className="text-[22px] font-bold text-gray-900 tracking-tight leading-tight mt-0.5">5,540</h3>
        </Card>
        <Card className="px-4 py-3 border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
          <p className="text-[12px] font-medium text-gray-500">Phone calls</p>
          <h3 className="text-[22px] font-bold text-gray-900 tracking-tight leading-tight mt-0.5">771</h3>
        </Card>
        <Card className="px-4 py-3 border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center">
          <p className="text-[12px] font-medium text-gray-500">Direction requests</p>
          <h3 className="text-[22px] font-bold text-gray-900 tracking-tight leading-tight mt-0.5">1,381</h3>
        </Card>
      </div>

      {/* Views Area Chart */}
      <Card className="p-6 border-gray-200 shadow-sm">
        <div className="mb-8">
          <h3 className="text-[16px] font-bold text-gray-900">Views & direction requests · {timeRange}</h3>
        </div>
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={viewsData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }} 
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', color: '#0f172a', padding: '12px 16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontSize: '14px', fontWeight: 'bold' }}
                labelStyle={{ color: '#0f172a', fontSize: '14px', fontWeight: 'bold', marginBottom: '6px' }}
                cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Area 
                type="monotone" 
                dataKey="views" 
                stroke="#2563eb" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorViews)" 
                activeDot={{ r: 6, fill: "#2563eb", stroke: "#fff", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Calls & Directions Line Chart */}
      <Card className="p-6 border-gray-200 shadow-sm">
        <div className="mb-8">
          <h3 className="text-[16px] font-bold text-gray-900">Calls & directions</h3>
        </div>
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={callsData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }} 
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', color: '#0f172a', padding: '12px 16px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontSize: '14px', fontWeight: 'bold' }}
                labelStyle={{ color: '#0f172a', fontSize: '14px', fontWeight: 'bold', marginBottom: '6px' }}
                cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
              />
              <Line 
                type="monotone" 
                dataKey="calls" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: "#10b981", stroke: "#fff", strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="directions" 
                stroke="#8b5cf6" 
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: "#8b5cf6", stroke: "#fff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

    </div>
  );
}
