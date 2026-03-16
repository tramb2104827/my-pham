import { Campaign } from '@/types/catalog';

type CampaignTableProps = {
  campaigns: Campaign[];
};

export function CampaignTable({ campaigns }: CampaignTableProps) {
  return (
    <div className="rounded-3xl border border-blush-100 bg-white/95 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-blush-400">
            Quản lý campaign
          </p>
          <h2 className="font-display text-2xl text-cocoa">Flash sale & ưu đãi</h2>
        </div>
        <button className="rounded-full bg-blush-500 px-4 py-2 text-sm text-white">
          Tạo campaign
        </button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm text-cocoa">
          <thead>
            <tr className="text-cocoa/60">
              <th className="px-4 py-2">Tên</th>
              <th className="px-4 py-2">Loại</th>
              <th className="px-4 py-2">Giảm</th>
              <th className="px-4 py-2">Bắt đầu</th>
              <th className="px-4 py-2">Kết thúc</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign.name} className="border-t border-blush-50">
                <td className="px-4 py-3 font-semibold">{campaign.name}</td>
                <td className="px-4 py-3">{campaign.type}</td>
                <td className="px-4 py-3">
                  {campaign.discountPercent
                    ? `-${campaign.discountPercent}%`
                    : `-${campaign.discountAmount?.toLocaleString('vi-VN')}₫`}
                </td>
                <td className="px-4 py-3">
                  {new Date(campaign.startTime).toLocaleString('vi-VN')}
                </td>
                <td className="px-4 py-3">
                  {new Date(campaign.endTime).toLocaleString('vi-VN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

