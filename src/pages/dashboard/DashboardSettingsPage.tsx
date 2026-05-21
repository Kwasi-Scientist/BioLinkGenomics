export default function DashboardSettingsPage() {
  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-700">Settings</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">Account settings</h1>
      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="font-display text-2xl font-semibold">Prototype settings</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          Authentication, notification preferences, team access, and billing settings are placeholders in this local prototype.
        </p>
      </div>
    </section>
  );
}
