# 🏗️ Kiến Trúc Chi Tiết Ecommerce Monorepo

## 📐 Tổng Quan Kiến Trúc

```
┌─────────────────────────────────────────────────────────────┐
│                       User Browser                          │
│  ┌──────────────────┐         ┌──────────────────┐         │
│  │   User Web       │         │   Admin Web      │         │
│  │   (Next.js)      │         │   (React+Vite)   │         │
│  │   Port: 4000     │         │   Port: 4200     │         │
│  └────────┬─────────┘         └────────┬─────────┘         │
└───────────┼──────────────────────────┼─────────────────────┘
            │                          │
            │    HTTP/REST API         │
            └──────────┬───────────────┘
                       │
            ┌──────────▼─────────┐
            │    NestJS API      │
            │   Port: 3333       │
            │                    │
            │  ┌──────────────┐  │
            │  │ Auth Module  │  │
            │  │ JWT + Guards │  │
            │  └──────────────┘  │
            │                    │
            │  ┌──────────────┐  │
            │  │Product Module│  │
            │  └──────────────┘  │
            │                    │
            │  ┌──────────────┐  │
            │  │ Order Module │  │
            │  └──────────────┘  │
            │                    │
            │  ┌──────────────┐  │
            │  │ Cart Module  │  │
            │  └──────────────┘  │
            └──────┬──┬───┬──────┘
                   │  │   │
       ┌───────────┘  │   └──────────┐
       │              │              │
   ┌───▼────┐    ┌───▼────┐    ┌───▼────┐
   │MongoDB │    │ Redis  │    │ MinIO  │
   │:27017  │    │ :6379  │    │ :9000  │
   └────────┘    └────────┘    └────────┘
```

## 🎯 Tech Stack Chi Tiết

### Backend (NestJS API)

#### Core Framework

- **NestJS 11**: Modern, scalable Node.js framework
- **TypeScript**: Strongly typed
- **Express**: HTTP server (default trong NestJS)

#### Database & ORM

- **Prisma**: Next-generation ORM
  - Type-safe database client
  - Auto-generated types
  - Migration management
- **MongoDB**: NoSQL document database
  - Flexible schema
  - Scalable
  - Good for ecommerce data

#### Caching & Session

- **Redis**: In-memory data store
  - Session management
  - Rate limiting
  - Query result caching
  - Real-time features
- **ioredis**: Redis client for Node.js

#### Storage

- **MinIO**: S3-compatible object storage
  - Product images
  - User avatars
  - Order documents
  - Local development friendly

#### Payment

- **Stripe**: Payment processing
  - Credit card payments
  - Webhook integration
  - Subscription management

#### Security & Validation

- **bcrypt**: Password hashing
- **class-validator**: DTO validation
- **class-transformer**: DTO transformation
- **@nestjs/throttler**: Rate limiting
- **JWT**: Authentication tokens

#### Configuration

- **@nestjs/config**: Environment variables
- **dotenv**: Load .env files

---

### Frontend User (Next.js)

#### Framework & Routing

- **Next.js 14+**: React framework
  - App Router (latest routing system)
  - Server Components
  - API Routes
  - Image Optimization
  - SEO friendly

#### Styling

- **TailwindCSS**: Utility-first CSS
  - Responsive design
  - Dark mode support
  - Custom theme
- **shadcn/ui**: Beautiful component library
  - Built on Radix UI
  - Accessible
  - Customizable
  - Copy-paste components

#### State Management

- **Zustand**: Lightweight state management
  - Simple API
  - No boilerplate
  - TypeScript support
  - DevTools integration

#### Data Fetching & Caching

- **TanStack Query (React Query)**:
  - Server state management
  - Automatic caching
  - Background refetching
  - Optimistic updates
  - Infinite scrolling

#### Forms & Validation

- **React Hook Form**: Form management
  - Minimal re-renders
  - Easy validation
  - TypeScript support
- **Zod**: Schema validation
  - Type-safe
  - Composable
  - Runtime validation
- **@hookform/resolvers**: Connect RHF with Zod

#### Features User Web Cần Có

1. **Home Page**

   - Hero section
   - Featured products
   - Categories
   - Sale banners

2. **Product Pages**

   - Product grid with filters
   - Product detail
   - Image gallery
   - Reviews & ratings
   - Related products

3. **Shopping Cart**

   - Cart sidebar
   - Quantity management
   - Price calculation
   - Coupon codes

4. **Checkout**

   - Shipping info form
   - Payment method selection
   - Order review
   - Stripe integration

5. **User Account**
   - Login/Register
   - Profile management
   - Order history
   - Wishlist

---

### Frontend Admin (React + Vite)

#### Framework & Build Tool

- **React 18**: UI library
  - Hooks
  - Suspense
  - Concurrent features
- **Vite**: Fast build tool
  - Lightning fast HMR
  - Optimized builds
  - Plugin ecosystem

#### Styling

- **TailwindCSS**: Same as User Web
- **shadcn/ui**: Same components

#### State Management

- **Redux Toolkit**: Powerful state management
  - RTK Query for API calls
  - Slice-based architecture
  - DevTools
  - Middleware support

#### Data Fetching

- **TanStack Query**: Same as User Web
  - Cache management
  - Automatic refetching

#### Tables

- **TanStack Table v8**: Headless table library
  - Sorting
  - Filtering
  - Pagination
  - Column resizing
  - Row selection
  - Virtualization

#### Charts & Analytics

- **Recharts**: React charting library
  - Line charts
  - Bar charts
  - Pie charts
  - Area charts
  - Responsive

#### Forms

- **React Hook Form + Zod**: Same as User Web

#### Features Admin Cần Có

1. **Dashboard**

   - Sales overview
   - Revenue charts
   - Order statistics
   - Top products
   - Recent activities

2. **Product Management**

   - Product list with table
   - CRUD operations
   - Image upload
   - Category management
   - Stock tracking
   - Bulk operations

3. **Order Management**

   - Order list with filters
   - Order details
   - Status updates
   - Shipping management
   - Invoice generation
   - Refund processing

4. **User Management**

   - User list
   - User details
   - Role management (Admin/User)
   - Ban/Unban users

5. **Analytics & Reports**

   - Sales reports
   - Product performance
   - Customer insights
   - Export to CSV/PDF

6. **Settings**
   - Site configuration
   - Payment settings
   - Shipping methods
   - Email templates

---

## 🗂️ Cấu Trúc Thư Mục Chi Tiết

### Backend (apps/api)

```
apps/api/
├── src/
│   ├── app/
│   │   ├── app.module.ts
│   │   ├── app.controller.ts
│   │   └── app.service.ts
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── strategies/
│   │   │   │   └── jwt.strategy.ts
│   │   │   ├── guards/
│   │   │   │   ├── jwt-auth.guard.ts
│   │   │   │   └── roles.guard.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       └── register.dto.ts
│   │   ├── user/
│   │   │   ├── user.module.ts
│   │   │   ├── user.controller.ts
│   │   │   ├── user.service.ts
│   │   │   └── dto/
│   │   ├── product/
│   │   │   ├── product.module.ts
│   │   │   ├── product.controller.ts
│   │   │   ├── product.service.ts
│   │   │   └── dto/
│   │   ├── category/
│   │   ├── order/
│   │   ├── cart/
│   │   ├── review/
│   │   ├── upload/
│   │   └── payment/
│   ├── common/
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── interceptors/
│   │   ├── pipes/
│   │   └── utils/
│   ├── config/
│   │   ├── database.config.ts
│   │   ├── redis.config.ts
│   │   └── minio.config.ts
│   └── main.ts
├── prisma/
│   └── schema.prisma
└── test/
```

### Frontend User (apps/user-web)

```
apps/user-web/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── global.css
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── products/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── cart/
│   │   │   └── page.tsx
│   │   ├── checkout/
│   │   │   └── page.tsx
│   │   └── account/
│   │       ├── page.tsx
│   │       └── orders/
│   ├── components/
│   │   ├── ui/ (shadcn components)
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── products/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   └── ProductFilter.tsx
│   │   └── cart/
│   │       ├── CartItem.tsx
│   │       └── CartSummary.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── utils.ts
│   │   └── constants.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useCart.ts
│   │   └── useProducts.ts
│   └── store/
│       ├── authStore.ts
│       └── cartStore.ts
├── public/
└── next.config.js
```

### Frontend Admin (apps/admin-web)

```
apps/admin-web/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   └── store.ts
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Products/
│   │   │   ├── ProductList.tsx
│   │   │   ├── ProductForm.tsx
│   │   │   └── ProductDetail.tsx
│   │   ├── Orders/
│   │   ├── Users/
│   │   └── Settings/
│   ├── components/
│   │   ├── ui/ (shadcn components)
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Layout.tsx
│   │   ├── charts/
│   │   │   ├── SalesChart.tsx
│   │   │   └── OrderChart.tsx
│   │   └── tables/
│   │       └── DataTable.tsx
│   ├── features/
│   │   ├── products/
│   │   │   └── productsSlice.ts
│   │   ├── orders/
│   │   │   └── ordersSlice.ts
│   │   └── auth/
│   │       └── authSlice.ts
│   ├── services/
│   │   └── api.ts
│   ├── hooks/
│   └── utils/
└── vite.config.ts
```

### Shared Libraries (libs/)

```
libs/
├── types/
│   └── src/
│       ├── index.ts
│       └── lib/
│           └── types.ts
├── ui/ (future)
│   └── src/
│       └── components/
└── utils/ (future)
    └── src/
        └── helpers/
```

---

## 🔄 Data Flow

### User Flow (Ví dụ: Mua Hàng)

```
1. User browses products
   ├─> Next.js SSR renders product list
   ├─> TanStack Query fetches from API
   └─> API queries MongoDB via Prisma

2. User adds to cart
   ├─> Zustand updates local state
   ├─> POST to API /cart/items
   ├─> API saves to MongoDB
   └─> Redis caches cart data

3. User proceeds to checkout
   ├─> React Hook Form validates data
   ├─> POST to API /orders
   ├─> API creates Stripe session
   ├─> User redirects to Stripe
   └─> Webhook confirms payment

4. Order completed
   ├─> API updates order status
   ├─> Sends email notification
   └─> Admin sees new order in dashboard
```

### Admin Flow (Ví dụ: Quản Lý Sản Phẩm)

```
1. Admin logs in
   ├─> JWT stored in Redux + localStorage
   └─> All API calls include Bearer token

2. Admin views product list
   ├─> TanStack Table handles sorting/filtering
   ├─> TanStack Query fetches paginated data
   └─> Redis caches query results

3. Admin creates new product
   ├─> React Hook Form + Zod validates
   ├─> Images upload to MinIO
   ├─> POST to API /products
   └─> API saves to MongoDB

4. Product goes live
   ├─> Redis cache invalidated
   ├─> Users see new product immediately
   └─> Admin sees success notification
```

---

## 🔐 Authentication Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │ 1. POST /auth/login
     │    { email, password }
     ▼
┌─────────────────┐
│   NestJS API    │
│  Auth Module    │
└────┬────────────┘
     │ 2. Validate credentials
     │    (bcrypt compare)
     ▼
┌─────────────────┐
│    MongoDB      │
│  Find user      │
└────┬────────────┘
     │ 3. User found
     ▼
┌─────────────────┐
│   Generate JWT  │
│   (7 days exp)  │
└────┬────────────┘
     │ 4. Return token
     ▼
┌─────────────────┐
│   Frontend      │
│  Store in:      │
│  - Redux/Zustand│
│  - localStorage │
└────┬────────────┘
     │ 5. All API calls include:
     │    Authorization: Bearer <token>
     ▼
┌─────────────────┐
│  JWT Guard      │
│  Validates token│
└─────────────────┘
```

---

## 📊 Database Schema

### MongoDB Collections (Prisma Models)

**users**

```typescript
{
  _id: ObjectId,
  email: string (unique),
  password: string (hashed),
  name: string,
  role: 'USER' | 'ADMIN',
  createdAt: Date,
  updatedAt: Date
}
```

**products**

```typescript
{
  _id: ObjectId,
  name: string,
  slug: string (unique),
  description: string,
  price: number,
  stock: number,
  categoryId: ObjectId,
  images: string[],
  createdAt: Date,
  updatedAt: Date
}
```

**categories**

```typescript
{
  _id: ObjectId,
  name: string (unique),
  slug: string (unique),
  description: string,
  createdAt: Date,
  updatedAt: Date
}
```

**orders**

```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  total: number,
  status: OrderStatus,
  paymentMethod: string,
  paymentStatus: PaymentStatus,
  stripeSessionId: string,
  shippingAddress: {
    fullName, phone, address,
    city, state, zipCode, country
  },
  createdAt: Date,
  updatedAt: Date
}
```

**order_items**

```typescript
{
  _id: ObjectId,
  orderId: ObjectId,
  productId: ObjectId,
  quantity: number,
  price: number,
  createdAt: Date,
  updatedAt: Date
}
```

**carts**

```typescript
{
  _id: ObjectId,
  userId: ObjectId (unique),
  createdAt: Date,
  updatedAt: Date
}
```

**cart_items**

```typescript
{
  _id: ObjectId,
  cartId: ObjectId,
  productId: ObjectId,
  quantity: number,
  createdAt: Date,
  updatedAt: Date
}
```

**reviews**

```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  productId: ObjectId,
  rating: number (1-5),
  comment: string,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Performance Optimizations

### Backend

1. **Redis Caching**

   - Cache product listings (5 min TTL)
   - Cache user sessions
   - Cache cart data

2. **Database Indexing**

   - Index on product slug
   - Index on category
   - Index on user email

3. **Rate Limiting**
   - Global: 100 requests/min
   - Auth endpoints: 5 requests/min
   - Upload endpoints: 10 requests/min

### Frontend User

1. **Next.js Optimizations**

   - Static generation for product pages
   - ISR (Incremental Static Regeneration)
   - Image optimization
   - Code splitting

2. **TanStack Query**

   - Stale time: 5 minutes
   - Cache time: 10 minutes
   - Prefetch on hover

3. **Lazy Loading**
   - Images (Next Image)
   - Routes (dynamic imports)
   - Components (React.lazy)

### Frontend Admin

1. **Virtualization**

   - Table virtualization for large datasets
   - Infinite scrolling

2. **Memoization**
   - useMemo for expensive calculations
   - React.memo for components

---

**Happy Building! 🏗️**
