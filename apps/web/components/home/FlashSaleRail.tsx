"use client";

import Countdown from "react-countdown";
import { Flame } from "lucide-react";
import { ProductCard } from "../products/ProductCard";
import { Campaign } from "@/types/catalog";

type FlashSaleRailProps = {
  campaign?: Campaign;
};

export function FlashSaleRail({ campaign }: FlashSaleRailProps) {
  if (!campaign) return null;

  return (
    <section className="space-y-4 rounded-3xl bg-gradient-to-r from-white via-blush-50 to-white p-6 shadow-inner">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-blush-200 p-2 text-blush-600">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm tracking-widest text-blush-400">FLASH SALE</p>
            <h2 className="font-display text-3xl text-cocoa">{campaign.name}</h2>
          </div>
        </div>
        {campaign.endTime && (
          <div className="ml-auto rounded-full border border-blush-200 px-4 py-2 text-sm text-cocoa">
            <span className="text-blush-500">Kết thúc sau </span>
            <Countdown date={campaign.endTime} />
          </div>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        {campaign.products?.slice(0, 4).map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}

