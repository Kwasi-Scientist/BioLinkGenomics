import SectionHeader from "../components/SectionHeader";
import { caseStudies } from "../siteContent";

export default function CaseStudiesPage() {
  return (
    <main>
      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <SectionHeader
            eyebrow="Case studies"
            title="Examples of molecular data turned into action"
            text="Representative project stories for discovery, translational, and clinical research teams."
          />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-14 md:grid-cols-3">
        {caseStudies.map((study) => (
          <article key={study.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
            <span className="rounded-md bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-100">{study.tag}</span>
            <h2 className="mt-5 font-display text-2xl font-semibold text-white">{study.title}</h2>
            <p className="mt-4 text-sm font-semibold leading-6 text-cyan-100">{study.result}</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">{study.detail}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
