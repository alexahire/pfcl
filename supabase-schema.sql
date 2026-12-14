-- =====================================================================
-- PCFL Pest Control CMS — Supabase PostgreSQL Schema & Security Policies
-- Run this script once in Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

-- 1. Global Singleton Content (homePage, siteSettings)
create table if not exists public.cms_globals (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Dynamic & Location Pages (Published + Drafts)
create table if not exists public.cms_pages (
  id text primary key,
  slug text unique not null,
  title text not null,
  status text not null default 'draft' check (status in ('published', 'draft')),
  page_type text not null default 'location' check (page_type in ('location', 'custom')),
  city_name text default '',
  state_name text default '',
  show_in_navbar boolean not null default false,
  show_in_footer boolean not null default true,
  nav_label text default '',
  nav_order integer not null default 10,
  seo_title text default '',
  seo_description text default '',
  seo_keywords text default '',
  sections jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_cms_pages_status_order on public.cms_pages (status, nav_order);
create index if not exists idx_cms_pages_slug on public.cms_pages (slug);

-- 3. Blog Posts (Published + Drafts)
create table if not exists public.cms_posts (
  id text primary key,
  slug text unique not null,
  title text not null,
  status text not null default 'draft' check (status in ('published', 'draft')),
  published_at timestamptz not null default now(),
  featured_image text default '',
  featured_image_alt text default '',
  excerpt text default '',
  category text default 'General',
  author_name text default 'PCFL Expert Team',
  author_role text default 'Certified Pest Control Specialists',
  read_time integer not null default 4,
  featured boolean not null default false,
  seo_title text default '',
  seo_description text default '',
  seo_keywords text default '',
  content_blocks jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists idx_cms_posts_status_date on public.cms_posts (status, published_at desc);
create index if not exists idx_cms_posts_slug on public.cms_posts (slug);

-- 4. Enable Row Level Security (RLS)
alter table public.cms_globals enable row level security;
alter table public.cms_pages enable row level security;
alter table public.cms_posts enable row level security;

-- Globals policies: public read, authenticated admin write
drop policy if exists "Public can read cms_globals" on public.cms_globals;
create policy "Public can read cms_globals"
  on public.cms_globals for select
  using (true);

drop policy if exists "Authenticated admin can write cms_globals" on public.cms_globals;
create policy "Authenticated admin can write cms_globals"
  on public.cms_globals for all
  to authenticated
  using (true)
  with check (true);

-- Pages policies: public reads ONLY published pages; authenticated admin manages all (published + drafts)
drop policy if exists "Public can read published pages" on public.cms_pages;
create policy "Public can read published pages"
  on public.cms_pages for select
  using (status = 'published' or auth.role() = 'authenticated');

drop policy if exists "Authenticated admin can insert pages" on public.cms_pages;
create policy "Authenticated admin can insert pages"
  on public.cms_pages for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update pages" on public.cms_pages;
create policy "Authenticated admin can update pages"
  on public.cms_pages for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete pages" on public.cms_pages;
create policy "Authenticated admin can delete pages"
  on public.cms_pages for delete
  to authenticated
  using (true);

-- Posts policies: public reads ONLY published posts; authenticated admin manages all
drop policy if exists "Public can read published posts" on public.cms_posts;
create policy "Public can read published posts"
  on public.cms_posts for select
  using (status = 'published' or auth.role() = 'authenticated');

drop policy if exists "Authenticated admin can insert posts" on public.cms_posts;
create policy "Authenticated admin can insert posts"
  on public.cms_posts for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update posts" on public.cms_posts;
create policy "Authenticated admin can update posts"
  on public.cms_posts for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete posts" on public.cms_posts;
create policy "Authenticated admin can delete posts"
  on public.cms_posts for delete
  to authenticated
  using (true);

-- 5. Public Media Storage Bucket for Admin Uploads
insert into storage.buckets (id, name, public)
values ('cms-media', 'cms-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view cms-media" on storage.objects;
create policy "Public can view cms-media"
  on storage.objects for select
  using (bucket_id = 'cms-media');

drop policy if exists "Authenticated admin can upload cms-media" on storage.objects;
create policy "Authenticated admin can upload cms-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'cms-media');

drop policy if exists "Authenticated admin can update cms-media" on storage.objects;
create policy "Authenticated admin can update cms-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'cms-media');

drop policy if exists "Authenticated admin can delete cms-media" on storage.objects;
create policy "Authenticated admin can delete cms-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'cms-media');
