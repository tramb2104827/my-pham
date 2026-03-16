import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { api } from '@/lib/api';

export default async function AdminPage() {
  const [campaigns, metrics] = await Promise.all([
    api.getFlashSaleCampaigns().catch(() => []),
    api.getAnalyticsOverview().catch(() => ({})),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-blush-400">
            Admin CMS
          </p>
          <h1 className="font-display text-3xl text-cocoa">Dashboard</h1>
        </div>
        <span className="rounded-full bg-blush-100 px-4 py-1 text-sm text-blush-500">
          Bảo mật JWT + RBAC
        </span>
      </div>
      <AdminDashboard metrics={metrics} campaigns={campaigns} />
    </div>
  );
}

