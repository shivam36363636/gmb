import { MapPin, Star, Megaphone, CheckCircle, Phone, MousePointerClick, Navigation, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

const KPIs = [
  { label: "Total locations", value: "128", trend: "+4", isPositive: true, icon: MapPin },
  { label: "Avg. rating", value: "4.71", trend: "+0.08", isPositive: true, icon: Star },
  { label: "Reviews today", value: "37", trend: "+12", isPositive: true, icon: Megaphone },
  { label: "Response rate", value: "92%", trend: "-1.2%", isPositive: false, icon: CheckCircle },
  { label: "Phone calls (7d)", value: "1,284", trend: "+18%", isPositive: true, icon: Phone },
  { label: "Website clicks (7d)", value: "9,420", trend: "+6%", isPositive: true, icon: MousePointerClick },
  { label: "Directions (7d)", value: "2,103", trend: "+11%", isPositive: true, icon: Navigation },
  { label: "Suspended", value: "2", trend: "needs review", isPositive: false, icon: AlertTriangle, isAlert: true },
];

export function KPIGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {KPIs.map((kpi, i) => (
        <div key={i} className="bg-white border border-gray-200/80 rounded-xl py-3.5 px-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-center mb-1">
            <p className="text-gray-500 text-[13px]">{kpi.label}</p>
            <kpi.icon className="w-[14px] h-[14px] text-gray-400" strokeWidth={1.5} />
          </div>
          <div className="text-[24px] font-bold text-gray-900 leading-none mb-1 tracking-tight">{kpi.value}</div>
          <div className={`flex items-center text-[13px] ${kpi.isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
            {!kpi.isAlert && (
              kpi.isPositive ? <TrendingUp className="w-3.5 h-3.5 mr-1.5" strokeWidth={2} /> : <TrendingDown className="w-3.5 h-3.5 mr-1.5" strokeWidth={2} />
            )}
            {kpi.isAlert && <TrendingDown className="w-3.5 h-3.5 mr-1.5 text-red-500" strokeWidth={2} />}
            {kpi.trend}
          </div>
        </div>
      ))}
    </div>
  );
}
