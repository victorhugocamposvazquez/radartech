import type { Metadata } from "next";
import { Badge, Card, PageHeader, SectionTitle } from "@/components/ui";
import { envVars, jobs, scoring, services, type Status } from "@/content/system";

export const metadata: Metadata = { title: "Sistema · RadarTech" };

const STATUS: Record<Status, { label: string; tone: "green" | "amber" | "slate" }> = {
  activo: { label: "Activo", tone: "green" },
  pendiente: { label: "Pendiente de configurar", tone: "amber" },
  previsto: { label: "Previsto", tone: "slate" },
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <SectionTitle id={id}>{title}</SectionTitle>
      <Card>
        <ul className="divide-y divide-slate-100 text-sm">{children}</ul>
      </Card>
    </section>
  );
}

const row = "flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6";
const muted = "text-slate-500";

export default function SistemaPage() {
  const active = services.filter((s) => s.status === "activo").length;
  return (
    <div className="space-y-10">
      <PageHeader title="Sistema" description="Todo lo que usa RadarTech y en qué estado está.">
        <Badge tone="green">{active} de {services.length} servicios activos</Badge>
      </PageHeader>

      <Section id="servicios" title="Servicios">
        {services.map((s) => (
          <li key={s.name} className={row}>
            <div>
              <p className="font-medium text-slate-900">{s.name} <span className={`font-normal ${muted}`}>· {s.role}</span></p>
              <p className={`mt-0.5 ${muted}`}>{s.detail}</p>
            </div>
            <Badge tone={STATUS[s.status].tone}>{STATUS[s.status].label}</Badge>
          </li>
        ))}
      </Section>

      <Section id="puntuacion" title="Cómo se puntúa un producto (sobre 100)">
        {scoring.map((s) => (
          <li key={s.signal} className={row}>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span className="w-9 shrink-0 text-right font-semibold tabular-nums text-brand-700">{s.weight}</span>
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-500" style={{ width: `${(s.weight / 30) * 100}%` }} />
                </div>
                <p className="font-medium text-slate-900">{s.signal}</p>
              </div>
              <p className={`mt-1 pl-12 ${muted}`}>Fuente: {s.source}</p>
            </div>
            <Badge tone={STATUS[s.status].tone}>{STATUS[s.status].label}</Badge>
          </li>
        ))}
      </Section>

      <Section id="tareas" title="Tareas programadas">
        {jobs.map((j) => (
          <li key={j.path} className={row}>
            <div>
              <p className="font-medium text-slate-900">{j.name} <span className={`font-normal ${muted}`}>· {j.schedule}</span></p>
              <p className={`mt-0.5 ${muted}`}>{j.does}</p>
            </div>
            <code className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700">{j.path}</code>
          </li>
        ))}
      </Section>

      <Section id="variables" title="Variables de entorno">
        {envVars.map((v) => (
          <li key={v.name} className={row}>
            <div>
              <p className="flex flex-wrap items-center gap-2">
                <code className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-800">{v.name}</code>
                <span className={`text-xs ${muted}`}>{v.scope}</span>
              </p>
              <p className={`mt-1 ${muted}`}>{v.purpose}</p>
            </div>
            <Badge tone={STATUS[v.status].tone}>{STATUS[v.status].label}</Badge>
          </li>
        ))}
      </Section>
    </div>
  );
}
