import { Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/catalog';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const price = product.pricing ?? { basePrice: 0, finalPrice: 0 };
  const discount =
    price.basePrice && price.finalPrice
      ? Math.round(((price.basePrice - price.finalPrice) / price.basePrice) * 100)
      : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-3xl border border-blush-100 bg-white/90 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-pastel"
    >
      <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-blush-50">
        {(product.gallery?.[0] || product.heroImage) && (
          <Image
            src={product.gallery?.[0] ?? product.heroImage ?? ''}
            alt={product.name}
            fill
            className="object-contain"
          />
        )}
      </div>
      <div className="mt-4 flex-1 space-y-2">
        <h3 className="font-semibold text-cocoa line-clamp-2">{product.name}</h3>
        <div className="flex items-center gap-1 text-sm text-yellow-500">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span>{product?.avgRating ?? 4.9}</span>
        </div>
        <div>
          <p className="text-lg font-bold text-cocoa">
            {price.finalPrice.toLocaleString('vi-VN')}₫
          </p>
          {discount > 0 && (
            <p className="text-sm text-cocoa/50 line-through">
              {price.basePrice.toLocaleString('vi-VN')}₫
            </p>
          )}
        </div>
        {discount > 0 && (
          <span className="inline-flex w-fit rounded-full bg-blush-100 px-3 py-1 text-xs text-blush-500">
            -{discount}%
          </span>
        )}
      </div>
    </Link>
  );
}

