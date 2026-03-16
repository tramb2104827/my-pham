import Link from 'next/link';
import { Category } from '@/types/catalog';

type CategoryGridProps = {
  categories: Category[];
};

export function CategoryGrid({ categories }: CategoryGridProps) {
  if (!categories?.length) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-blush-400">
            Danh mục
          </p>
          <h2 className="font-display text-2xl text-cocoa">Góc làm đẹp</h2>
        </div>
        <Link href="/catalog" className="text-sm text-blush-500 hover:text-blush-400">
          Xem tất cả
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((category) => (
          <Link
            href={`/catalog?category=${category.slug}`}
            key={category.slug}
            className="rounded-2xl border border-blush-100 bg-white/80 p-4 shadow-sm hover:shadow-pastel transition"
          >
            <p className="font-semibold text-cocoa">{category.name}</p>
            <p className="text-sm text-cocoa/60">20+ sản phẩm</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

