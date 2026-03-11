# Setup Guide - BLJ Marketplace

Panduan lengkap untuk setup dan menjalankan BLJ Marketplace di local machine Anda.

## Prerequisites

Pastikan Anda sudah install:
- **Node.js** >= 18.x ([Download](https://nodejs.org/))
- **pnpm** >= 8.x (`npm install -g pnpm`)
- **MySQL** >= 5.7 ([Download](https://www.mysql.com/downloads/mysql/))
- **Git** ([Download](https://git-scm.com/))

## Step 1: Clone Repository

```bash
git clone https://github.com/aditdeep/bljmarketplace.git
cd bljmarketplace
```

## Step 2: Install Dependencies

```bash
pnpm install
```

Ini akan install semua dependencies untuk frontend dan backend.

## Step 3: Setup Database

### 3.1 Create MySQL Database

Buka MySQL client dan jalankan:

```sql
CREATE DATABASE bljmarketplace;
CREATE USER 'blj_user'@'localhost' IDENTIFIED BY 'blj_password';
GRANT ALL PRIVILEGES ON bljmarketplace.* TO 'blj_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3.2 Setup Environment Variables

Buat file `.env` di root directory:

```env
# Database
DATABASE_URL=mysql://blj_user:blj_password@localhost:3306/bljmarketplace

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Manus OAuth (optional, untuk production)
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# Owner Info
OWNER_NAME=Admin
OWNER_OPEN_ID=admin_open_id

# Manus APIs (optional)
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your_frontend_api_key
```

### 3.3 Run Database Migrations

```bash
pnpm drizzle-kit push
```

Ini akan create semua tables di database Anda.

## Step 4: Run Development Server

```bash
pnpm dev
```

Server akan berjalan di:
- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:3000 (Express server)

## Step 5: Access Application

Buka browser dan akses:
- **Home**: http://localhost:3000/
- **Shop**: http://localhost:3000/shop
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register

## Development Commands

### Build for Production
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

### Run Tests
```bash
pnpm test
```

### Type Check
```bash
pnpm check
```

### Format Code
```bash
pnpm format
```

### Generate Database Migrations
```bash
pnpm drizzle-kit generate
```

### View Database in UI
```bash
pnpm drizzle-kit studio
```

## Project Structure

```
bljmarketplace/
├── client/                    # Frontend React app
│   ├── src/
│   │   ├── pages/            # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Shop.tsx       # Product catalog
│   │   │   ├── Cart.tsx       # Shopping cart
│   │   │   ├── Checkout.tsx   # Checkout flow
│   │   │   ├── admin/
│   │   │   ├── vendor/
│   │   │   └── customer/
│   │   ├── components/        # Reusable components
│   │   ├── contexts/          # React contexts
│   │   │   ├── CartContext.tsx
│   │   │   └── ThemeContext.tsx
│   │   ├── i18n/              # Multi-language
│   │   │   ├── config.ts
│   │   │   └── locales/
│   │   │       ├── en.json
│   │   │       └── id.json
│   │   ├── lib/               # Utilities
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/                # Static assets
│   │   ├── manifest.json      # PWA manifest
│   │   └── sw.js              # Service worker
│   └── index.html
├── server/                    # Backend
│   ├── routers.ts             # tRPC procedures
│   ├── db.ts                  # Database queries
│   ├── pi-network.ts          # Pi Network API
│   └── _core/                 # Core utilities
├── drizzle/                   # Database
│   ├── schema.ts              # Table definitions
│   ├── migrations/            # SQL migrations
│   └── 0001_last_namora.sql
├── shared/                    # Shared code
│   ├── const.ts
│   └── types.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── drizzle.config.ts
├── tailwind.config.ts
├── README.md
└── SETUP.md
```

## Troubleshooting

### Database Connection Error

**Error**: `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Solution**:
1. Pastikan MySQL server running: `mysql -u root -p`
2. Check DATABASE_URL di `.env` file
3. Pastikan database sudah dibuat

### Port Already in Use

**Error**: `Error: listen EADDRINUSE :::3000`

**Solution**:
```bash
# Kill process yang menggunakan port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Installation Error

**Error**: `npm ERR! code ERESOLVE`

**Solution**:
```bash
# Clear pnpm cache
pnpm store prune

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### TypeScript Errors

**Error**: `error TS2322: Type 'X' is not assignable to type 'Y'`

**Solution**:
```bash
# Run type check
pnpm check

# Fix errors in the code
# atau force rebuild
rm -rf dist
pnpm build
```

## Testing the Application

### 1. Test Customer Flow
1. Go to http://localhost:3000/
2. Click "Start Shopping"
3. Browse products di Shop page
4. Add products to cart
5. Go to cart and checkout
6. Fill shipping information
7. Place order

### 2. Test Multi-Language
1. Click language switcher (top right)
2. Switch between English & Indonesian
3. Verify all text translated correctly

### 3. Test PWA
1. Open DevTools (F12)
2. Go to Application tab
3. Check Service Worker registered
4. Check Manifest loaded
5. Try "Install app" option

### 4. Test Mobile Responsive
1. Open DevTools (F12)
2. Click device toolbar
3. Select mobile device
4. Verify bottom navigation appears
5. Test touch interactions

## Production Deployment

### Build for Production
```bash
pnpm build
```

### Environment Variables for Production
Update `.env` dengan production values:
```env
DATABASE_URL=mysql://prod_user:prod_password@prod_host:3306/bljmarketplace
JWT_SECRET=your_production_secret_key
NODE_ENV=production
```

### Start Production Server
```bash
pnpm start
```

### Using PM2 for Process Management
```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start "pnpm start" --name "bljmarketplace"

# View logs
pm2 logs bljmarketplace

# Stop application
pm2 stop bljmarketplace
```

## Next Steps

1. **Implement Product Image Upload** - Setup S3 integration
2. **Add Email Notifications** - Setup email service
3. **Integrate Pi Network Payment** - Replace placeholder dengan real API
4. **Add Order Management** - Implement order status tracking
5. **Add Product Reviews** - Implement review system
6. **Setup Analytics** - Track user behavior

## Resources

- [tRPC Documentation](https://trpc.io/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [i18next](https://www.i18next.com/)
- [Express.js](https://expressjs.com/)

## Support

Jika ada masalah, silakan:
1. Check error message di console
2. Check `.manus-logs/` directory untuk detailed logs
3. Create issue di GitHub repository
4. Contact support team

---

Happy coding! 🚀
