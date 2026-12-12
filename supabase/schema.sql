-- =====================================================================
-- Photographer Portfolio — Supabase schema
-- Run this whole file once in: Supabase Dashboard → SQL Editor → New query
-- =====================================================================

-- ---------- Admins ----------
-- Only users listed here can edit the website.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------- Site settings (single row) ----------
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  site_name text not null default 'Your Name Photography',
  tagline text not null default 'Capturing moments that last forever',
  hero_image_url text,
  about_title text not null default 'About Me',
  about_text text not null default 'Tell your story here. Who you are, what you shoot, and why you love it.',
  about_image_url text,
  email text,
  phone text,
  location text,
  instagram text,
  facebook text,
  tiktok text,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

-- ---------- Categories (e.g. Weddings, Portraits, Events) ----------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- Photos ----------
create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  image_url text not null,
  storage_path text,
  category_id uuid references public.categories (id) on delete set null,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- Services / packages ----------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price text,
  duration text,
  description text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- Bookings (submitted by visitors) ----------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service_id uuid references public.services (id) on delete set null,
  preferred_date date,
  message text,
  status text not null default 'new' check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.admins        enable row level security;
alter table public.site_settings enable row level security;
alter table public.categories    enable row level security;
alter table public.photos        enable row level security;
alter table public.services      enable row level security;
alter table public.bookings      enable row level security;

-- Admins table: an admin can see that they are an admin
drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins
  for select using (user_id = auth.uid());

-- Public content: everyone reads, only admins write
do $$
declare t text;
begin
  foreach t in array array['site_settings', 'categories', 'photos', 'services'] loop
    execute format('drop policy if exists "public read" on public.%I', t);
    execute format('create policy "public read" on public.%I for select using (true)', t);
    execute format('drop policy if exists "admin write" on public.%I', t);
    execute format('create policy "admin write" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Bookings: anyone can submit, only admins can view/manage
drop policy if exists "anyone can book" on public.bookings;
create policy "anyone can book" on public.bookings
  for insert with check (status = 'new');

drop policy if exists "admin manage bookings" on public.bookings;
create policy "admin manage bookings" on public.bookings
  for all using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
-- Storage bucket for photos
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

drop policy if exists "photos public read" on storage.objects;
create policy "photos public read" on storage.objects
  for select using (bucket_id = 'photos');

drop policy if exists "photos admin insert" on storage.objects;
create policy "photos admin insert" on storage.objects
  for insert with check (bucket_id = 'photos' and public.is_admin());

drop policy if exists "photos admin update" on storage.objects;
create policy "photos admin update" on storage.objects
  for update using (bucket_id = 'photos' and public.is_admin());

drop policy if exists "photos admin delete" on storage.objects;
create policy "photos admin delete" on storage.objects
  for delete using (bucket_id = 'photos' and public.is_admin());

-- Starter categories (edit or delete them in the admin panel)
insert into public.categories (name, slug, sort_order) values
  ('Portraits', 'portraits', 1),
  ('Weddings', 'weddings', 2),
  ('Events', 'events', 3)
on conflict (slug) do nothing;

-- =====================================================================
-- AFTER running this file:
-- 1. Authentication → Users → "Add user" → create your brother's login
--    (email + password, tick "Auto confirm user").
-- 2. Authentication → Sign In / Providers → turn OFF "Allow new users to sign up".
-- 3. Run this, using his email, to make him an admin:
--
--    insert into public.admins (user_id)
--    select id from auth.users where email = 'HIS_EMAIL_HERE';
-- =====================================================================
