# DOPE DASH

DOPE DASH is a premium multi-brand cannabis marketplace concept built with Next.js + Tailwind CSS. It showcases a luxury New York-inspired storefront, multi-brand shopping, delivery + curbside workflows, and a sample admin control panel.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Node.js runtime
- Stripe-ready checkout architecture (UI hooks for delivery/pickup and cart)
- Data layer can be connected to PostgreSQL or Supabase

## Included Features

- Age verification gate
- Home page with premium marketing copy and curated sections
- Marketplace page with filter/search UI
- Dynamic brand pages
- Dynamic product pages
- Delivery and curbside explainer pages
- Partner onboarding page + vendor form
- About + Contact pages
- Admin dashboard mock (brands, products, orders, applications)
- Reusable UI components
- Sample independent brand and product data

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run local dev server:

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build
   ```

4. Run lint checks:

   ```bash
   npm run lint
   ```

## Suggested Next Steps

- Replace mock data in `data/mock-data.ts` with Supabase/PostgreSQL tables.
- Add authentication (e.g. NextAuth) for customer accounts and vendor/admin roles.
- Integrate Stripe checkout + taxes by zone.
- Add cart persistence and order tracking APIs.
- Add CMS controls for hero, featured brands, and promotional banners.
