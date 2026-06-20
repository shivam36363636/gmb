import { Star } from 'lucide-react';

const locations = [
  { name: "Brew & Bean — Downtown", desc: "Coffee shop · San Francisco", rating: 4.8, reviews: 1284, fill: "w-[90%]" },
  { name: "Brew & Bean — Mission", desc: "Coffee shop · San Francisco", rating: 4.6, reviews: 842, fill: "w-[80%]" },
  { name: "Northside Dental", desc: "Dentist · Austin", rating: 4.9, reviews: 412, fill: "w-[95%]" },
  { name: "Iron Forge Gym", desc: "Gym · Denver", rating: 4.3, reviews: 287, fill: "w-[70%]" },
  { name: "Saffron Indian Kitchen", desc: "Restaurant · Seattle", rating: 4.7, reviews: 2103, fill: "w-[85%]" },
];

export function TopLocations() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 h-full shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <h2 className="text-[15px] font-bold text-gray-900 mb-2">Top performing locations</h2>
      <div className="flex flex-col">
        {locations.map((loc, i) => (
          <div key={i} className="flex items-center justify-between border-b border-gray-100 py-4 last:border-b-0 last:pb-0">
            <div className="flex-1">
              <p className="font-semibold text-[14px] text-gray-900 leading-snug">{loc.name}</p>
              <p className="text-gray-500 text-[13px] mt-0.5">{loc.desc}</p>
            </div>
            <div className="flex items-center gap-4 w-[170px] justify-end">
              <div className="flex items-center gap-1.5">
                <Star className="w-[14px] h-[14px] text-[#fbbf24] fill-[#fbbf24]" />
                <span className="font-bold text-[14px] text-gray-900">{loc.rating}</span>
                <span className="text-gray-400 text-[13px]">({loc.reviews})</span>
              </div>
              <div className="w-[50px] flex items-center">
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full bg-indigo-500 rounded-full ${loc.fill}`}></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
