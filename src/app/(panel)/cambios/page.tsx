import type { Metadata } from "next";
import { Badge, PageHeader } from "@/components/ui";
import { changelog, type ChangeKind } from "@/content/changelog";

export const metadata: Metadata = { title: "Cambios · RadarTech" };

const KIND: Record<ChangeKind, { label: string; tone: "brand" | "green" | "amber" | "slate" }> = {
  nuevo: { label: "Nuevo", tone: "brand" },
  mejora: { label: "Mejora", tone: "green" },
  arreglo: { label: "Arreglo", tone: "amber" },
  infra: { label: "Infraestructura", tone: "slate" },
};

export default function CambiosPage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Registro de cambios" description="Todo lo que se ha hecho en el sistema, de lo más reciente a lo más antiguo." />
      <ol className="relative space-y-8 border-l border-slate-200 pl-8">
        {changelog.map((entry) => (
          <li key={entry.date + entry.title} className="relative">
            <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-gradient-to-br from-brand-500 to-cyan-500 ring-1 ring-slate-200" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <time dateTime={entry.date}>{new Date(entry.date + "T12:00:00Z").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}</time>
              <Badge tone={KIND[entry.kind].tone}>{KIND[entry.kind].label}</Badge>
            </div>
            <h2 className="mt-1.5 font-semibold text-slate-900">{entry.title}</h2>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              {entry.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
