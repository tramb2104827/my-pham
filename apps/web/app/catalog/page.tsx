import { ProductFilters } from '@/components/products/ProductFilters';
import { ProductCard } from '@/components/products/ProductCard';
import { api } from '@/lib/api';
import { Product } from '@/types/catalog';

export default async function CatalogPage() {
  const [categories, brands, productsResponse] = await Promise.all([
    api.getCategories().catch(() => []),
    api.getBrands().catch(() => []),
    api
      .getFeaturedProducts()
      .then((res) => res?.data ?? [])
      .catch(() => []),
  ]);

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[320px_1fr]">
      <ProductFilters categories={categories} brands={brands} />
      <div className="space-y-4">
        <div>
          <h1 className="font-display text-3xl text-cocoa">Danh mục sản phẩm</h1>
          <p className="text-sm text-cocoa/70">
            Tùy chỉnh lọc theo nhu cầu da, thương hiệu hoặc tags chuyên sâu.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {productsResponse.map((product: Product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

