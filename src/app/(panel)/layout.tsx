import Link from "next/link";
import { Suspense } from "react";
import { IconBell, IconBook, IconHome, IconList, IconMoney, IconRadar, IconServer, IconStore, IconVideo } from "@/components/icons";
import { Logo } from "@/components/logo";
import { Breadcrumb, NavLink } from "@/components/nav-link";
import { UserMenu } from "@/components/user-menu";
import { getPanelSession, initials, PLAN_LABEL, ROLE_LABEL } from "@/lib/panel/session";
import { createClient } from "@/lib/supabase/server";

const GROUPS = [
  {
    label: "General",
    items: [
      { href: "/", label: "Resumen", icon: <IconHome /> },
      { href: "/radar", label: "Radar", icon: <IconRadar /> },
    ],
  },
  {
    label: "Crecimiento",
    items: [
      { href: "/videos", label: "Vídeos", icon: <IconVideo />, soon: true },
      { href: "/tiendas", label: "Tiendas", icon: <IconStore />, soon: true },
      { href: "/ingresos", label: "Ingresos", icon: <IconMoney />, soon: true },
    ],
  },
  {
    label: "Sistema",
    items: [
      { href: "/sistema", label: "Estado y servicios", icon: <IconServer /> },
      { href: "/cambios", label: "Cambios", icon: <IconList /> },
    ],
  },
];

async function WorkspaceBadge() {
  const s = await getPanelSession();
  if (!s?.workspace) return <p className="px-2.5 text-xs text-slate-500">Sin espacio de trabajo</p>;
  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 shadow-sm">
      <span className="grid h-7 w-7 place-items-center rounded-md bg-slate-900 text-xs font-semibold text-white" aria-hidden="true">
        {s.workspace.name.slice(0, 1).toUpperCase()}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-slate-900">{s.workspace.name}</span>
        <span className="block text-xs text-slate-500">Plan {PLAN_LABEL[s.workspace.plan] ?? s.workspace.plan}</span>
      </span>
    </div>
  );
}

async function SidebarUser() {
  const s = await getPanelSession();
  if (!s) return null;
  return <UserMenu email={s.user.email} initials={initials(s.user.email)} workspace={s.workspace?.name ?? null} role={s.workspace ? ROLE_LABEL[s.workspace.role] ?? s.workspace.role : null} />;
}

async function TopbarRight() {
  const s = await getPanelSession();
  if (!s) return null;
  let open = 0;
  if (s.workspace) {
    const supabase = await createClient();
    const { count } = await supabase.from("alerts").select("id", { count: "exact", head: true }).eq("resolved", false);
    open = count ?? 0;
  }
  return (
    <div className="flex items-center gap-1.5">
      <Link
        href="/#alertas"
        aria-label={open ? `${open} alertas sin resolver` : "Sin alertas"}
        className="relative grid h-9 w-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
      >
        <IconBell className="h-[18px] w-[18px]" />
        {open > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" aria-hidden="true" />}
      </Link>
      <div className="lg:hidden">
        <UserMenu compact email={s.user.email} initials={initials(s.user.email)} workspace={s.workspace?.name ?? null} role={null} />
      </div>
    </div>
  );
}

async function TopbarBreadcrumb() {
  const s = await getPanelSession();
  return <Breadcrumb workspace={s?.workspace?.name ?? null} />;
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-50/80 lg:flex">
        <div className="space-y-4 p-4">
          <Logo className="px-1" />
          <Suspense fallback={<div className="h-[50px] animate-pulse rounded-lg bg-slate-200/70" />}>
            <WorkspaceBadge />
          </Suspense>
        </div>
        <nav aria-label="Principal" className="flex-1 space-y-6 overflow-y-auto px-4 py-2">
          {GROUPS.map((g) => (
            <div key={g.label}>
              <p className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{g.label}</p>
              <div className="space-y-0.5">
                {g.items.map((n) => (
                  <NavLink key={n.href} href={n.href} soon={"soon" in n && n.soon}>
                    <span className="flex items-center gap-3">{n.icon}<span className="text-slate-700 group-aria-[current=page]:text-brand-700">{n.label}</span></span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="space-y-2 border-t border-slate-200 p-3">
          <a href="https://github.com/victorhugocamposvazquez/radartech/blob/main/AGENTS.md" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-sm text-slate-500 transition hover:bg-white hover:text-slate-900">
            <IconBook /> Guía técnica
          </a>
          <Suspense fallback={<div className="h-12 animate-pulse rounded-lg bg-slate-200/70" />}>
            <SidebarUser />
          </Suspense>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="flex h-14 items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Logo className="lg:hidden" />
              <div className="hidden lg:block">
                <Suspense fallback={<span className="text-sm text-slate-400">RadarTech</span>}>
                  <TopbarBreadcrumb />
                </Suspense>
              </div>
            </div>
            <Suspense fallback={<div className="h-8 w-8 animate-pulse rounded-full bg-slate-200" />}>
              <TopbarRight />
            </Suspense>
          </div>
          <nav aria-label="Principal móvil" className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden">
            {GROUPS.flatMap((g) => g.items).map((n) => (
              <NavLink key={n.href} href={n.href}>
                <span className="flex items-center gap-2">{n.icon}<span className="text-slate-700">{n.label}</span></span>
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="flex-1 px-5 py-8 sm:px-8 lg:py-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
