export default function DeliveryPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-5xl">Delivery Experience</h1>
      <p className="mt-4 text-black/70">Fast, discrete, and premium. DOPE DASH services Manhattan, Brooklyn, and Queens with expanding zones.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {['Browse + Checkout', 'Driver Dispatch', 'ID Verified Handoff'].map((step, idx) => (
          <div key={step} className="rounded-3xl border border-black/10 bg-white p-6">
            <p className="text-sm text-brass">Step {idx + 1}</p>
            <h2 className="mt-1 font-display text-2xl">{step}</h2>
            <p className="mt-2 text-sm text-black/70">Designed for smooth delivery windows and real-time updates from order to door.</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-3xl bg-ink p-8 text-shell">
        <h2 className="font-display text-3xl">Check your address</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <input className="min-w-72 rounded-xl px-4 py-3 text-ink" placeholder="Enter delivery address" />
          <button className="rounded-xl bg-brass px-5 py-3 text-ink">Check Availability</button>
        </div>
        <p className="mt-3 text-sm text-shell/70">Average delivery timing: 35–60 minutes depending on location and demand.</p>
      </div>
    </main>
  );
}
