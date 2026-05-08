-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create profiles table (for user roles)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table profiles enable row level security;

-- Profiles policies
create policy "Public profiles are viewable by everyone"
  on profiles for select
  using (true);

create policy "Users can insert their own profile"
  on profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Create products table
create table products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price bigint not null,
  image_url text,
  images text[],
  category text not null,
  brand text,
  stock integer default 0 not null,
  colors text[],
  sizes text[],
  discount integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table products enable row level security;

-- Products policies
create policy "Products are viewable by everyone"
  on products for select
  using (true);

create policy "Only admins can insert products"
  on products for insert
  with check (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

create policy "Only admins can update products"
  on products for update
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

create policy "Only admins can delete products"
  on products for delete
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Create orders table
create table orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete set null,
  user_email text not null,
  products jsonb not null,
  subtotal bigint not null,
  delivery_fee bigint not null,
  total bigint not null,
  region text not null,
  status text default 'pending' not null check (status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table orders enable row level security;

-- Orders policies
create policy "Users can view their own orders"
  on orders for select
  using (auth.uid() = user_id);

create policy "Admins can view all orders"
  on orders for select
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

create policy "Anyone can insert orders"
  on orders for insert
  with check (true);

create policy "Only admins can update orders"
  on orders for update
  using (
    exists (
      select 1 from profiles
      where profiles.id = auth.uid()
      and profiles.role = 'admin'
    )
  );

-- Create indexes for better performance
create index products_category_idx on products(category);
create index products_created_at_idx on products(created_at desc);
create index orders_user_id_idx on orders(user_id);
create index orders_created_at_idx on orders(created_at desc);
create index orders_status_idx on orders(status);

-- Function to automatically create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'user');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile on signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Insert sample products (optional)
insert into products (name, description, price, image_url, category, brand, stock) values
('Samsung Galaxy A54 5G', 'Experience 5G with stunning display and camera', 1200000, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', 'Electronics', 'Samsung', 15),
('HP Laptop 15.6" Intel Core i5', 'Powerful laptop for work and entertainment', 2500000, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', 'Computing', 'HP', 8),
('Nike Air Max Running Shoes', 'Comfortable running shoes for athletes', 280000, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 'Fashion', 'Nike', 25),
('Sony Wireless Headphones', 'Premium noise-cancelling headphones', 450000, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 'Electronics', 'Sony', 12);
