import Image from 'next/image';
import { notFound } from 'next/navigation';
import { RatingBreakdown } from '@/components/reviews/RatingBreakdown';
import { AddToCartButton } from '@/components/products/AddToCartButton';
import { api } from '@/lib/api';
import { Product } from '@/types/catalog';

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = (await api.getProductDetail(params.slug).catch(() => null)) as Product | null;
  if (!product) {
    notFound();
  }
  const reviews = await api
    .getProductReviews(product._id)
    .catch(() => []) as Array<{ rating: number }>;

  const totalReviews = reviews.length;
  const average =
    totalReviews > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
      : product.avgRating ?? 0;
  const distribution = reviews.reduce<Record<number, number>>((acc, review) => {
    acc[review.rating] = (acc[review.rating] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <div className="relative h-[480px] overflow-hidden rounded-3xl bg-white/80 shadow-sm">
          {(product.gallery?.[0] || product.heroImage) && (
            <Image
              src={product.gallery?.[0] ?? product.heroImage ?? ''}
              alt={product.name}
              fill
              className="object-contain"
            />
          )}
        </div>
        <div className="rounded-3xl border border-blush-100 bg-white/90 p-6">
          <h1 className="font-display text-3xl text-cocoa">{product.name}</h1>
          <p className="mt-2 text-sm text-cocoa/70">{product.description}</p>
          <div className="mt-6 flex items-end gap-4">
            <p className="text-3xl font-bold text-cocoa">
              {product.pricing?.finalPrice?.toLocaleString('vi-VN')}₫
            </p>
            {product.pricing?.basePrice !== product.pricing?.finalPrice && (
              <p className="text-sm text-cocoa/60 line-through">
                {product.pricing?.basePrice?.toLocaleString('vi-VN')}₫
              </p>
            )}
          </div>
          <AddToCartButton product={product} />
        </div>
      </div>
      <div className="space-y-6">
        <RatingBreakdown
          average={average}
          total={totalReviews}
          distribution={distribution}
        />
        <div className="rounded-3xl border border-blush-100 bg-white/90 p-6">
          <h3 className="font-semibold text-cocoa">Thông tin</h3>
          <ul className="mt-3 space-y-2 text-sm text-cocoa/70">
            <li>Mã SKU: {product.sku}</li>
            <li>Thương hiệu: {product.brand?.name ?? 'Đang cập nhật'}</li>
            <li>
              Danh mục: {product.categories?.map((category) => category.name).join(', ')}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

