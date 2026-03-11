# BLJ Marketplace - Multi-Vendor E-Commerce Platform

Platform marketplace multi-vendor yang revolusioner dengan dukungan PWA, multi-bahasa, dan pembayaran Pi Network cryptocurrency.

## 🚀 Fitur Utama

### Multi-Role Authentication
- **Admin**: Manajemen vendor, produk, kategori, dan pesanan
- **Vendor**: Kelola toko, produk, pesanan, dan laporan penjualan
- **Customer**: Belanja, checkout, dan tracking pesanan

### Customer Features
- 🛍️ **Product Catalog** - Browse ribuan produk dari berbagai vendor
- 🔍 **Search & Filter** - Cari produk berdasarkan kategori dan keyword
- 🛒 **Shopping Cart** - Keranjang belanja dengan persistent storage
- 💳 **Checkout** - Proses checkout yang mudah dengan Pi Network payment
- ⭐ **Product Reviews** - Rating dan review produk dari customer (placeholder)
- 📱 **Mobile-First** - Responsive design untuk semua perangkat

### Vendor Features
- 📦 **Product Management** - Upload dan kelola produk dengan mudah
- 📊 **Sales Dashboard** - Lihat penjualan real-time dan laporan
- 📋 **Order Management** - Kelola pesanan customer dan status pengiriman
- 💰 **Commission Tracking** - Pantau komisi penjualan otomatis
- 🏪 **Store Profile** - Kelola informasi toko dan rating

### Admin Features
- 👥 **Vendor Management** - Approve/reject vendor applications
- 📦 **Product Approval** - Review dan approve product listings
- 🏷️ **Category Management** - Buat dan kelola kategori produk
- 📊 **Analytics Dashboard** - Lihat statistik marketplace
- 💼 **Commission Settings** - Atur komisi vendor

### Technical Features
- 📱 **PWA Support** - Installable app di HP/Desktop tanpa PlayStore
- 🌍 **Multi-Language** - Support English & Indonesian (i18n)
- 🎨 **Dramatic Design** - Desain moody dengan gradient teal-burnt orange
- ⚡ **Real-Time Updates** - Powered by tRPC untuk komunikasi client-server
- 🔐 **Secure Authentication** - OAuth2 dengan Manus
- 💾 **Database** - MySQL dengan Drizzle ORM
- 🎯 **Type-Safe** - Full TypeScript support

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **TypeScript** - Type safety
- **tRPC** - Type-safe API calls
- **React Query** - Data fetching & caching
- **i18next** - Multi-language support
- **Wouter** - Lightweight routing

### Backend
- **Express.js** - Web server
- **tRPC** - RPC framework
- **Drizzle ORM** - Database ORM
- **MySQL** - Database

### Infrastructure
- **Vite** - Build tool
- **PWA** - Progressive Web App
- **Service Worker** - Offline support
- **localStorage** - Client-side persistence

## 📋 Prerequisites

- Node.js 18+
- pnpm (package manager)
- MySQL database
- Git

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/aditdeep/bljmarketplace.git
cd bljmarketplace
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Setup Environment Variables
Buat file `.env` di root directory:
```env
DATABASE_URL=mysql://user:password@localhost:3306/bljmarketplace
JWT_SECRET=your_jwt_secret_key
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
```

### 4. Setup Database
```bash
pnpm drizzle-kit push
```

### 5. Run Development Server
```bash
pnpm dev
```

Server akan berjalan di `http://localhost:3000`

## 📁 Project Structure

```
bljmarketplace/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts (CartContext, ThemeContext)
│   │   ├── i18n/          # i18n configuration & translations
│   │   ├── lib/           # Utility functions
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   ├── public/            # Static assets & PWA manifest
│   └── index.html         # HTML template
├── server/                # Backend tRPC server
│   ├── routers.ts         # tRPC procedures
│   ├── db.ts              # Database queries
│   ├── pi-network.ts      # Pi Network API placeholder
│   └── _core/             # Core server utilities
├── drizzle/               # Database schema & migrations
│   ├── schema.ts          # Database tables definition
│   └── migrations/        # SQL migrations
├── shared/                # Shared types & constants
└── package.json           # Dependencies
```

## 🗄️ Database Schema

### Tables
1. **users** - User accounts (admin, vendor, customer)
2. **vendors** - Vendor store information
3. **categories** - Product categories
4. **products** - Product listings
5. **product_images** - Product images (S3 URLs)
6. **cart_items** - Shopping cart items
7. **orders** - Customer orders
8. **order_items** - Items dalam order
9. **payments** - Payment records
10. **commissions** - Vendor commission tracking
11. **reviews** - Product reviews & ratings
12. **notifications** - Email notifications queue

## 🔑 Key Features Implementation

### Shopping Cart
- Menggunakan React Context untuk state management
- Persistent storage dengan localStorage
- Add/remove/update quantity items
- Real-time total calculation

### Checkout Flow
- Shipping information form
- Order summary dengan breakdown harga
- Pi Network payment method (placeholder)
- Order creation dengan database persistence

### Multi-Language
- i18next untuk translation management
- 100+ translation keys untuk EN & ID
- Language switcher component
- Persistent language preference

### PWA Support
- manifest.json untuk app metadata
- Service worker untuk offline support
- Installable di home screen
- Works offline dengan cached assets

### Pi Network Integration
- Placeholder functions untuk:
  - Get wallet balance
  - Create payment
  - Get exchange rate
  - Verify transaction
- Default currency: Pi (π)
- Ready untuk real API integration

## 🔄 API Endpoints (tRPC)

### Public Procedures
- `auth.me` - Get current user
- `auth.logout` - Logout user
- `customer.products.list` - Get all products
- `customer.products.getByCategory` - Get products by category
- `customer.products.search` - Search products

### Protected Procedures (Admin)
- `admin.vendors.list` - List all vendors
- `admin.vendors.approve` - Approve vendor
- `admin.products.list` - List all products
- `admin.categories.list` - List categories
- `admin.orders.list` - List all orders
- `admin.stats.getStats` - Get dashboard statistics

### Protected Procedures (Vendor)
- `vendor.products.list` - List vendor's products
- `vendor.products.create` - Create new product
- `vendor.orders.list` - List vendor's orders
- `vendor.sales.getReport` - Get sales report

### Protected Procedures (Customer)
- `customer.orders.create` - Create order
- `customer.orders.list` - List customer's orders
- `customer.reviews.create` - Create product review

## 🎨 Design System

### Color Palette
- **Background**: Deep teal (#0f172a)
- **Accent**: Burnt orange (#ea580c)
- **Foreground**: White (#ffffff)
- **Muted**: Gray tones

### Typography
- **Font**: Inter, Poppins (bold)
- **Headings**: Bold, centered white text
- **Body**: Regular white text with good contrast

### Components
- Shadcn/ui components untuk consistency
- Tailwind CSS utilities untuk styling
- Custom components untuk marketplace-specific UI

## 📝 Development Workflow

### Adding New Features
1. Update database schema di `drizzle/schema.ts`
2. Generate migration: `pnpm drizzle-kit generate`
3. Add database queries di `server/db.ts`
4. Add tRPC procedures di `server/routers.ts`
5. Create frontend components di `client/src/pages/` atau `client/src/components/`
6. Update translations di `client/src/i18n/locales/`

### Testing
```bash
# Run tests
pnpm test

# Run type check
pnpm check

# Format code
pnpm format
```

## 🚀 Deployment

### Build Production
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

## 📚 Documentation

### tRPC Documentation
- [tRPC Official Docs](https://trpc.io/)
- [tRPC React Query Integration](https://trpc.io/docs/react-query)

### Drizzle ORM
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [MySQL Docs](https://orm.drizzle.team/docs/get-started-mysql)

### i18next
- [i18next Documentation](https://www.i18next.com/)
- [React i18next](https://react.i18next.com/)

## 🔮 Future Enhancements

- [ ] Product image upload ke S3
- [ ] Email notifications untuk orders
- [ ] Real Pi Network payment integration
- [ ] Advanced analytics dashboard
- [ ] Vendor rating & review system
- [ ] Wishlist feature
- [ ] Product recommendations
- [ ] Seller verification system
- [ ] Dispute resolution system
- [ ] Refund management

## 📞 Support

Untuk pertanyaan atau issues, silakan buat issue di GitHub repository.

## 📄 License

MIT License - Silakan gunakan dan modifikasi sesuai kebutuhan Anda.

---

**Built with ❤️ by Manus Agent**

Platform ini dibangun dengan teknologi terkini untuk memberikan pengalaman marketplace yang seamless dan modern.
