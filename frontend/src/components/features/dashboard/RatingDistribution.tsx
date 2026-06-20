'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { rating: '5★', count: 3900 },
  { rating: '4★', count: 1200 },
  { rating: '3★', count: 300 },
  { rating: '2★', count: 150 },
  { rating: '1★', count: 100 },
];

export function RatingDistribution() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 h-full flex flex-col shadow-sm">
      <div className="mb-6">
        <h2 className="text-[17px] font-bold text-gray-900">Rating distribution</h2>
        <p className="text-gray-500 text-[13px] mt-0.5">All locations · all time</p>
      </div>
      
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis type="number" hide />
            <YAxis dataKey="rating" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 13 }} />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ fontSize: '13px', fontWeight: 500, color: '#0f172a' }}
            />
            <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
