import Link from 'next/link';

const links = [
  ['Shop', '/shop'],
  ['Brands', '/shop#brands'],
  ['Delivery', '/delivery'],
  ['Curbside', '/curbside'],
  ['Partner With Us', '/partner']
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-shell/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
          DOPE DASH
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-brass">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 text-sm">
          <Link href="/admin" className="rounded-full border border-black/10 px-4 py-2 hover:border-black/30">
            Admin
          </Link>
          <button className="rounded-full bg-ink px-4 py-2 text-shell">Cart (2)</button>
        </div>
      </div>
    </header>
  );
}
