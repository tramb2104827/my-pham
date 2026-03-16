export type Banner = {
  title: string;
  subtitle?: string;
  desktopImage?: string;
  ctaLabel?: string;
  ctaLink?: string;
};

export type Category = {
  _id?: string;
  name: string;
  slug: string;
};

export type Campaign = {
  _id?: string;
  name: string;
  type: string;
  startTime: string;
  endTime: string;
  discountPercent?: number;
  discountAmount?: number;
  products?: Product[];
};

export type Pricing = {
  basePrice: number;
  finalPrice: number;
  salePrice?: number;
  campaign?: Campaign;
};

export type Product = {
  _id: string;
  name: string;
  slug: string;
  sku?: string;
  description?: string;
  heroImage?: string;
  gallery?: string[];
  pricing?: Pricing;
  avgRating?: number;
  reviewCount?: number;
  brand?: { name: string };
  categories?: Category[];
};

export type AnalyticsOverview = {
  dailyRevenue?: number;
  dailyOrders?: number;
  monthlyRevenue?: number;
  bestCampaign?: Campaign;
};

