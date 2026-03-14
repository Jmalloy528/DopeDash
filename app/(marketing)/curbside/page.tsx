export default function CurbsidePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-5xl">Curbside Pickup</h1>
      <p className="mt-4 text-black/70">Reserve your products, schedule a pickup window, and collect without leaving your car.</p>
      <div className="mt-8 space-y-4">
        {[
          'Place your order and choose curbside at checkout.',
          'Receive confirmation and pickup QR code.',
          'Arrive and tap “I’m here” for handoff notification.',
          'Team verifies ID and completes secure handoff.'
        ].map((line) => (
          <div key={line} className="rounded-2xl border border-black/10 bg-white p-5 text-black/80">{line}</div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-brass/35 bg-white p-6">
        <h2 className="font-display text-2xl">Pickup status demo</h2>
        <div className="mt-4 grid gap-2 text-sm md:grid-cols-4">
          {['Order Packed', 'Driver Ready', 'Customer Arrived', 'Completed'].map((s, i) => (
            <div key={s} className={`rounded-xl px-4 py-3 ${i < 3 ? 'bg-ink text-shell' : 'bg-black/5'}`}>{s}</div>
          ))}
        </div>
      </div>
    </main>
  );
}
