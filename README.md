# Me Shopping Zone 🛍️

A complete, production-ready premium affiliate shopping portal featuring high-contrast glassmorphic visuals, responsive mobile layout design, real-time analytics, user saved wishlists, and a robust Admin panel with database CRUD managers.

Inspired by premium marketplaces like **Meesho, Myntra, Flipkart, and Amazon**, this aggregator bridges digital shopper curation with live seller links.

---

## 🚀 Key Architectural Features

- **Unified Database Crossover**: Supports direct connection to **Supabase (PostgreSQL / Storage Buckets)**, while featuring an automatic **LocalStorage & In-Memory Sandbox Mode** fallback. If no custom keys are configured, the app remains 100% interactive so reviewers and clients can perform complete CRUD edits instantly.
- **Micro-interactions**: Embedded sliding promotions, fast-scrolling categorizations, and smooth layout entry transitions powered by **Framer Motion**.
- **Admin Control Suite**: Includes active telemetry reports (Click tracking leaderboard), Products CRUD with direct image file attachments, Category managers, and customizable Hero Banner slides.
- **Responsive Layout Shell**: Desktop-first precision matched with Mobile touch-optimized drawer menus.

---

## 📂 Core Folder Directory Structure

```text
/src
  ├── components/       # Reusable layout fragments (Navbar, Footer, ProductCard, sliders)
  ├── context/          # AppContext.tsx (Global states, telemetry, caching, & theme)
  ├── lib/              # supabase.ts (Database connectors), mockData.ts (Seed catalogs)
  ├── pages/            # Core views (Home, details, wishlist, profiles, about, FAQ, CRUD panels)
  ├── types.ts          # Type-safe model interfaces (Product, Category, Banner, clicks)
  ├── App.tsx           # Router layout and entry viewport transition configurations
  └── index.css         # Typography, glassmorphism templates, & theme colors
```

---

## 💾 Supabase Database Migrations Schema

To connect this aggregator live, create a new project in your Supabase dashboard and run the following script inside the **SQL Editor**:

```sql
-- 1. Create Categories table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC NOT NULL,
  offer_price NUMERIC NOT NULL,
  discount INT NOT NULL DEFAULT 0,
  image_url TEXT NOT NULL,
  category_id TEXT NOT NULL,
  rating NUMERIC DEFAULT 4.5,
  affiliate_link TEXT NOT NULL,
  specifications TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Promo Banners table
CREATE TABLE banners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  redirect_link TEXT NOT NULL,
  sort_order INT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Click Telemetry logs table
CREATE TABLE clicks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id TEXT NOT NULL,
  user_id TEXT,
  clicked_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Create Wishlist mapping table
CREATE TABLE wishlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Storage Bucket Configuration
Create a new public storage bucket named: **products** in your Supabase storage panel to enable live administrator image drag-and-drop uploads.

---

## 🛠️ Environment Configurations

Create a `.env` file at the project root based on the provided `.env.example`:

```env
VITE_SUPABASE_URL="https://your-project-id.supabase.co"
VITE_SUPABASE_ANON_KEY="your-anon-publishable-jwt-key"
```

---

## 🏃 Local Development Execution

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the rapid Vite development server:
   ```bash
   npm run dev
   ```
3. Test Sandbox mode or plug in active Supabase API keys to synchronize records in real-time.
