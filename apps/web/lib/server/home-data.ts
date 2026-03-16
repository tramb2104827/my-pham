import { api } from '../api';
import { mockBanners, mockCategories, mockProducts } from '../mock-data';
import { Banner, Campaign, Category, Product } from '@/types/catalog';

export async function getHomeData(): Promise<{
  banners: Banner[];
  categories: Category[];
  campaigns: Campaign[];
  featured: Product[];
}> {
  try {
    const [banners, categories, campaigns, featured] = await Promise.all([
      api.getHeroBanners(),
      api.getCategories(),
      api.getFlashSaleCampaigns(),
      api.getFeaturedProducts(),
    ]);
    return {
      banners: banners as Banner[],
      categories: categories as Category[],
      campaigns: campaigns as Campaign[],
      featured: (featured?.data ?? []) as Product[],
    };
  } catch (error) {
    console.warn('Falling back to mock home data', error);
    return {
      banners: mockBanners,
      categories: mockCategories,
      campaigns: [],
      featured: mockProducts,
    };
  }
}

