import { CampaignTable } from './CampaignTable';
import { AnalyticsHighlights } from './AnalyticsHighlights';
import { AnalyticsOverview, Campaign } from '@/types/catalog';

type AdminDashboardProps = {
  metrics: AnalyticsOverview;
  campaigns: Campaign[];
};

export function AdminDashboard({ metrics, campaigns }: AdminDashboardProps) {
  return (
    <div className="space-y-6">
      <AnalyticsHighlights metrics={metrics} />
      <CampaignTable campaigns={campaigns} />
    </div>
  );
}

