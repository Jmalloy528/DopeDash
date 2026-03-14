export default function PartnerPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-5xl">Partner With DOPE DASH</h1>
      <p className="mt-4 max-w-3xl text-black/70">Join a premium marketplace that helps independent brands scale distribution, visibility, and recurring revenue.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {['Premium merchandising', 'City-wide logistics', 'Performance insights'].map((benefit) => (
          <div key={benefit} className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl">{benefit}</h2>
            <p className="mt-2 text-sm text-black/70">Built-in growth tools plus curated storefront placements across homepage, search, and collection pages.</p>
          </div>
        ))}
      </div>

      <form className="mt-10 grid gap-4 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-2">
        <input className="rounded-xl border border-black/15 px-4 py-3" placeholder="Brand name" />
        <input className="rounded-xl border border-black/15 px-4 py-3" placeholder="Website" />
        <input className="rounded-xl border border-black/15 px-4 py-3" placeholder="Contact name" />
        <input className="rounded-xl border border-black/15 px-4 py-3" placeholder="Email" />
        <textarea className="rounded-xl border border-black/15 px-4 py-3 md:col-span-2" rows={4} placeholder="Tell us about your product line and target audience" />
        <button className="rounded-xl bg-ink px-5 py-3 text-shell md:col-span-2">Submit application</button>
      </form>
    </main>
  );
}
