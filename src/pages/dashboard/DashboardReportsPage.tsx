const reports = ["Single-cell QC summary", "Spatial neighborhood findings", "Biomarker model validation"];

export default function DashboardReportsPage() {
  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700">Reports</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">Reports</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {reports.map((report) => (
          <article key={report} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl font-semibold">{report}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">Prototype report card. Connect secure file storage before production downloads.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
