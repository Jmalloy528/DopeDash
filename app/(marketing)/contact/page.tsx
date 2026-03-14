export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-5xl">Contact & Support</h1>
      <p className="mt-4 text-black/70">Customer support is available daily from 9AM–11PM ET.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-3 rounded-3xl border border-black/10 bg-white p-6">
          <h2 className="font-display text-3xl">FAQ</h2>
          <p><span className="font-semibold">Do I need ID?</span> Yes, valid government ID is required at delivery or pickup.</p>
          <p><span className="font-semibold">Can I schedule delivery?</span> Yes, select a preferred delivery window at checkout.</p>
          <p><span className="font-semibold">Can brands apply?</span> Absolutely — visit Partner With Us to submit onboarding details.</p>
        </div>
        <form className="grid gap-3 rounded-3xl border border-black/10 bg-white p-6">
          <input className="rounded-xl border border-black/15 px-4 py-3" placeholder="Name" />
          <input className="rounded-xl border border-black/15 px-4 py-3" placeholder="Email" />
          <textarea rows={4} className="rounded-xl border border-black/15 px-4 py-3" placeholder="How can we help?" />
          <button className="rounded-xl bg-ink px-5 py-3 text-shell">Send Message</button>
        </form>
      </div>
    </main>
  );
}
