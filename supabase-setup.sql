-- Run this entire script in Supabase SQL Editor.
-- Then disable public sign-ups in Authentication > Settings and create your admin user manually.
create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null default 'STEEL PRODUCT',
  unit text not null default 'kg',
  rate numeric(12,2),
  active boolean not null default true,
  sort_order integer not null default 0,
  kind text not null default '',
  updated_at timestamptz not null default now()
);

insert into public.products (id,name,category,unit,rate,active,sort_order,kind) values
('ms-round','MS Round','MILD STEEL','kg',null,true,1,'round'),
('ms-gatter','MS Gatter','MILD STEEL','kg',null,true,2,''),
('ms-beam','MS Beam','STRUCTURAL STEEL','kg',null,true,3,''),
('ms-flat','MS Flat','MILD STEEL','kg',null,true,4,''),
('ms-pipe','MS Pipe','MILD STEEL','kg',null,true,5,'pipe'),
('en8-round','EN8 Round','ENGINEERING STEEL','kg',null,true,6,'round'),
('hexagonal-steel','Hexagonal Steel','SPECIAL STEEL','kg',null,true,7,'hex')
on conflict (id) do nothing;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  notes text default '',
  items jsonb not null,
  estimated_total numeric(12,2) not null default 0,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.settings enable row level security;

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products for select using (active = true);
drop policy if exists "Authenticated admins manage products" on public.products;
create policy "Authenticated admins manage products" on public.products for all to authenticated using (true) with check (true);

drop policy if exists "Customers can submit orders" on public.orders;
create policy "Customers can submit orders" on public.orders for insert to anon, authenticated with check (true);
drop policy if exists "Admins can read and manage orders" on public.orders;
create policy "Admins can read and manage orders" on public.orders for all to authenticated using (true) with check (true);

drop policy if exists "Public can read settings" on public.settings;
create policy "Public can read settings" on public.settings for select using (true);
drop policy if exists "Admins manage settings" on public.settings;
create policy "Admins manage settings" on public.settings for all to authenticated using (true) with check (true);

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant insert on public.orders to anon, authenticated;
grant select, update, delete on public.orders to authenticated;
grant select on public.settings to anon, authenticated;
grant insert, update, delete on public.settings to authenticated;
