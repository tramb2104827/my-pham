'use client';

import Image from 'next/image';
import { X, Plus, Minus } from 'lucide-react';
import { useCartStore, CartItem as CartItemType } from '@/lib/store/cart-store';

type CartItemProps = {
  item: CartItemType;
};

export function CartItem({ item }: CartItemProps) {
  const { removeItem, updateQuantity } = useCartStore();

  return (
    <div className="flex items-center gap-4 border-b border-blush-50 pb-4">
      {item.productImage && (
        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-blush-50">
          <Image
            src={item.productImage}
            alt={item.productName}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="flex-1">
        <h3 className="font-semibold text-cocoa">{item.productName}</h3>
        <p className="text-sm text-cocoa/60">
          {(item.price * item.quantity).toLocaleString('vi-VN')}₫
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
          className="rounded-full p-1 hover:bg-blush-50"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-8 text-center text-cocoa">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
          className="rounded-full p-1 hover:bg-blush-50"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <button
        onClick={() => removeItem(item.productId, item.variantId)}
        className="rounded-full p-2 text-cocoa/60 hover:bg-blush-50 hover:text-cocoa"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}



