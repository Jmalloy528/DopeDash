import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/product-card';
import { products } from '@/data/mock-data';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((item) => item.slug === params.slug);
  if (!product) return notFound();

  const related = products.filter((item) => item.brand === product.brand && item.slug !== product.slug);

  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="relative h-[420px] overflow-hidden rounded-3xl bg-white">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-brass">{product.brand}</p>
          <h1 className="mt-3 font-display text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg text-black/70">{product.description}</p>
          <p className="mt-6 text-2xl font-semibold">${product.price}</p>
          <div className="mt-6 grid gap-3 rounded-2xl border border-black/10 bg-white p-4 text-sm">
            <p><span className="font-semibold">Type:</span> {product.type}</p>
            <p><span className="font-semibold">Category:</span> {product.category}</p>
            <p><span className="font-semibold">Potency:</span> {product.potency}</p>
          </div>
          <div className="mt-6 flex gap-3">
            <button className="rounded-full bg-ink px-5 py-3 text-sm text-shell">Delivery</button>
            <button className="rounded-full border border-black/20 px-5 py-3 text-sm">Curbside Pickup</button>
          </div>
        </div>
      </div>

      <h2 className="mt-14 font-display text-3xl">You may also like</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => <ProductCard key={item.slug} product={item} />)}
      </div>
    </main>
  );
}
