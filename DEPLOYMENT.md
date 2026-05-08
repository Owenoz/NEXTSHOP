# Deployment Guide - Next Shop Ltd

## Prerequisites
- GitHub account
- Vercel account (free tier works)
- Supabase account (optional, for full functionality)

## Step 1: Prepare for Git

### Initialize Git Repository
```bash
cd ~/NEXTSHOP
git init
git add .
git commit -m "Initial commit: Next Shop Ltd e-commerce platform"
```

### Create GitHub Repository
1. Go to https://github.com/new
2. Create a new repository named `next-shop-ltd`
3. Don't initialize with README (we already have one)

### Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/next-shop-ltd.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: .next

4. **Skip environment variables** (app works with mock data)

5. Click "Deploy"

6. **Optional**: Add environment variables later if you want real database

### Option B: Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? next-shop-ltd
# - Directory? ./
# - Override settings? No

# Deploy to production
vercel --prod
```

## Step 3: Configure Environment Variables on Vercel

### Via Vercel Dashboard:
1. Go to your project on Vercel
2. Click "Settings" → "Environment Variables"
3. **OPTIONAL**: Add these variables only if using real Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=your_real_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_real_supabase_key
```

**Note:** The app works perfectly without these variables using mock data. Only add them if you want to connect a real database.

### For Production with Real Supabase:
1. Create a Supabase project at https://supabase.com
2. Get your credentials from Project Settings → API
3. Update environment variables with real values
4. Redeploy

## Step 4: Set Up Supabase (Optional but Recommended)

### Create Supabase Project
1. Go to https://supabase.com
2. Create new project
3. Wait for database to initialize

### Run SQL Schema
Execute this in Supabase SQL Editor:

```sql
-- Products Table
create table products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price bigint not null,
  image_url text,
  category text,
  brand text,
  stock integer default 0,
  colors text[],
  sizes text[],
  discount integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Orders Table
create table orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users,
  products jsonb,
  total bigint,
  region text,
  delivery_fee bigint,
  status text default 'pending',
  customer_name text,
  customer_phone text,
  customer_email text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security
alter table products enable row level security;
alter table orders enable row level security;

-- Products: Anyone can read
create policy "Products are viewable by everyone"
  on products for select
  using (true);

-- Orders: Users can view their own orders
create policy "Users can view own orders"
  on orders for select
  using (auth.uid() = user_id);

-- Orders: Anyone can insert (for guest checkout)
create policy "Anyone can create orders"
  on orders for insert
  with check (true);
```

### Insert Sample Products
```sql
insert into products (name, description, price, image_url, category, brand, stock, discount) values
('Samsung Galaxy A54 5G', 'Powerful 5G smartphone with amazing camera', 1200000, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', 'Electronics', 'Samsung', 15, 0),
('HP Laptop 15.6"', 'Intel Core i5, 8GB RAM, 256GB SSD', 2500000, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', 'Electronics', 'HP', 8, 15),
('Sony Headphones', 'Wireless noise-cancelling headphones', 450000, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 'Electronics', 'Sony', 0, 0);
```

## Step 5: Update Environment Variables

After Supabase setup, update Vercel environment variables:
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Update:
   - `NEXT_PUBLIC_SUPABASE_URL` → Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → Your Supabase anon key
3. Redeploy: Deployments → Latest → Redeploy

## Step 6: Custom Domain (Optional)

### Add Custom Domain on Vercel:
1. Go to Project Settings → Domains
2. Add your domain (e.g., nextshop.com)
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic)

## Step 7: Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] Images display properly
- [ ] Products show on homepage
- [ ] Cart functionality works
- [ ] Search works
- [ ] Mobile view is responsive
- [ ] WhatsApp links work (update phone number in `lib/utils.ts`)
- [ ] Update business contact info in Header component

## Continuous Deployment

Every push to `main` branch will automatically deploy to Vercel!

```bash
# Make changes
git add .
git commit -m "Update products"
git push origin main
# Vercel automatically deploys
```

## Troubleshooting

### Images Not Loading
- Check `next.config.js` has correct image domains
- Verify Unsplash URLs are accessible
- Check browser console for errors

### Build Fails
- Check all dependencies are in `package.json`
- Verify no TypeScript errors: `npm run build` locally
- Check Vercel build logs

### Environment Variables Not Working
- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding/changing variables
- Check variable names match exactly

## Support

For issues:
1. Check Vercel deployment logs
2. Check browser console
3. Verify environment variables
4. Test locally first: `npm run build && npm start`

## Production Optimization

Before going live:
1. Update WhatsApp number in `lib/utils.ts`
2. Add real product data to Supabase
3. Set up Google Analytics (optional)
4. Configure SEO metadata
5. Test checkout flow
6. Set up email notifications (optional)

Your Next Shop Ltd is now live! 🚀
