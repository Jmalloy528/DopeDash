import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/mock-data';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="gradient-card overflow-hidden rounded-3xl border border-black/5 shadow-luxe transition hover:-translate-y-1">
      <div className="relative h-56">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="space-y-3 p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-black/55">{product.brand}</p>
        <h3 className="font-display text-xl">{product.name}</h3>
        <p className="text-sm text-black/70">{product.potency} · {product.type}</p>
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold">${product.price}</p>
          <Link href={`/products/${product.slug}`} className="rounded-full border border-black/10 px-4 py-2 text-sm hover:border-black/30">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
