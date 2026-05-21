import { Link, NavLink, Outlet } from "react-router-dom";
import { BarChart3, FileText, FolderKanban, Home, LogOut, Settings } from "lucide-react";

const items = [
  { label: "Overview", to: "/dashboard", icon: Home },
  { label: "Projects", to: "/dashboard/projects", icon: FolderKanban },
  { label: "Reports", to: "/dashboard/reports", icon: FileText },
  { label: "Settings", to: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-950 md:grid md:grid-cols-[260px_1fr]">
      <aside className="border-r border-slate-200 bg-white p-5">
        <Link to="/" className="flex items-center gap-3 font-display text-lg font-semibold">
          <BarChart3 className="h-6 w-6 text-cyan-600" />
          BioLink Portal
        </Link>
        <nav className="mt-8 grid gap-2">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-cyan-50 text-cyan-800" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
          <Link to="/" className="mt-6 flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
            <LogOut className="h-4 w-4" />
            Logout
          </Link>
        </nav>
      </aside>
      <main className="p-5 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
