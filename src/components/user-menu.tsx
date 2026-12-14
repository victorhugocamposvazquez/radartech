"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/app/login/actions";
import { IconBook, IconChevron, IconLogout, IconUser } from "./icons";

type Props = { email: string; initials: string; workspace: string | null; role: string | null; compact?: boolean };

export function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const s = size === "lg" ? "h-14 w-14 text-lg" : size === "sm" ? "h-7 w-7 text-[11px]" : "h-8 w-8 text-xs";
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 font-semibold text-white ring-2 ring-white ${s}`} aria-hidden="true">
      {initials}
    </span>
  );
}

export function UserMenu({ email, initials, workspace, role, compact = false }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onClick); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const item = "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-slate-700 transition hover:bg-slate-100";
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`flex items-center gap-2.5 rounded-lg text-left transition hover:bg-slate-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 ${compact ? "p-1" : "w-full p-2"}`}
      >
        <Avatar initials={initials} size={compact ? "sm" : "md"} />
        {!compact && (
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-slate-900">{email}</span>
            <span className="block truncate text-xs text-slate-500">{workspace ?? "Sin espacio"}{role ? ` · ${role}` : ""}</span>
          </span>
        )}
        <IconChevron className={`h-4 w-4 shrink-0 text-slate-400 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-50 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 ${compact ? "right-0 top-full mt-2" : "bottom-full left-0 mb-2"}`}
        >
          <div className="border-b border-slate-100 px-2.5 pb-2.5 pt-1.5">
            <p className="truncate text-sm font-medium text-slate-900">{email}</p>
            <p className="truncate text-xs text-slate-500">{workspace ?? "Sin espacio de trabajo"}</p>
          </div>
          <div className="py-1">
            <Link role="menuitem" href="/cuenta" className={item} onClick={() => setOpen(false)}><IconUser /> Mi cuenta</Link>
            <Link role="menuitem" href="/sistema" className={item} onClick={() => setOpen(false)}><IconBook /> Documentación</Link>
          </div>
          <form action={logout} className="border-t border-slate-100 pt-1">
            <button role="menuitem" className={`${item} text-red-600 hover:bg-red-50`}><IconLogout /> Cerrar sesión</button>
          </form>
        </div>
      )}
    </div>
  );
}
