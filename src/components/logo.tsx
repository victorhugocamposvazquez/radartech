import { useId } from "react";

/** Marca de RadarTech: un radar con su barrido. */
export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  // Id único por instancia: si hay dos logos y uno está oculto, el degradado del oculto no se pinta.
  const gradient = `rt-g-${useId().replace(/:/g, "")}`;
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${light ? "text-white" : "text-slate-900"} ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7">
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill={`url(#${gradient})`} />
        <circle cx="16" cy="16" r="9" fill="none" stroke="white" strokeOpacity=".45" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="4.5" fill="none" stroke="white" strokeOpacity=".7" strokeWidth="1.5" />
        <path d="M16 16 L23.5 9.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <circle cx="21" cy="12" r="1.8" fill="white" />
      </svg>
      <span>RadarTech</span>
    </span>
  );
}
