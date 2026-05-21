import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "../siteContent";
import NotFoundPage from "./NotFoundPage";

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const service = services.find((item) => item.slug === serviceSlug);

  if (!service) {
    return <NotFoundPage />;
  }

  return (
    <main>
      <section className="bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[1fr_320px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">{service.eyebrow}</p>
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-normal text-white">{service.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{service.summary}</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-200">
              Request a consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.05] p-6">
            <service.icon className="h-12 w-12 text-cyan-200" />
            <div className="mt-6 grid gap-2">
              {service.metrics.map((metric) => (
                <span key={metric} className="rounded-md bg-slate-950/60 px-3 py-2 text-sm text-slate-200">{metric}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14">
        <h2 className="font-display text-3xl font-semibold text-white">What is included</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {service.bullets.map((bullet) => (
            <div key={bullet} className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
              <CheckCircle2 className="h-5 w-5 text-cyan-200" />
              <p className="mt-4 text-sm leading-6 text-slate-300">{bullet}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
