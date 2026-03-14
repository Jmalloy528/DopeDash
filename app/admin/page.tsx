const statCards = [
  ['Active Brands', '24'],
  ['Live Products', '482'],
  ['Orders Today', '126'],
  ['New Vendor Applications', '7']
];

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-5xl">Admin Dashboard</h1>
      <p className="mt-4 text-black/70">Manage catalog, merchandising, orders, and operations from one control center.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {statCards.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-black/10 bg-white p-5">
            <p className="text-sm text-black/60">{label}</p>
            <p className="mt-2 font-display text-4xl">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-black/10 bg-white p-6">
          <h2 className="font-display text-3xl">Catalog Management</h2>
          <ul className="mt-4 space-y-2 text-sm text-black/75">
            <li>• Create/edit brands and product listings</li>
            <li>• Curate homepage hero and featured placements</li>
            <li>• Set category visibility and promotional banners</li>
          </ul>
        </section>
        <section className="rounded-3xl border border-black/10 bg-white p-6">
          <h2 className="font-display text-3xl">Order & Fulfillment</h2>
          <ul className="mt-4 space-y-2 text-sm text-black/75">
            <li>• Track order states across delivery and curbside</li>
            <li>• Dispatch and reroute live drivers</li>
            <li>• Confirm ID checks and compliance events</li>
          </ul>
        </section>
      </div>

      <section className="mt-8 rounded-3xl border border-black/10 bg-white p-6">
        <h2 className="font-display text-3xl">Vendor Applications</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/10 text-black/55">
                <th className="py-2">Brand</th><th>Status</th><th>Category</th><th>Submitted</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black/5"><td className="py-3">Canal Leaf Co.</td><td>Reviewing</td><td>Flower</td><td>Today</td></tr>
              <tr className="border-b border-black/5"><td className="py-3">NoMad Nectar</td><td>Pending docs</td><td>Edibles</td><td>Yesterday</td></tr>
              <tr><td className="py-3">East Side Solvents</td><td>Approved</td><td>Concentrates</td><td>2 days ago</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
