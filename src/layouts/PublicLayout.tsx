import { Link, NavLink, Outlet } from "react-router-dom";
import { Dna } from "lucide-react";
import { navLinks } from "../siteContent";

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur">
        <nav className="mx-auto max-w-7xl px-5 py-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan-400 text-slate-950">
                <Dna className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold">BioLink Genomics</span>
                <span className="block text-xs text-cyan-200/80">Translational bioinformatics</span>
              </span>
            </Link>
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <NavItem key={link.to} label={link.label} to={link.to} />
              ))}
            </div>
          </div>
          <div className="mt-4 flex gap-1 overflow-x-auto pb-1 md:hidden">
            {navLinks.map((link) => (
              <NavItem key={link.to} label={link.label} to={link.to} />
            ))}
          </div>
        </nav>
      </header>
      <Outlet />
      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl font-semibold">BioLink Genomics</p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Research-grade genomics, multi-omics, and biomarker analytics for teams turning molecular data into decisions.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Explore</p>
            <div className="mt-3 grid gap-2 text-sm text-slate-400">
              <Link to="/services" className="hover:text-cyan-200">Services</Link>
              <Link to="/case-studies" className="hover:text-cyan-200">Case Studies</Link>
              <Link to="/about" className="hover:text-cyan-200">About</Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Start</p>
            <div className="mt-3 grid gap-2 text-sm text-slate-400">
              <Link to="/contact" className="hover:text-cyan-200">Request a consultation</Link>
              <Link to="/login" className="hover:text-cyan-200">Client login</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ label, to }: { label: string; to: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `whitespace-nowrap rounded-md px-3 py-2 text-sm transition ${
          isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
