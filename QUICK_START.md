# 🚀 Quick Start Guide

## Deploy in 5 Minutes

### 1️⃣ Push to GitHub
```bash
cd ~/NEXTSHOP
git init
git add .
git commit -m "Initial commit: Next Shop Ltd"
git branch -M main

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/next-shop-ltd.git
git push -u origin main
```

### 2️⃣ Deploy to Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Click "Deploy" (no environment variables needed!)
4. Done! Your site is live 🎉

### 3️⃣ Optional: Add Real Database (Later)
The app works perfectly with mock data. Only do this if you need a real database:

1. Create Supabase project: https://supabase.com
2. Copy your credentials
3. Add to Vercel:
   - Go to Settings → Environment Variables
   - Add `NEXT_PUBLIC_SUPABASE_URL`
   - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Redeploy

## Local Development
```bash
npm install
npm run dev
```
Open http://localhost:3000

**No environment variables needed!** The app works with mock data out of the box.

## What's Included
✅ 20+ Products with images
✅ Shopping cart
✅ WhatsApp integration
✅ Mobile responsive
✅ Flash sales
✅ Search & filters
✅ Admin dashboard
✅ Ugandan regions & delivery fees

## Next Steps
- Update WhatsApp number in `lib/utils.ts`
- Add your products to Supabase
- Customize colors in `tailwind.config.ts`
- Update business info in Header

Need help? Check [DEPLOYMENT.md](./DEPLOYMENT.md)
