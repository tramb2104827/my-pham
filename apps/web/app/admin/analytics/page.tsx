import { AnalyticsHighlights } from '@/components/admin/AnalyticsHighlights';
import { api } from '@/lib/api';

export default async function AnalyticsPage() {
  const metrics = await api.getAnalyticsOverview().catch(() => ({}));

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <div>
        <p className="text-xs uppercase tracking-widest text-blush-400">
          Báo cáo doanh thu
        </p>
        <h1 className="font-display text-3xl text-cocoa">Analytics</h1>
      </div>
      <AnalyticsHighlights metrics={metrics} />
    </div>
  );
}

