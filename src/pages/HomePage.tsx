import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical } from "lucide-react";
import { capabilities, services } from "../siteContent";

export default function HomePage() {
  return (
    <main>
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,#164e63_0,#0f172a_36%,#020617_74%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">Bioinformatics for translational teams</p>
            <h1 className="mt-5 font-display text-5xl font-semibold tracking-normal text-white md:text-7xl">
              BioLink Genomics
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Connect complex molecular data to clear, defensible research decisions across single-cell, spatial, multi-omics, and biomarker discovery programs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-200">
                Request a consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
                Explore services
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.06] p-6 shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <FlaskConical className="h-6 w-6 text-cyan-200" />
              <p className="font-display text-xl font-semibold">Analysis operating model</p>
            </div>
            <div className="mt-6 grid gap-4">
              {["Design the study", "Process the data", "Find the biology", "Report the decision"].map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-md bg-slate-950/50 p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-md bg-cyan-300 font-semibold text-slate-950">{index + 1}</span>
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <Link key={service.slug} to={`/services/${service.slug}`} className="rounded-lg border border-white/10 bg-white/[0.04] p-6 transition hover:border-cyan-300/50 hover:bg-white/[0.07]">
              <service.icon className="h-8 w-8 text-cyan-200" />
              <h2 className="mt-5 font-display text-2xl font-semibold">{service.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{service.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200">
                Learn more
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-14 md:grid-cols-4">
          {capabilities.map((item) => (
            <div key={item.title}>
              <item.icon className="h-7 w-7 text-cyan-200" />
              <h3 className="mt-4 font-display text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
