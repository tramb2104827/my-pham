'use client';

import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart-store';
import { Product } from '@/types/catalog';

type AddToCartButtonProps = {
  product: Product;
  className?: string;
};

export function AddToCartButton({ product, className }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCartStore();

  const handleAdd = () => {
    addItem({
      productId: product._id,
      productName: product.name,
      productImage: product.gallery?.[0] || product.heroImage,
      price: product.pricing?.finalPrice ?? product.pricing?.basePrice ?? 0,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAdd}
      className={`flex items-center justify-center gap-2 rounded-full bg-cocoa py-3 text-white transition-all hover:bg-cocoa/90 ${
        added ? 'bg-green-500' : ''
      } ${className ?? 'w-full'}`}
    >
      {added ? (
        <>
          <Check className="h-5 w-5" />
          Đã thêm
        </>
      ) : (
        <>
          <ShoppingCart className="h-5 w-5" />
          Thêm vào giỏ
        </>
      )}
    </button>
  );
}



