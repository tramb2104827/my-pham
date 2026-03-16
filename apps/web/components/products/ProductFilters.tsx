'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

export function ProductFilters({
  categories,
  brands,
}: {
  categories: Array<{ name: string; slug: string }>;
  brands: Array<{ name: string; slug: string }>;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const setFilter = (key: string, value: string) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams?.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.replace(`/catalog?${params.toString()}`);
    });
  };

  return (
    <div className="space-y-4 rounded-3xl border border-blush-100 bg-white/90 p-6">
      <div>
        <p className="text-xs uppercase tracking-widest text-blush-400">Danh mục</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.slug}
              className={`rounded-full border px-4 py-2 text-sm ${
                searchParams?.get('category') === category.slug
                  ? 'border-blush-400 bg-blush-100 text-blush-600'
                  : 'border-blush-100 text-cocoa/70'
              }`}
              onClick={() => setFilter('category', category.slug)}
              disabled={isPending}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-blush-400">Thương hiệu</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand.slug}
              className={`rounded-full border px-4 py-2 text-sm ${
                searchParams?.get('brand') === brand.slug
                  ? 'border-blush-400 bg-blush-100 text-blush-600'
                  : 'border-blush-100 text-cocoa/70'
              }`}
              onClick={() => setFilter('brand', brand.slug)}
              disabled={isPending}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

