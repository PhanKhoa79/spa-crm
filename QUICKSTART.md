# 🚀 Quick Start Guide

## Bắt đầu ngay lập tức

### 1️⃣ Khởi động Database & Services

```bash
cd d:\Ecommerce\ecommerce-monorepo
docker-compose up -d
```

Chờ khoảng 30 giây để các services khởi động hoàn toàn.

### 2️⃣ Khởi tạo Database với Prisma

```bash
# Generate Prisma Client
npx prisma generate --schema=apps/api/prisma/schema.prisma

# Tạo database structure
npx prisma db push --schema=apps/api/prisma/schema.prisma
```

### 3️⃣ Chạy Backend API

```bash
npx nx serve api
```

✅ API: http://localhost:3333

### 4️⃣ Chạy User Frontend (Next.js) - Terminal mới

```bash
npx nx serve user-web
```

✅ User Web: http://localhost:4000

### 5️⃣ Chạy Admin Dashboard - Terminal mới

```bash
npx nx serve admin-web
```

✅ Admin: http://localhost:4200

---

## 🎯 Hoặc chạy tất cả cùng lúc:

```bash
npx nx run-many --target=serve --projects=api,user-web,admin-web --parallel=3
```

---

## 🗄️ Access Services

| Service         | URL                   | Credentials                |
| --------------- | --------------------- | -------------------------- |
| Backend API     | http://localhost:3333 | -                          |
| User Web        | http://localhost:4000 | -                          |
| Admin Dashboard | http://localhost:4200 | -                          |
| MongoDB         | localhost:27017       | admin / admin123           |
| Redis           | localhost:6379        | redis123                   |
| MinIO Console   | http://localhost:9001 | minioadmin / minioadmin123 |
| Redis Commander | http://localhost:8081 | -                          |

---

## 📝 Prisma Commands

```bash
# Mở Prisma Studio (Database GUI)
npx prisma studio --schema=apps/api/prisma/schema.prisma

# Reset database
npx prisma db push --schema=apps/api/prisma/schema.prisma --force-reset

# Generate Prisma Client sau khi thay đổi schema
npx prisma generate --schema=apps/api/prisma/schema.prisma
```

---

## 🛠️ Development Commands

```bash
# Build specific app
npx nx build api
npx nx build user-web
npx nx build admin-web

# Lint code
npx nx lint api
npx nx lint user-web
npx nx lint admin-web

# View project graph
npx nx graph
```

---

## 🎨 Thêm shadcn/ui Components

### User Web (Next.js):

```bash
cd apps/user-web
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add form
npx shadcn@latest add dialog
```

### Admin Web (React):

```bash
cd apps/admin-web
npx shadcn@latest add button
npx shadcn@latest add data-table
npx shadcn@latest add dialog
npx shadcn@latest add form
```

---

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f mongodb
docker-compose logs -f redis
docker-compose logs -f minio

# Restart services
docker-compose restart

# Remove all data (careful!)
docker-compose down -v
```

---

## 🔥 Next Steps - Backend Development

1. **Authentication Module**

   - Implement JWT authentication
   - Add user registration/login
   - Protect routes with guards

2. **Product Module**

   - CRUD operations
   - Image upload to MinIO
   - Search & filtering

3. **Order Module**

   - Create orders
   - Stripe payment integration
   - Order status updates

4. **Cart Module**
   - Add/remove items
   - Update quantities
   - Cart persistence

---

## 🎨 Next Steps - Frontend User

1. **Home Page**

   - Product carousel
   - Featured products
   - Categories grid

2. **Product Pages**

   - Product listing with filters
   - Product detail page
   - Reviews & ratings

3. **Shopping Cart**

   - Cart page
   - Add/remove items
   - Quantity management

4. **Checkout Flow**
   - Shipping information
   - Payment integration
   - Order confirmation

---

## 📊 Next Steps - Frontend Admin

1. **Dashboard**

   - Sales charts
   - Order statistics
   - Recent activities

2. **Product Management**

   - Product list with table
   - Create/edit products
   - Image upload
   - Stock management

3. **Order Management**

   - Order list
   - Order details
   - Status updates
   - Invoice generation

4. **User Management**
   - User list
   - User details
   - Role management

---

## ❓ Troubleshooting

### Port đã được sử dụng?

```bash
# Windows: Kill process trên port
npx kill-port 3333
npx kill-port 4000
npx kill-port 4200
```

### Docker services không chạy?

```bash
# Restart Docker Desktop
# Hoặc restart services
docker-compose down
docker-compose up -d
```

### Prisma lỗi?

```bash
# Xóa và generate lại
rm -rf node_modules/.prisma
npx prisma generate --schema=apps/api/prisma/schema.prisma
```

---

**Happy Coding! 🚀**
