import { AlertTriangle, Star, Clock } from 'lucide-react';

export function AlertsBanner() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 w-full shadow-sm">
      <h2 className="text-[15px] font-bold text-gray-900 mb-4">Needs your attention</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Suspended Alert */}
        <div className="flex items-center gap-4 p-4 rounded-xl border border-red-100 bg-red-50/50">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100/80 text-red-600 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">2 locations suspended</p>
            <p className="text-gray-600 text-[13px] mt-0.5">Pixel Repair Lab and 1 more</p>
          </div>
        </div>

        {/* Unread Reviews Alert */}
        <div className="flex items-center gap-4 p-4 rounded-xl border border-amber-100 bg-amber-50/50">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-100/80 text-amber-600 flex items-center justify-center">
            <Star className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">3 unread reviews</p>
            <p className="text-gray-600 text-[13px] mt-0.5">3 are 1–2 star</p>
          </div>
        </div>

        {/* Scheduled Posts */}
        <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50/50">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-200/80 text-gray-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">6 scheduled posts</p>
            <p className="text-gray-600 text-[13px] mt-0.5">Next: Tomorrow 9:00 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
