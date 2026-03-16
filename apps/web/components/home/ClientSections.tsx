'use client';

import { PaymentSandbox } from '../checkout/PaymentSandbox';
import { ShippingEstimator } from '../maps/ShippingEstimator';
import { CampaignTable } from '../admin/CampaignTable';

export function ClientSections({ campaigns }: { campaigns: unknown[] }) {
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        <ShippingEstimator />
        <PaymentSandbox />
      </div>
      <CampaignTable campaigns={campaigns} />
    </>
  );
}

