import { logout } from "@/app/login/actions";
import { Logo } from "@/components/logo";
import { NavLink } from "@/components/nav-link";

const icon = "h-4 w-4 shrink-0";
const NAV = [
  {
    href: "/",
    label: "Radar",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className={icon} aria-hidden="true">
        <circle cx="10" cy="10" r="7" /><circle cx="10" cy="10" r="3" /><path d="M10 10l5-5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/sistema",
    label: "Sistema",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className={icon} aria-hidden="true">
        <rect x="3" y="3" width="14" height="5" rx="1.5" /><rect x="3" y="12" width="14" height="5" rx="1.5" /><path d="M6 5.5h.01M6 14.5h.01" strokeLinecap="round" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    href: "/cambios",
    label: "Cambios",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className={icon} aria-hidden="true">
        <path d="M5 4h10M5 8h10M5 12h6M5 16h4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="flex shrink-0 flex-col gap-6 border-b border-slate-200 bg-slate-50/80 p-4 backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:border-b-0 lg:border-r lg:p-5">
        <Logo />
        <nav aria-label="Principal" className="flex gap-1 lg:flex-col">
          {NAV.map((n) => (
            <NavLink key={n.href} href={n.href}>
              {n.icon}
              {n.label}
            </NavLink>
          ))}
        </nav>
        <form action={logout} className="lg:mt-auto">
          <button className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-500 transition hover:bg-white hover:text-slate-900">
            Cerrar sesión
          </button>
        </form>
      </aside>
      <main className="min-w-0 flex-1 px-5 py-8 sm:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
