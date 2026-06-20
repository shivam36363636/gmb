import { DashboardHeader } from '@/components/features/dashboard/DashboardHeader';
import { KPIGrid } from '@/components/features/dashboard/KPIGrid';
import { AlertsBanner } from '@/components/features/dashboard/AlertsBanner';
import { PerformanceChart } from '@/components/features/dashboard/PerformanceChart';
import { RatingDistribution } from '@/components/features/dashboard/RatingDistribution';
import { TopLocations } from '@/components/features/dashboard/TopLocations';
import { LatestReviews } from '@/components/features/dashboard/LatestReviews';

export default function DashboardOverview() {
  return (
    <div className="space-y-6 pb-2 animate-in fade-in duration-500">
      <DashboardHeader />
      <KPIGrid />
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <PerformanceChart />
          </div>
          <div className="xl:col-span-1">
            <RatingDistribution />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <TopLocations />
          <LatestReviews />
        </div>

        <AlertsBanner />
    </div>
  );
}
