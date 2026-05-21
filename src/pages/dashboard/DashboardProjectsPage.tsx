const projects = [
  ["BLG-104", "Single-cell atlas", "Analysis in progress"],
  ["BLG-118", "Proteogenomics cohort", "Client review"],
  ["BLG-127", "Response biomarker panel", "Planning"],
];

export default function DashboardProjectsPage() {
  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700">Projects</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">Project workspaces</h1>
      <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white">
        {projects.map(([id, name, status]) => (
          <div key={id} className="grid gap-2 border-b border-slate-100 p-5 last:border-b-0 md:grid-cols-[120px_1fr_180px]">
            <span className="font-mono text-sm text-slate-500">{id}</span>
            <span className="font-semibold">{name}</span>
            <span className="text-sm text-cyan-800">{status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
