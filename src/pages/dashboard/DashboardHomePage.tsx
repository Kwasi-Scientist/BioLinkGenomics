import { dashboardStats } from "../../siteContent";

export default function DashboardHomePage() {
  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700">Overview</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">Client dashboard</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <stat.icon className="h-6 w-6 text-cyan-700" />
            <p className="mt-5 text-3xl font-semibold">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="font-display text-2xl font-semibold">Recent activity</h2>
        <div className="mt-5 grid gap-3 text-sm text-slate-600">
          <p>Single-cell QC report prepared for review.</p>
          <p>Multi-omics integration workspace updated.</p>
          <p>Biomarker model validation notes added.</p>
        </div>
      </div>
    </section>
  );
}
