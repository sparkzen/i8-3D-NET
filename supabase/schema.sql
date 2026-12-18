-- 8i 3D Market starter schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  role text not null default 'buyer' check (role in ('buyer','seller','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references auth.users(id) on delete set null,
  title text not null,
  description text not null default '',
  price_pi numeric(18,6) not null check (price_pi >= 0),
  file_format text not null check (file_format in ('STL','3MF','OBJ')),
  category text not null default 'Other',
  image_url text,
  file_path text not null,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references auth.users(id),
  product_id uuid not null references public.products(id),
  amount_pi numeric(18,6) not null check (amount_pi >= 0),
  payment_id text unique,
  payment_status text not null default 'pending' check (payment_status in ('pending','approved','completed','cancelled')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

create policy "Public can view published products" on public.products for select using (status='published');
create policy "Authenticated users can submit products" on public.products for insert to authenticated with check (seller_id=auth.uid() or seller_id is null);
create policy "Sellers can view own products" on public.products for select to authenticated using (seller_id=auth.uid());
create policy "Users can view own profile" on public.profiles for select to authenticated using (id=auth.uid());
create policy "Users can create own profile" on public.profiles for insert to authenticated with check (id=auth.uid());
create policy "Buyers can view own orders" on public.orders for select to authenticated using (buyer_id=auth.uid());

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('digital-models','digital-models',false,104857600,array['application/octet-stream','model/stl','model/obj'])
on conflict (id) do nothing;

-- Private model bucket: downloads must be granted through authenticated,
-- purchase-verified server endpoints. Do not make this bucket public.
create policy "Authenticated users can upload model files"
on storage.objects for insert to authenticated
with check (bucket_id='digital-models');
