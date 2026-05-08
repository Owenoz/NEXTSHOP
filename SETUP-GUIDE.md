# Complete Setup Guide - Next Shop Ltd

## Step-by-Step Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

#### Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create an account
2. Click "New Project"
3. Fill in project details and wait for setup to complete

#### Get API Credentials
1. Go to Project Settings → API
2. Copy your project URL and anon/public key
3. Create `.env.local` file in project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

#### Run Database Schema
1. Go to SQL Editor in Supabase dashboard
2. Open `supabase-schema.sql` from this project
3. Copy all contents and paste into SQL Editor
4. Click "Run" to execute

This creates all necessary tables, security policies, and sample data.

### 3. Create Admin Account

#### Sign Up Through App
1. Start the development server: `npm run dev`
2. Go to http://localhost:3000
3. Click "Login" → "Sign up"
4. Create your account with email/password

#### Promote to Admin
1. Go to Supabase Dashboard → Authentication → Users
2. Find your user and copy the UUID (long string like: 123e4567-e89b-12d3-a456-426614174000)
3. Go to SQL Editor and run:

```sql
update profiles set role = 'admin' where id = 'YOUR_UUID_HERE';
```

4. Refresh your app and you'll see "Admin" button in header

### 4. Configure WhatsApp (Optional)

Edit `lib/utils.ts` and update the phone number:

```typescript
const phoneNumber = '256700000000' // Replace with your business WhatsApp number
```

Format: Country code + number (no + or spaces)
Example: Uganda +256 700 123 456 → 256700123456

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Testing the Application

### Test User Flow
1. Browse products on homepage
2. Click a product to view details
3. Add to cart with color/size selection
4. View cart and update quantities
5. Proceed to checkout
6. Fill delivery information
7. Place order
8. View order confirmation
9. Check order in account page

### Test Admin Flow
1. Login with admin account
2. Click "Admin" in header
3. Go to Products tab
4. Click "Add Product"
5. Fill product details and save
6. Edit or delete products
7. Go to Orders tab
8. Update order status
9. Go to Users tab
10. Promote/demote admin roles

## Common Issues & Solutions

### Issue: "Invalid API key"
**Solution**: Check your `.env.local` file has correct Supabase credentials

### Issue: "Products not showing"
**Solution**: Make sure you ran the SQL schema which includes sample products

### Issue: "Can't access admin dashboard"
**Solution**: Verify your user role is 'admin' in profiles table

### Issue: "Authentication not working"
**Solution**: 
- Check Supabase project is active
- Verify email confirmation settings in Supabase Auth settings
- For development, disable email confirmation: Authentication → Settings → Enable email confirmations (OFF)

### Issue: "Images not loading"
**Solution**: 
- Check `next.config.js` has correct image domains
- For custom images, add your domain to `images.domains` array

## Production Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy

### Post-Deployment

1. Update WhatsApp phone number in production
2. Configure custom domain
3. Set up email templates in Supabase
4. Enable Google OAuth (optional):
   - Get Google OAuth credentials
   - Add to Supabase Authentication → Providers
   - Update redirect URLs

## Database Maintenance

### Backup Database
```sql
-- Export products
select * from products;

-- Export orders
select * from orders;
```

### Add More Sample Products
```sql
insert into products (name, description, price, image_url, category, brand, stock)
values ('Product Name', 'Description', 100000, 'https://image-url.com', 'Category', 'Brand', 50);
```

### View All Orders
```sql
select 
  o.id,
  o.customer_name,
  o.total,
  o.status,
  o.created_at
from orders o
order by o.created_at desc;
```

## Support

For issues or questions:
1. Check this guide first
2. Review Supabase documentation
3. Check Next.js documentation
4. Review the code comments

## Next Steps

- Add payment gateway integration (Flutterwave, Paystack)
- Set up email notifications
- Add product reviews and ratings
- Implement advanced search and filters
- Add wishlist functionality
- Set up analytics (Google Analytics, Plausible)
- Add SMS notifications for orders
- Implement inventory alerts for low stock
