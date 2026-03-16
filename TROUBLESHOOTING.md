# Troubleshooting Guide

## Lỗi thường gặp và cách sửa

### 1. "module is not defined" trong next.config.js

**Nguyên nhân:** File `next.config.js` dùng CommonJS (`module.exports`) nhưng `package.json` có `"type": "module"`.

**Cách sửa:**
- ✅ Đã đổi `next.config.js` → `next.config.cjs`
- Nếu vẫn lỗi, xóa file `.next` và rebuild:
```bash
rm -rf apps/web/.next
pnpm --filter web build
```

### 2. API server crash hoặc không khởi động

**Kiểm tra:**

1. **Port đã được sử dụng:**
```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <pid> /F

# Linux/Mac
lsof -ti:4000 | xargs kill -9
```

2. **Thiếu biến môi trường:**
- Tạo file `apps/api/.env` từ `apps/api/.env.example`
- Đảm bảo có `MONGO_URI` và `JWT_SECRET`

3. **MongoDB connection failed:**
- Kiểm tra `MONGO_URI` đúng format
- Whitelist IP trong MongoDB Atlas (hoặc dùng `0.0.0.0/0` cho dev)
- Test connection:
```bash
# Test với mongosh hoặc MongoDB Compass
mongosh "mongodb+srv://..."
```

4. **Thiếu dependencies:**
```bash
pnpm install
```

5. **Xem log chi tiết:**
```bash
# Chạy API với log đầy đủ
pnpm --filter api start:dev

# Hoặc check terminal output
```

### 3. Frontend không kết nối được API

**Kiểm tra:**
- `NEXT_PUBLIC_API_URL` trong `apps/web/.env` đúng chưa
- API server đã chạy chưa (http://localhost:4000)
- CORS đã cấu hình đúng chưa (check `CORS_ORIGINS` trong API .env)

### 4. Mapbox không hiển thị

**Kiểm tra:**
- `NEXT_PUBLIC_MAPBOX_TOKEN` trong `apps/web/.env`
- Token có quyền truy cập đúng không
- Console có lỗi gì không (F12 → Console)

### 5. Build errors

**TypeScript errors:**
```bash
pnpm --filter web check-types
pnpm --filter api build
```

**Lint errors:**
```bash
pnpm lint
```

### 6. Database seed không chạy

```bash
# Đảm bảo có .env với MONGO_URI
cd apps/api
pnpm seed

# Hoặc
npx ts-node -r tsconfig-paths/register src/database/seed.ts
```

### 7. Module not found errors

```bash
# Reinstall dependencies
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
```

### 8. Port conflicts

**Frontend (3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <pid> /F
```

**Backend (4000):**
```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <pid> /F
```

Hoặc đổi port trong:
- `apps/web/package.json`: `"dev": "next dev --port 3001"`
- `apps/api/.env`: `PORT=4001`

## Logs và Debug

### API Logs
API server sẽ log:
- ✅ MongoDB connection status
- ✅ Server start với port
- ✅ Environment variables status
- ❌ Errors với stack trace

### Frontend Logs
Check browser console (F12) và terminal khi chạy `pnpm dev`.

## Cần hỗ trợ?

1. Check logs trong terminal
2. Check browser console (F12)
3. Verify `.env` files đã đúng
4. Verify MongoDB connection
5. Verify ports không bị chiếm



