'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store/cart-store';
import { PaymentSandbox } from '@/components/checkout/PaymentSandbox';
import { ShippingEstimator } from '@/components/maps/ShippingEstimator';
import { ArrowLeft } from 'lucide-react';

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  const [shippingFee, setShippingFee] = useState(30000);

  const subtotal = getTotal();
  const total = subtotal + shippingFee;

  const addresses = [
    { _id: '1', label: 'Nhà riêng', street: '12 Hoa Mai, Phú Nhuận', city: 'TP.HCM' },
    { _id: '2', label: 'Văn phòng', street: '123 Nguyễn Huệ, Q1', city: 'TP.HCM' },
  ];

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-cocoa">Giỏ hàng trống</h1>
        <p className="mt-2 text-cocoa/70">Vui lòng thêm sản phẩm vào giỏ hàng</p>
        <Link
          href="/catalog"
          className="mt-6 inline-block rounded-full bg-blush-500 px-6 py-3 text-white"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-sm text-cocoa/70 hover:text-cocoa"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại giỏ hàng
      </Link>
      <h1 className="font-display text-3xl text-cocoa">Thanh toán</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-blush-100 bg-white/90 p-6">
            <h2 className="font-display text-xl text-cocoa">Chọn địa chỉ giao hàng</h2>
            <div className="mt-4 space-y-3">
              {addresses.map((address) => (
                <label
                  key={address._id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
                    selectedAddress === address._id
                      ? 'border-blush-400 bg-blush-50'
                      : 'border-blush-100 hover:bg-blush-50/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="address"
                    value={address._id}
                    checked={selectedAddress === address._id}
                    onChange={(e) => setSelectedAddress(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-cocoa">{address.label}</p>
                    <p className="text-sm text-cocoa/70">
                      {address.street}, {address.city}
                    </p>
                  </div>
                </label>
              ))}
              <button className="w-full rounded-full border border-blush-200 py-3 text-cocoa">
                + Thêm địa chỉ mới
              </button>
            </div>
          </div>
          <ShippingEstimator />
          <div className="rounded-3xl border border-blush-100 bg-white/90 p-6">
            <h2 className="font-display text-xl text-cocoa">Phương thức thanh toán</h2>
            <div className="mt-4">
              <PaymentSandbox />
            </div>
          </div>
        </div>
        <div className="space-y-4 rounded-3xl border border-blush-100 bg-white/90 p-6">
          <h2 className="font-display text-xl text-cocoa">Tóm tắt đơn hàng</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-cocoa/70">
              <span>Tạm tính ({items.length} sản phẩm)</span>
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
          <button
            disabled={!selectedAddress}
            className="w-full rounded-full bg-blush-500 py-3 text-white disabled:opacity-50"
          >
            Đặt hàng
          </button>
        </div>
      </div>
    </div>
  );
}
