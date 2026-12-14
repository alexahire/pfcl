# PCFL Pest Control Website + Supabase CMS Setup Guide

This project uses **Supabase (PostgreSQL + Auth + Storage)** so that every page, blog post, or Home Page change published from `/admin` goes live immediately for **all visitors**, updates **`/sitemap.xml`** automatically, and serves **crawler-friendly HTML** for Google indexing via Netlify Edge Functions.

---

## 5-Step Developer Setup (Takes ~10 Minutes)

### Step 1: Create a Free Supabase Project & Run Schema
1. Go to [supabase.com](https://supabase.com) and create a new project (e.g., `pcfl-cms`).
2. Open **SQL Editor → New Query** inside Supabase.
3. Copy and paste the full contents of **`supabase-schema.sql`** (included in this project root) and click **Run**.
   - This automatically creates `cms_globals`, `cms_pages`, `cms_posts`, Row-Level Security (RLS) policies (only published items are public; drafts stay hidden), and the `cms-media` Storage bucket.

### Step 2: Create the Admin User Account
1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create new user**.
2. Enter your Admin Email (e.g. `admin@pcfl.in`) and a strong password, and check **Auto Confirm User**.
   - These exact credentials will be used to sign in at `https://pcfl.in/admin`.

### Step 3: Add Environment Variables
1. In Supabase Dashboard, go to **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public key** → `VITE_SUPABASE_ANON_KEY`
2. Add both variables in **Netlify Dashboard → Site configuration → Environment variables**:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
   *(For local development, copy `.env.example` to `.env` and paste the same two values.)*

### Step 4: Deploy & 1-Click Initial Database Sync
1. Push this code to GitHub and deploy on Netlify (Netlify automatically builds `dist/` and deploys `netlify/functions/sitemap.mjs` + `netlify/edge-functions/crawler-seo.ts`).
2. Open **`https://pcfl.in/admin`** and log in with the Admin Email & Password you created in Step 2.
3. On the Dashboard Overview banner, click **"Sync Initial Pages"** once.
   - All existing Home Page content, Site Settings, MP & Odisha Location Pages (Published + Drafts), and Blog Articles will immediately sync into Supabase.

### Step 5: Submit Dynamic Sitemap to Google Search Console
1. In Google Search Console for `pcfl.in`, submit **`https://pcfl.in/sitemap.xml`**.
2. Whenever you publish a new city page or blog post from `/admin`, it is immediately accessible to all users, added to `/sitemap.xml`, and served with full SEO meta tags & semantic HTML to Googlebot.
