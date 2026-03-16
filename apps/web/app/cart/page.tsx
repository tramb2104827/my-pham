'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store/cart-store';
import { CartItem } from '@/components/cart/CartItem';
import { ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const subtotal = getTotal();
  const shippingFee = 30000; // Tạm thời cố định, sẽ tính từ API
  const total = subtotal + shippingFee;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-blush-300" />
        <h1 className="mt-4 font-display text-3xl text-cocoa">Giỏ hàng trống</h1>
        <p className="mt-2 text-cocoa/70">Hãy thêm sản phẩm vào giỏ hàng của bạn</p>
        <Link
          href="/catalog"
          className="mt-6 inline-block rounded-full bg-blush-500 px-6 py-3 text-white"
        >
          Xem sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-cocoa">Giỏ hàng</h1>
          <p className="text-sm text-cocoa/70">
            {items.length} sản phẩm trong giỏ hàng
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-cocoa/60 hover:text-cocoa"
        >
          Xóa tất cả
        </button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="space-y-4 rounded-3xl border border-blush-100 bg-white/90 p-6 shadow-sm">
          {items.map((item) => (
            <CartItem key={`${item.productId}-${item.variantId ?? ''}`} item={item} />
          ))}
        </div>
        <div className="space-y-4 rounded-3xl border border-blush-100 bg-white/90 p-6 shadow-sm">
          <h2 className="font-display text-xl text-cocoa">Tóm tắt đơn hàng</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-cocoa/70">
              <span>Tạm tính</span>
              <span>{subtotal.toLocaleString('vi-VN')}₫</span>
            </div>
            <div className="flex justify-between text-cocoa/70">
              <span>Phí vận chuyển</span>
              <span>{shippingFee.toLocaleString('vi-VN')}₫</span>
            </div>
            <div className="border-t border-blush-100 pt-2">
              <div className="flex justify-between font-semibold text-cocoa">
                <span>Tổng cộng</span>
                <span className="text-xl">{total.toLocaleString('vi-VN')}₫</span>
              </div>
            </div>
          </div>
          <Link
            href="/checkout"
            className="block w-full rounded-full bg-blush-500 py-3 text-center text-white"
          >
            Tiếp tục thanh toán
          </Link>
          <Link
            href="/catalog"
            className="block w-full rounded-full border border-blush-200 py-3 text-center text-cocoa"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    </div>
  );
}

