import Link from 'next/link';
import { AgeGate } from '@/components/age-gate';
import { BrandCard } from '@/components/brand-card';
import { ProductCard } from '@/components/product-card';
import { brands, categories, products } from '@/data/mock-data';

export default function HomePage() {
  return (
    <main>
      <AgeGate />
      <section className="mx-auto mt-8 max-w-7xl px-6 pb-20 pt-10">
        <p className="text-xs uppercase tracking-[0.2em] text-brass">Premium delivery & curbside · New York</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight md:text-7xl">
          The curated cannabis marketplace for modern city living.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-black/70">
          DOPE DASH brings New York&apos;s most respected independent cannabis brands into one luxury shopping experience.
          Choose rapid delivery or seamless curbside pickup.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="rounded-full bg-ink px-6 py-3 text-sm text-shell">Shop Marketplace</Link>
          <Link href="/partner" className="rounded-full border border-black/20 px-6 py-3 text-sm">Partner With Us</Link>
        </div>
      </section>

      <section id="brands" className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-3xl">Featured Independent Brands</h2>
          <Link href="/shop" className="text-sm text-black/70 underline-offset-4 hover:underline">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {brands.map((brand) => (
            <BrandCard key={brand.slug} brand={brand} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="font-display text-3xl">Shop by Category</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button key={category} className="rounded-full border border-black/15 bg-white px-5 py-2 text-sm">
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="font-display text-3xl">Featured Products</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-10 md:grid-cols-2">
        <div className="rounded-3xl bg-ink p-8 text-shell">
          <h3 className="font-display text-3xl">Delivery</h3>
          <p className="mt-3 text-shell/75">Order before 9PM and receive door-to-door delivery with live ETA tracking.</p>
          <Link href="/delivery" className="mt-5 inline-block text-sm underline">How it works</Link>
        </div>
        <div className="rounded-3xl bg-white p-8">
          <h3 className="font-display text-3xl">Curbside Pickup</h3>
          <p className="mt-3 text-black/70">Schedule pickup windows, check-in from your phone, and skip the line.</p>
          <Link href="/curbside" className="mt-5 inline-block text-sm underline">See pickup flow</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-black/10 bg-white p-10 text-center">
          <h3 className="font-display text-4xl">Compliance & Trust</h3>
          <p className="mx-auto mt-4 max-w-3xl text-black/70">
            Licensed partners, age-verified checkout, ID confirmation at handoff, and region-aware delivery rules.
          </p>
        </div>
      </section>
    </main>
  );
}
