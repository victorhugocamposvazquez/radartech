import Link from "next/link";
import { Suspense } from "react";
import { IconBell, IconBook, IconGear, IconHelp, IconHome, IconList, IconMoney, IconRadar, IconSearch, IconServer, IconStore, IconVideo } from "@/components/icons";
import { Logo } from "@/components/logo";
import { NavLink } from "@/components/nav-link";
import { UserMenu } from "@/components/user-menu";
import { getPanelSession, initials, PLAN_LABEL, ROLE_LABEL } from "@/lib/panel/session";
import { createClient } from "@/lib/supabase/server";

const GROUPS = [
  {
    label: null,
    items: [
      { href: "/", label: "Inicio", icon: <IconHome /> },
      { href: "/radar", label: "Radar", icon: <IconRadar /> },
      { href: "/proyecto", label: "El proyecto", icon: <IconBook /> },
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

async function WorkspaceSwitcher() {
  const s = await getPanelSession();
  const name = s?.workspace?.name ?? "Sin espacio";
  return (
    <div className="flex items-center gap-2.5 px-2 py-1.5">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-gradient-to-br from-brand-500 to-fuchsia-500 text-xs font-bold text-white" aria-hidden="true">
        {name.slice(0, 1).toUpperCase()}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-[#1a1f36]">{name}</span>
        {s?.workspace && <span className="block text-xs text-[#687385]">Plan {PLAN_LABEL[s.workspace.plan] ?? s.workspace.plan}</span>}
      </span>
    </div>
  );
}

async function HeaderActions() {
  const s = await getPanelSession();
  if (!s) return null;
  let open = 0;
  if (s.workspace) {
    const supabase = await createClient();
    const { count } = await supabase.from("alerts").select("id", { count: "exact", head: true }).eq("resolved", false);
    open = count ?? 0;
  }
  const iconBtn = "relative grid h-8 w-8 place-items-center rounded-md text-[#687385] transition hover:bg-[#f6f8fa] hover:text-[#1a1f36]";
  return (
    <div className="flex items-center gap-1">
      <Link href="/sistema" className={`${iconBtn} hidden sm:grid`} aria-label="Ayuda y documentación"><IconHelp className="h-[18px] w-[18px]" /></Link>
      <Link href="/#alertas" className={iconBtn} aria-label={open ? `${open} alertas sin resolver` : "Sin alertas"}>
        <IconBell className="h-[18px] w-[18px]" />
        {open > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#df1b41] ring-2 ring-white" aria-hidden="true" />}
      </Link>
      <Link href="/cuenta" className={iconBtn} aria-label="Ajustes de la cuenta"><IconGear className="h-[18px] w-[18px]" /></Link>
      <div className="ml-1">
        <UserMenu compact email={s.user.email} initials={initials(s.user.email)} workspace={s.workspace?.name ?? null} role={s.workspace ? ROLE_LABEL[s.workspace.role] ?? s.workspace.role : null} />
      </div>
    </div>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white">
      <aside className="sticky top-0 hidden h-screen w-[232px] shrink-0 flex-col border-r border-[#ebeef1] bg-white lg:flex">
        <div className="px-3 pb-2 pt-3">
          <Suspense fallback={<div className="h-10 animate-pulse rounded-md bg-[#f6f8fa]" />}>
            <WorkspaceSwitcher />
          </Suspense>
        </div>
        <nav aria-label="Principal" className="flex-1 space-y-5 overflow-y-auto px-3 py-3">
          {GROUPS.map((g, i) => (
            <div key={g.label ?? i}>
              {g.label && <p className="mb-1 px-2 text-xs font-medium text-[#687385]">{g.label}</p>}
              <div className="space-y-px">
                {g.items.map((n) => (
                  <NavLink key={n.href} href={n.href} soon={"soon" in n && n.soon}>
                    <span className="flex items-center gap-2.5">{n.icon}<span className="text-[#414552] group-aria-[current=page]:text-brand-600">{n.label}</span></span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-[#ebeef1] px-3 py-3">
          <a href="https://github.com/victorhugocamposvazquez/radartech/blob/main/AGENTS.md" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 rounded-md px-2 py-1 text-sm font-medium text-[#414552] hover:text-[#1a1f36]">
            <span className="text-[#687385]"><IconBook /></span> Guía técnica
          </a>
          <Logo className="mt-3 px-2 text-sm opacity-70" />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur">
          <div className="flex h-14 items-center gap-4 px-5 sm:px-8">
            <Logo className="lg:hidden" />
            <form action="/radar" role="search" className="relative hidden max-w-md flex-1 sm:block">
              <label className="sr-only" htmlFor="buscar">Buscar productos</label>
              <IconSearch className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#687385]" />
              <input
                id="buscar"
                name="q"
                placeholder="Buscar productos"
                className="w-full rounded-md bg-[#f6f8fa] py-1.5 pl-8 pr-3 text-sm text-[#1a1f36] outline-none transition placeholder:text-[#687385] hover:bg-[#ebeef1] focus:bg-white focus:shadow-[0_0_0_1px_#5b5bf6,0_0_0_4px_rgb(91_91_246/0.2)]"
              />
            </form>
            <div className="ml-auto">
              <Suspense fallback={<div className="h-7 w-7 animate-pulse rounded-full bg-[#ebeef1]" />}>
                <HeaderActions />
              </Suspense>
            </div>
          </div>
          <nav aria-label="Principal móvil" className="flex gap-1 overflow-x-auto border-b border-[#ebeef1] px-4 pb-2 lg:hidden">
            {GROUPS.flatMap((g) => g.items).map((n) => (
              <NavLink key={n.href} href={n.href}>
                <span className="flex items-center gap-2">{n.icon}<span className="text-[#414552]">{n.label}</span></span>
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="flex-1 px-5 pb-16 pt-6 sm:px-8 lg:pt-8">
          <div className="mx-auto max-w-[1180px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
