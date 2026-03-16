'use client';

import Link from 'next/link';
import { ShoppingCart, User, Search } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';

export function Header() {
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <header className="sticky top-0 z-50 border-b border-blush-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-display text-2xl font-bold text-cocoa">
          My Phẩm
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/catalog" className="text-sm text-cocoa/70 hover:text-cocoa">
            Sản phẩm
          </Link>
          <Link href="/catalog?category=serum" className="text-sm text-cocoa/70 hover:text-cocoa">
            Serum
          </Link>
          <Link href="/catalog?category=mask" className="text-sm text-cocoa/70 hover:text-cocoa">
            Mask
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <button className="rounded-full p-2 text-cocoa/70 hover:bg-blush-50">
            <Search className="h-5 w-5" />
          </button>
          <Link
            href="/cart"
            className="relative rounded-full p-2 text-cocoa/70 hover:bg-blush-50"
          >
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blush-500 text-xs font-semibold text-white">
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            className="rounded-full p-2 text-cocoa/70 hover:bg-blush-50"
          >
            <User className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}



