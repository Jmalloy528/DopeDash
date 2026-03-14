import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-black/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-xl">DOPE DASH</p>
          <p className="mt-2 text-sm text-black/65">Premium multi-brand cannabis marketplace for New York.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Platform</p>
          <Link href="/shop" className="block text-black/70 hover:text-black">Marketplace</Link>
          <Link href="/delivery" className="block text-black/70 hover:text-black">Delivery</Link>
          <Link href="/curbside" className="block text-black/70 hover:text-black">Curbside</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Company</p>
          <Link href="/about" className="block text-black/70 hover:text-black">About</Link>
          <Link href="/partner" className="block text-black/70 hover:text-black">Partner With Us</Link>
          <Link href="/contact" className="block text-black/70 hover:text-black">Contact</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Compliance</p>
          <p className="text-black/70">21+ only. Valid government ID required for delivery and pickup.</p>
          <p className="text-black/70">Products not evaluated by FDA.</p>
        </div>
      </div>
    </footer>
  );
}
