import Image from 'next/image';
import Link from 'next/link';
import { Brand } from '@/data/mock-data';

export function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link href={`/brands/${brand.slug}`} className="group block overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
      <div className="relative h-44">
        <Image src={brand.banner} alt={brand.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-[0.18em] text-brass">{brand.accent}</p>
        <h3 className="mt-1 font-display text-2xl">{brand.name}</h3>
        <p className="mt-2 text-sm text-black/65">{brand.story}</p>
      </div>
    </Link>
  );
}
