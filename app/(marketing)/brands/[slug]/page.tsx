import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/product-card';
import { brands, products } from '@/data/mock-data';

export default function BrandPage({ params }: { params: { slug: string } }) {
  const brand = brands.find((item) => item.slug === params.slug);
  if (!brand) return notFound();

  const brandProducts = products.filter((item) => item.brand === brand.name);

  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <div className="relative h-72 overflow-hidden rounded-3xl">
        <Image src={brand.banner} alt={brand.name} fill className="object-cover" />
      </div>
      <p className="mt-8 text-xs uppercase tracking-[0.2em] text-brass">{brand.accent}</p>
      <h1 className="mt-2 font-display text-5xl">{brand.name}</h1>
      <p className="mt-4 max-w-3xl text-black/70">{brand.story}</p>

      <div className="mt-10 rounded-3xl bg-ink p-8 text-shell">
        <h2 className="font-display text-3xl">Brand Story</h2>
        <p className="mt-3 text-shell/75">DOPE DASH partners with {brand.name} to deliver consistent quality, premium merchandising, and city-wide discovery.</p>
      </div>

      <h2 className="mt-12 font-display text-3xl">Featured Collection</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {brandProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </main>
  );
}
