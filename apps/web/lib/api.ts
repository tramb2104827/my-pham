import { AnalyticsOverview, Banner, Campaign, Category, Product } from '@/types/catalog';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ??
  'http://localhost:4000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE}/${path}`.replace(/([^:]\/)\/+/g, '$1');
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...(init?.method === 'POST' || init?.method === 'PUT'
      ? {}
      : { next: { revalidate: 30 } }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`API ${path} failed with status ${response.status}: ${errorText}`);
  }
  return response.json();
}

export const api = {
  getHeroBanners: () => request<Banner[]>('v1/products/meta/banners/hero'),
  getCategories: () => request<Category[]>('v1/products/meta/categories'),
  getBrands: () =>
    request<Array<{ name: string; slug: string }>>('v1/products/meta/brands'),
  getFeaturedProducts: () =>
    request<{ data: Product[] }>('v1/products?limit=8'),
  getFlashSaleCampaigns: () => request<Campaign[]>('v1/campaigns/active'),
  getProductDetail: (slug: string) => request<Product>(`v1/products/${slug}`),
  getProductReviews: (productId: string) =>
    request<Array<{ rating: number }>>(`v1/reviews/product/${productId}`),
  getAnalyticsOverview: () => request<AnalyticsOverview>('v1/analytics/overview'),
  quoteShipping: (coordinates: { latitude: number; longitude: number }) =>
    request<{ distanceKm: number; fee: number }>('v1/shipping/quote', {
      method: 'POST',
      body: JSON.stringify(coordinates),
    }),
  sandboxPayment: (payload: {
    amount: number;
    method: string;
    currency: string;
  }) =>
    request<{ requestId: string; status: string; redirectUrl?: string }>(
      'v1/payments/sandbox',
      {
      method: 'POST',
      body: JSON.stringify(payload),
      },
    ),
};

