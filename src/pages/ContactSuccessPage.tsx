import { Link } from "react-router-dom";

export default function ContactSuccessPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Request received</p>
      <h1 className="mt-4 font-display text-5xl font-semibold text-white">Thank you</h1>
      <p className="mt-5 text-lg leading-8 text-slate-300">
        Your consultation request has been routed through the local prototype flow.
      </p>
      <Link to="/" className="mt-8 inline-flex rounded-md bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-200">Return home</Link>
    </main>
  );
}
