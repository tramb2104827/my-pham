'use client';

import { useState } from 'react';
import { User, MapPin, Package, Heart } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'addresses' | 'orders' | 'wishlist'>('profile');

  // Mock data - sẽ thay bằng API call khi có auth
  const profile = {
    name: 'Nguyễn Thảo Linh',
    email: 'linh.rosie@example.com',
    phone: '+84 901 234 567',
  };

  const addresses = [
    {
      _id: '1',
      label: 'Nhà riêng',
      street: '12 Hoa Mai, Phú Nhuận',
      city: 'TP.HCM',
      phone: '0901234567',
      isDefault: true,
    },
  ];

  const orders = [
    { _id: '1', code: 'RG-10001', status: 'Đang giao', total: 420000, createdAt: '2024-01-15' },
    { _id: '2', code: 'RG-10000', status: 'Hoàn thành', total: 890000, createdAt: '2024-01-10' },
  ];

  const tabs = [
    { id: 'profile' as const, label: 'Thông tin', icon: User },
    { id: 'addresses' as const, label: 'Địa chỉ', icon: MapPin },
    { id: 'orders' as const, label: 'Đơn hàng', icon: Package },
    { id: 'wishlist' as const, label: 'Yêu thích', icon: Heart },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <div>
        <h1 className="font-display text-3xl text-cocoa">Tài khoản của tôi</h1>
        <p className="text-sm text-cocoa/70">Quản lý thông tin cá nhân và đơn hàng</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <div className="space-y-2 rounded-3xl border border-blush-100 bg-white/90 p-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blush-100 text-cocoa'
                    : 'text-cocoa/70 hover:bg-blush-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <div className="rounded-3xl border border-blush-100 bg-white/90 p-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-cocoa">Thông tin cá nhân</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-cocoa/70">Họ tên</label>
                  <input
                    type="text"
                    defaultValue={profile.name}
                    className="mt-1 w-full rounded-2xl border border-blush-100 bg-blush-50 px-4 py-3"
                  />
                </div>
                <div>
                  <label className="text-sm text-cocoa/70">Email</label>
                  <input
                    type="email"
                    defaultValue={profile.email}
                    className="mt-1 w-full rounded-2xl border border-blush-100 bg-blush-50 px-4 py-3"
                  />
                </div>
                <div>
                  <label className="text-sm text-cocoa/70">Số điện thoại</label>
                  <input
                    type="tel"
                    defaultValue={profile.phone}
                    className="mt-1 w-full rounded-2xl border border-blush-100 bg-blush-50 px-4 py-3"
                  />
                </div>
                <button className="rounded-full bg-blush-500 px-6 py-3 text-white">
                  Lưu thay đổi
                </button>
              </div>
            </div>
          )}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-cocoa">Địa chỉ nhận hàng</h2>
                <button className="rounded-full bg-blush-500 px-4 py-2 text-sm text-white">
                  + Thêm địa chỉ
                </button>
              </div>
              <div className="space-y-3">
                {addresses.map((address) => (
                  <div
                    key={address._id}
                    className="rounded-2xl border border-blush-100 bg-blush-50 p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-cocoa">{address.label}</p>
                          {address.isDefault && (
                            <span className="rounded-full bg-blush-200 px-2 py-0.5 text-xs text-blush-600">
                              Mặc định
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-cocoa/70">
                          {address.street}, {address.city}
                        </p>
                        <p className="text-sm text-cocoa/70">{address.phone}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="text-sm text-cocoa/60 hover:text-cocoa">Sửa</button>
                        <button className="text-sm text-red-500 hover:text-red-600">Xóa</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-cocoa">Đơn hàng gần đây</h2>
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order._id}
                    className="flex items-center justify-between rounded-2xl border border-blush-100 bg-blush-50 p-4"
                  >
                    <div>
                      <p className="font-semibold text-cocoa">{order.code}</p>
                      <p className="text-sm text-cocoa/60">
                        {new Date(order.createdAt).toLocaleDateString('vi-VN')} • {order.status}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-cocoa">
                        {order.total.toLocaleString('vi-VN')}₫
                      </p>
                      <button className="mt-1 text-sm text-blush-500 hover:text-blush-600">
                        Chi tiết
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl text-cocoa">Sản phẩm yêu thích</h2>
              <p className="text-cocoa/70">Chưa có sản phẩm yêu thích</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
