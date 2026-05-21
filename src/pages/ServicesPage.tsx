import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { services } from "../siteContent";

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <SectionHeader
            eyebrow="Services"
            title="Analysis services built for molecular complexity"
            text="From assay planning through executive reporting, BioLink Genomics supports teams that need rigorous analysis without burying the signal."
          />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-14">
        {services.map((service) => (
          <article key={service.slug} className="grid gap-6 rounded-lg border border-white/10 bg-white/[0.04] p-6 md:grid-cols-[220px_1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">{service.eyebrow}</p>
              <service.icon className="mt-5 h-10 w-10 text-cyan-200" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-white">{service.title}</h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-300">{service.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.metrics.map((metric) => (
                  <span key={metric} className="rounded-md border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">{metric}</span>
                ))}
              </div>
            </div>
            <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 rounded-md bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-200">
              Learn more
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
