"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children, soon = false }: { href: string; children: React.ReactNode; soon?: boolean }) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group flex items-center gap-3 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition ${
        active ? "bg-white text-brand-700 shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
      }`}
    >
      <span className={active ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"}>{children}</span>
      {soon && <span className="ml-auto rounded-full bg-slate-200/70 px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide text-slate-500">Pronto</span>}
    </Link>
  );
}

const TITLES: [string, string][] = [
  ["/radar", "Radar"],
  ["/videos", "Vídeos"],
  ["/tiendas", "Tiendas"],
  ["/ingresos", "Ingresos"],
  ["/sistema", "Sistema"],
  ["/cambios", "Cambios"],
  ["/cuenta", "Mi cuenta"],
];

export function Breadcrumb({ workspace }: { workspace: string | null }) {
  const pathname = usePathname();
  const title = TITLES.find(([p]) => pathname.startsWith(p))?.[1] ?? "Resumen";
  return (
    <nav aria-label="Ruta" className="flex min-w-0 items-center gap-2 text-sm">
      <span className="truncate text-slate-500">{workspace ?? "RadarTech"}</span>
      <span className="text-slate-300" aria-hidden="true">/</span>
      <span className="truncate font-medium text-slate-900">{title}</span>
    </nav>
  );
}
