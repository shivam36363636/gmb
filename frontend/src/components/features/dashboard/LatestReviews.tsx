import { Star } from 'lucide-react';

const reviews = [
  { 
    initials: "MC", name: "Maya Chen", loc: "Brew & Bean — Downtown", time: "2h ago", 
    text: "Best oat latte in the city. The barista remembered my order on day two.", stars: 5
  },
  { 
    initials: "DR", name: "Daniel R.", loc: "Saffron Indian Kitchen", time: "4h ago", 
    text: "Great butter chicken. Service was a bit slow on a Friday night.", stars: 4
  },
  { 
    initials: "PS", name: "Priya S.", loc: "Northside Dental", time: "1d ago", 
    text: "Dr. Mehra was incredibly gentle. Highly recommend for anxious patients.", stars: 5
  },
  { 
    initials: "JK", name: "Jordan K.", loc: "Iron Forge Gym", time: "1d ago", 
    text: "Equipment was broken for weeks. Front desk didn't seem to care.", stars: 2
  },
];

export function LatestReviews() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 h-full shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <h2 className="text-[15px] font-bold text-gray-900 mb-2">Latest reviews</h2>
      <div className="flex flex-col">
        {reviews.map((rev, i) => (
          <div key={i} className="flex gap-3.5 border-b border-gray-100 py-4 last:border-b-0 last:pb-0">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center font-bold text-[12px] mt-0.5">
              {rev.initials}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-0.5">
                <div>
                  <p className="font-semibold text-[14px] text-gray-900 leading-snug">{rev.name}</p>
                  <p className="text-gray-500 text-[13px] mt-0.5">{rev.loc} · {rev.time}</p>
                </div>
                <div className="flex gap-[2px]">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className={`w-[13px] h-[13px] ${idx < rev.stars ? 'text-[#fbbf24] fill-[#fbbf24]' : 'text-gray-200 fill-gray-200'}`} />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 text-[13px] mt-2 leading-relaxed">{rev.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
