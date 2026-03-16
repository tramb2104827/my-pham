import { CampaignTable } from '@/components/admin/CampaignTable';
import { api } from '@/lib/api';

export default async function AdminCampaignPage() {
  const campaigns = await api.getFlashSaleCampaigns().catch(() => []);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10">
      <div>
        <p className="text-xs uppercase tracking-widest text-blush-400">
          Quản lý chiến dịch
        </p>
        <h1 className="font-display text-3xl text-cocoa">Flash sale & Campaign</h1>
      </div>
      <CampaignTable campaigns={campaigns} />
    </div>
  );
}

