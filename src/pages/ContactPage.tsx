import { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeader from "../components/SectionHeader";

export default function ContactPage() {
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // BACKEND TODO: THIS FORM CURRENTLY REDIRECTS TO SUCCESS ONLY. CONNECT TO FORMSPREE, NETLIFY FORMS, SUPABASE, FLASK, FASTAPI, OR ANOTHER BACKEND FOR REAL SUBMISSIONS.
    navigate("/contact/success");
  };

  return (
    <main>
      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <SectionHeader
            eyebrow="Contact"
            title="Tell us about your data challenge"
            text="Share the assay type, research question, timeline, and what decision the analysis needs to support."
          />
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-14">
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <label className="grid gap-2 text-sm font-medium text-slate-200">
            Name
            <input required className="rounded-md border border-white/10 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-300" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-200">
            Email
            <input required type="email" className="rounded-md border border-white/10 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-300" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-200">
            Project details
            <textarea required rows={6} className="rounded-md border border-white/10 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-300" />
          </label>
          <button className="rounded-md bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-200">Submit request</button>
        </form>
      </section>
    </main>
  );
}
