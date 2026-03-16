import { Banner, Category, Product } from '@/types/catalog';

export const mockBanners: Banner[] = [
  {
    title: 'Flash Sale Serum Dưỡng Ẩm',
    subtitle: 'Giảm đến 40% cho top serum bán chạy',
    ctaLabel: 'Mua ngay',
    ctaLink: '/catalog?tag=serum',
    desktopImage: '/hero-serum.png',
  },
];

export const mockCategories: Category[] = [
  { name: 'Sữa rửa mặt', slug: 'sua-rua-mat' },
  { name: 'Serum', slug: 'serum' },
  { name: 'Kem dưỡng', slug: 'kem-duong' },
  { name: 'Son', slug: 'son' },
  { name: 'Mask', slug: 'mask' },
];

export const mockProducts: Product[] = Array.from({ length: 8 }).map((_, index) => ({
  _id: `mock-${index}`,
  name: `Sản phẩm pastel #${index + 1}`,
  slug: `san-pham-${index + 1}`,
  heroImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
  gallery: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400'],
  pricing: {
    basePrice: 320000,
    finalPrice: 249000,
  },
  avgRating: 4.8,
  reviewCount: 42,
}));

