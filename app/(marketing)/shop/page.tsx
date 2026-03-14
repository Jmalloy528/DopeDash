import { ProductCard } from '@/components/product-card';
import { brands, products } from '@/data/mock-data';

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-5xl">Marketplace</h1>
      <p className="mt-4 max-w-3xl text-black/70">Browse curated products from independent brands. Filter by potency, category, brand, and price.</p>

      <div className="mt-8 grid gap-4 rounded-3xl border border-black/10 bg-white p-5 md:grid-cols-5">
        <input placeholder="Search products" className="rounded-xl border border-black/10 px-4 py-2" />
        <select className="rounded-xl border border-black/10 px-4 py-2"><option>Brand</option>{brands.map((b)=><option key={b.slug}>{b.name}</option>)}</select>
        <select className="rounded-xl border border-black/10 px-4 py-2"><option>Category</option><option>Pre-Rolls</option><option>Edibles</option><option>Vapes</option></select>
        <select className="rounded-xl border border-black/10 px-4 py-2"><option>Potency</option><option>Low</option><option>Medium</option><option>High</option></select>
        <select className="rounded-xl border border-black/10 px-4 py-2"><option>Price</option><option>$0 - $30</option><option>$31 - $60</option><option>$61+</option></select>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </main>
  );
}
