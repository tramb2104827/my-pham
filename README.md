# Website Bán Mỹ Phẩm

Website bán mỹ phẩm với Next.js (frontend) và NestJS (backend), MongoDB Atlas, tích hợp Mapbox và payment gateway.

## 🚀 Công nghệ

- **Frontend**: Next.js 16, React 19, Tailwind CSS, TypeScript
- **Backend**: NestJS 11, MongoDB (Mongoose), JWT Auth
- **Database**: MongoDB Atlas
- **Maps**: Mapbox GL
- **State Management**: Zustand, React Query
- **UI Components**: Headless UI, Lucide Icons

## 📋 Yêu cầu

- Node.js >= 18
- pnpm >= 9
- MongoDB Atlas account (hoặc local MongoDB)

## 🛠️ Cài đặt

1. **Clone và cài đặt dependencies:**
```bash
pnpm install
```

2. **Cấu hình environment variables:**

Tạo file `apps/api/.env`:
```env
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/mypham
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
PORT=4000
MAPBOX_TOKEN=pk.your_mapbox_token
PAYMENT_SANDBOX_URL=https://test-payment.momo.vn/v2/gateway/api
SENTRY_DSN=
```

Tạo file `apps/web/.env`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_mapbox_token
SENTRY_DSN=
```

3. **Seed database (tùy chọn):**
```bash
pnpm --filter api seed
```

## 🎯 Chạy ứng dụng

**Development mode (cả frontend và backend):**
```bash
pnpm dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000

**Chạy riêng từng app:**
```bash
# Chỉ frontend
pnpm --filter web dev

# Chỉ backend
pnpm --filter api start:dev
```

## 📁 Cấu trúc dự án

```
.
├── apps/
│   ├── api/          # NestJS backend
│   │   ├── src/
│   │   │   ├── auth/         # Authentication
│   │   │   ├── products/     # Product management
│   │   │   ├── orders/       # Order processing
│   │   │   ├── campaigns/    # Flash sale campaigns
│   │   │   ├── reviews/      # Product reviews
│   │   │   ├── shipping/     # Shipping calculation
│   │   │   ├── payments/     # Payment gateway
│   │   │   └── analytics/    # Dashboard analytics
│   │   └── .env
│   └── web/          # Next.js frontend
│       ├── app/               # Next.js App Router
│       ├── components/        # React components
│       ├── lib/               # Utilities & API client
│       └── .env
└── packages/          # Shared packages
```

## 🔐 Authentication

- **Register**: `POST /v1/auth/register`
- **Login**: `POST /v1/auth/login`
- **Get Profile**: `GET /v1/users/me` (requires JWT)

## 👤 Roles

- `USER`: Người dùng thường
- `ADMIN`: Quản trị viên (có thể CRUD sản phẩm)
- `SUPERADMIN`: Siêu quản trị

## 🛍️ API Endpoints chính

### Products
- `GET /v1/products` - Danh sách sản phẩm (có filter)
- `GET /v1/products/:slug` - Chi tiết sản phẩm
- `POST /v1/products` - Tạo sản phẩm (Admin/SuperAdmin)
- `PUT /v1/products/:id` - Cập nhật sản phẩm (Admin/SuperAdmin)
- `DELETE /v1/products/:id` - Xóa sản phẩm (Admin/SuperAdmin)

### Orders
- `POST /v1/orders` - Tạo đơn hàng
- `GET /v1/orders` - Lịch sử đơn hàng (user) / Tất cả đơn (admin)

### Campaigns
- `GET /v1/campaigns/active` - Danh sách campaign đang hoạt động

### Shipping
- `POST /v1/shipping/quote` - Tính phí vận chuyển

### Payments
- `POST /v1/payments/sandbox` - Tạo payment intent (sandbox)

## 🎨 Features

- ✅ Trang chủ với banner, categories, flash sale
- ✅ Danh mục sản phẩm với filter
- ✅ Chi tiết sản phẩm với reviews
- ✅ Giỏ hàng & checkout
- ✅ Định vị giao hàng (Mapbox)
- ✅ Thanh toán (MoMo/ZaloPay sandbox)
- ✅ Admin dashboard (quản lý sản phẩm, campaigns, analytics)
- ✅ Flash sale với countdown
- ✅ Product reviews (chỉ user đã mua)

## 🐛 Troubleshooting

**Lỗi "Module not found":**
```bash
pnpm install
```

**Lỗi MongoDB connection:**
- Kiểm tra `MONGO_URI` trong `apps/api/.env`
- Đảm bảo IP whitelist trong MongoDB Atlas

**Lỗi Mapbox:**
- Lấy token tại https://account.mapbox.com/
- Thêm vào `NEXT_PUBLIC_MAPBOX_TOKEN` trong `apps/web/.env`

**Port đã được sử dụng:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <pid> /F
```

## 📝 License

Private project
