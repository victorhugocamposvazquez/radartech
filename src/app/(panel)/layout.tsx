import Link from "next/link";
import { logout } from "@/app/login/actions";

const NAV = [
  { href: "/", label: "Radar" },
  { href: "/sistema", label: "Sistema" },
  { href: "/cambios", label: "Cambios" },
];

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl p-6 sm:p-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <span className="text-lg font-semibold tracking-tight">RadarTech</span>
          <nav aria-label="Principal" className="flex gap-4 text-sm">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <form action={logout}>
          <button className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm dark:border-neutral-700">Salir</button>
        </form>
      </header>
      <main>{children}</main>
    </div>
  );
}
