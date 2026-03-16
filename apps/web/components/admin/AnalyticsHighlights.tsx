import { Sparkles } from 'lucide-react';
import { AnalyticsOverview } from '@/types/catalog';

export function AnalyticsHighlights({ metrics }: { metrics: AnalyticsOverview }) {
  const cards = [
    {
      label: 'Doanh thu hôm nay',
      value: `${(metrics.dailyRevenue ?? 0).toLocaleString('vi-VN')}₫`,
    },
    {
      label: 'Đơn mới',
      value: metrics.dailyOrders ?? 0,
    },
    {
      label: 'Doanh thu tháng',
      value: `${(metrics.monthlyRevenue ?? 0).toLocaleString('vi-VN')}₫`,
    },
    {
      label: 'Campaign nổi bật',
      value: metrics.bestCampaign?.name ?? '—',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-3xl border border-blush-100 bg-white/90 p-4 shadow-sm"
        >
          <p className="text-xs uppercase tracking-widest text-blush-400">
            {card.label}
          </p>
          <p className="mt-2 text-2xl font-semibold text-cocoa">{card.value}</p>
        </div>
      ))}
      <div className="md:col-span-4 rounded-3xl bg-gradient-to-r from-blush-100 to-white p-4 flex items-center gap-3">
        <Sparkles className="h-6 w-6 text-blush-500" />
        <p className="text-sm text-cocoa">
          Số liệu realtime được đồng bộ từ MongoDB Aggregation + cron jobs 15 phút/lần.
        </p>
      </div>
    </div>
  );
}

