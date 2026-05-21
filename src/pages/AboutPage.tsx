import SectionHeader from "../components/SectionHeader";

export default function AboutPage() {
  return (
    <main>
      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-5 py-16">
          <SectionHeader
            eyebrow="About"
            title="A genomics partner for rigorous, readable science"
            text="BioLink Genomics helps research teams make sense of complex assay data with a practical blend of computational biology, statistics, and product-minded reporting."
          />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <h2 className="font-display text-3xl font-semibold text-white">How we work</h2>
          <p className="mt-4 leading-7 text-slate-300">
            We start with the biological question, translate it into a transparent analysis plan, and keep every output connected to the decision it needs to support.
          </p>
        </div>
        <div className="grid gap-4">
          {["Reproducible workflows", "Biologist-readable interpretation", "Secure client collaboration", "Decision-focused reporting"].map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-5 font-semibold text-slate-100">{item}</div>
          ))}
        </div>
      </section>
    </main>
  );
}
