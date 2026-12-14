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
      className={`group flex items-center gap-2.5 whitespace-nowrap rounded-md px-2 py-1 text-sm font-medium transition ${
        active ? "text-brand-600" : "text-[#414552] hover:text-[#1a1f36]"
      }`}
    >
      <span className={active ? "text-brand-600" : "text-[#687385] group-hover:text-[#414552]"}>{children}</span>
      {soon && <span className="ml-auto rounded bg-[#ebeef1] px-1.5 py-px text-[10px] font-semibold uppercase tracking-wide text-[#687385]">Pronto</span>}
    </Link>
  );
}

const TITLES: [string, string][] = [
  ["/radar", "Radar"],
  ["/proyecto", "El proyecto"],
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
      <span className="truncate text-[#687385]">{workspace ?? "RadarTech"}</span>
      <span className="text-[#c0c8d2]" aria-hidden="true">/</span>
      <span className="truncate font-medium text-[#1a1f36]">{title}</span>
    </nav>
  );
}
