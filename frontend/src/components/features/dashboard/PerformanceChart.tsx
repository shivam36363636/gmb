'use client';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { name: 'Mon', views: 4200, directions: 150 },
  { name: 'Tue', views: 4800, directions: 180 },
  { name: 'Wed', views: 5200, directions: 200 },
  { name: 'Thu', views: 5000, directions: 190 },
  { name: 'Fri', views: 6120, directions: 224 },
  { name: 'Sat', views: 6800, directions: 250 },
  { name: 'Sun', views: 6500, directions: 230 },
];

export function PerformanceChart() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 h-full flex flex-col shadow-sm">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-[17px] font-bold text-gray-900">Profile performance</h2>
          <p className="text-gray-500 text-[13px] mt-0.5">Views, calls, and direction requests · last 7 days</p>
        </div>
        <div className="bg-gray-100 text-gray-700 text-xs font-semibold px-2 py-1 rounded-md">7D</div>
      </div>
      
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ fontSize: '13px', fontWeight: 500 }}
              labelStyle={{ fontSize: '13px', color: '#64748b', marginBottom: '4px' }}
            />
            <Area type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
            <Area type="monotone" dataKey="directions" stroke="#a855f7" strokeWidth={2} fill="none" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
