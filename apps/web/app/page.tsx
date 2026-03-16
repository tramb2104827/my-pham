import { CategoryGrid } from '../components/home/CategoryGrid';
import { FlashSaleRail } from '../components/home/FlashSaleRail';
import { HeroCarousel } from '../components/hero/HeroCarousel';
import { ProductCard } from '../components/products/ProductCard';
import { getHomeData } from '../lib/server/home-data';
import { ClientSections } from '../components/home/ClientSections';

export default async function Home() {
  const { banners, categories, campaigns, featured } = await getHomeData();
  const flashSale = campaigns?.[0];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
      <HeroCarousel banners={banners} />
      <CategoryGrid categories={categories} />
      {flashSale && <FlashSaleRail campaign={{ ...flashSale, products: featured }} />}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-blush-400">
              Yêu thích
            </p>
            <h2 className="font-display text-2xl text-cocoa">Best Seller</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featured?.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
      <ClientSections campaigns={campaigns ?? []} />
    </div>
  );
}
