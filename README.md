# Next Shop Ltd - E-Commerce Platform

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/next-shop-ltd)

A high-performance e-commerce MVP built with Next.js 14, inspired by Jumia and Alibaba, localized for the Ugandan market.

## 🚀 Live Demo
[View Live Site](https://your-site.vercel.app) (Coming soon)

## 📸 Screenshots
![Homepage](https://via.placeholder.com/800x400?text=Homepage+Screenshot)
![Product Page](https://via.placeholder.com/800x400?text=Product+Page+Screenshot)

## Features

### Visual Identity & UI
- ✅ Sticky search-centric header with category dropdown
- ✅ User account menu and floating cart icon with badge
- ✅ High-impact hero slider for Flash Sales and Weekly Deals
- ✅ Responsive product grid (2 columns mobile, 4-6 desktop)
- ✅ Deal of the Day countdown timers
- ✅ Mobile-first design with bottom navigation bar

### Ugandan Localization
- ✅ All prices in UGX (Ugandan Shillings) with proper formatting
- ✅ WhatsApp integration on every product page
- ✅ Pre-filled WhatsApp messages for orders
- ✅ Ugandan region selection with varying delivery fees
  - Kampala Central: 5,000 UGX
  - Wakiso: 8,000 UGX
  - Entebbe: 10,000 UGX
  - Other regions available

### Technical Stack
- **Framework**: Next.js 14 (App Router) with TypeScript
- **Styling**: Tailwind CSS with Deep Orange color palette
- **Database**: Supabase (Product Inventory, Orders, User Profiles)
- **State Management**: Zustand for Shopping Cart (persisted to localStorage)
- **Auth**: Supabase Auth (Email + Google)
- **Icons**: Lucide React

### Core Features
- ✅ Product details with image gallery
- ✅ Size/color selectors
- ✅ Similar products section
- ✅ Search & filter functionality
- ✅ Category browsing
- ✅ Shopping cart with quantity management
- ✅ Admin dashboard for inventory management
- ✅ Order management system
- ✅ SEO-optimized product pages
- ✅ Out of stock handling

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/next-shop-ltd.git
cd next-shop-ltd
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

**That's it!** The app works out of the box with mock data. No environment variables needed for local development.

### Optional: Connect Real Database

Only if you want to replace mock data with a real database:

1. Create a Supabase project at https://supabase.com
2. Copy `.env.example` to `.env.local`
3. Add your Supabase credentials
4. Run the SQL schema from [DEPLOYMENT.md](./DEPLOYMENT.md)

```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

### Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)

2. Run the SQL schema from `supabase-schema.sql` in your Supabase SQL Editor:
   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the entire contents of `supabase-schema.sql`
   - Click "Run" to execute

This will create:
- **profiles** table (user roles: user/admin)
- **products** table (product inventory)
- **orders** table (customer orders)
- Row Level Security policies
- Automatic profile creation on signup
- Sample products (optional)

3. **Create your first admin user:**
   - Sign up through the app
   - Go to Supabase Dashboard → Authentication → Users
   - Find your user and copy the UUID
   - Go to SQL Editor and run:
   ```sql
   update profiles set role = 'admin' where id = 'YOUR_USER_UUID';
   ```

4. **Enable Google OAuth (Optional):**
   - Go to Authentication → Providers
   - Enable Google provider
   - Add your Google OAuth credentials

## Project Structure

```
next-shop-ltd/
├── app/
│   ├── layout.tsx          # Root layout with header
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── product/[id]/       # Product detail pages
│   ├── cart/               # Shopping cart
│   └── admin/              # Admin dashboard
├── components/
│   ├── Header.tsx          # Main header with search
│   ├── MobileNav.tsx       # Mobile bottom navigation
│   ├── HeroSlider.tsx      # Homepage slider
│   ├── CategoryMenu.tsx    # Category sidebar
│   ├── ProductCard.tsx     # Product card component
│   ├── ProductGrid.tsx     # Product listing
│   ├── FlashSales.tsx      # Flash sales section
│   ├── ProductDetails.tsx  # Product detail page
│   ├── CartPage.tsx        # Cart page
│   └── AdminDashboard.tsx  # Admin interface
├── lib/
│   ├── utils.ts            # Utility functions
│   ├── store.ts            # Zustand cart store
│   └── supabase.ts         # Supabase client
└── package.json
```

## Key Features Explained

### Authentication System
- **User Registration/Login**: Email/password and Google OAuth
- **Role-Based Access**: Users and Admins with different permissions
- **Protected Routes**: Middleware protects admin routes
- **Auto Profile Creation**: Profiles created automatically on signup

### Shopping Cart (Zustand)
- Persistent cart storage using localStorage
- Add/remove items with color/size variants
- Update quantities
- Calculate totals with delivery fees
- Survives page refreshes

### WhatsApp Integration
Every product has an "Order via WhatsApp" button that opens WhatsApp with a pre-filled message:
```
Hello, I am interested in [Product Name] - Price: [Price] UGX. Is it available?
```

### Admin Dashboard (Full CRUD)
Protected route at `/admin` with:
- **Product Management**: Add, edit, delete products with images
- **Order Management**: View all orders, update status (pending → processing → shipped → delivered)
- **User Management**: View users, promote/demote admins
- **Real-time Stats**: Total products, orders, and users
- **Stock Tracking**: Visual indicators for low/out of stock items

### Order System
- Complete checkout flow with delivery information
- Region-based delivery fees
- Order confirmation page
- Order history in user account
- Email notifications (via Supabase)

## Customization

### Update WhatsApp Number
Edit `lib/utils.ts`:
```typescript
const phoneNumber = '256700000000' // Your business number
```

### Modify Color Scheme
Edit `tailwind.config.ts` to change the primary color palette.

### Add More Regions
Edit `lib/utils.ts` to add more Ugandan regions with delivery fees.

## 🚀 Deployment

### Quick Deploy to Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/next-shop-ltd)

### Manual Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions including:
- Git setup
- Vercel deployment
- Supabase configuration
- Environment variables
- Custom domain setup

### Quick Deploy Steps:
```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/next-shop-ltd.git
git push -u origin main

# 2. Deploy to Vercel
npm i -g vercel
vercel login
vercel --prod
```

Make sure to add environment variables in Vercel dashboard.

## License

MIT License - feel free to use this for your e-commerce projects!
