import { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // AUTH TODO: THIS LOGIN CURRENTLY ROUTES TO THE DASHBOARD WITHOUT REAL AUTHENTICATION. CONNECT SUPABASE, AUTH0, FIREBASE, CLERK, FLASK, OR ANOTHER AUTH PROVIDER BEFORE PRODUCTION.
    navigate("/dashboard");
  };

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[0.9fr_1.1fr]">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Client login</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-white">Access your project workspace</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Prototype portal access for project status, reports, and account settings.
        </p>
      </section>
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-6">
        <label className="grid gap-2 text-sm font-medium text-slate-200">
          Email
          <input required type="email" className="rounded-md border border-white/10 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-300" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-200">
          Password
          <input required type="password" className="rounded-md border border-white/10 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-300" />
        </label>
        <button className="rounded-md bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-200">Sign in</button>
      </form>
    </main>
  );
}
