import type { Metadata } from "next";
import { envVars, jobs, scoring, services, type Status } from "@/content/system";

export const metadata: Metadata = { title: "Sistema · RadarTech" };

const STATUS: Record<Status, { label: string; className: string }> = {
  activo: { label: "Activo", className: "bg-emerald-100 text-emerald-900" },
  pendiente: { label: "Pendiente de configurar", className: "bg-amber-100 text-amber-900" },
  previsto: { label: "Previsto", className: "bg-neutral-200 text-neutral-800" },
};

function Badge({ status }: { status: Status }) {
  return <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${STATUS[status].className}`}>{STATUS[status].label}</span>;
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h2 id={id} className="text-sm font-medium uppercase tracking-wide text-neutral-500">{title}</h2>
      <ul className="divide-y divide-neutral-200 rounded-lg border border-neutral-200 text-sm dark:divide-neutral-800 dark:border-neutral-800">{children}</ul>
    </section>
  );
}

const row = "flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6";
const muted = "text-neutral-600 dark:text-neutral-400";

export default function SistemaPage() {
  return (
    <div className="space-y-10">
      <h1 className="text-xl font-semibold tracking-tight">Qué usa el sistema</h1>

      <Section id="servicios" title="Servicios">
        {services.map((s) => (
          <li key={s.name} className={row}>
            <div>
              <p className="font-medium">{s.name} <span className={`font-normal ${muted}`}>· {s.role}</span></p>
              <p className={muted}>{s.detail}</p>
            </div>
            <Badge status={s.status} />
          </li>
        ))}
      </Section>

      <Section id="puntuacion" title="Cómo se puntúa un producto (sobre 100)">
        {scoring.map((s) => (
          <li key={s.signal} className={row}>
            <div>
              <p className="font-medium">{s.signal} <span className={`font-normal ${muted}`}>· {s.weight} puntos</span></p>
              <p className={muted}>Fuente: {s.source}</p>
            </div>
            <Badge status={s.status} />
          </li>
        ))}
      </Section>

      <Section id="tareas" title="Tareas programadas">
        {jobs.map((j) => (
          <li key={j.path} className={row}>
            <div>
              <p className="font-medium">{j.name} <span className={`font-normal ${muted}`}>· {j.schedule}</span></p>
              <p className={muted}>{j.does}</p>
            </div>
            <code className="text-xs">{j.path}</code>
          </li>
        ))}
      </Section>

      <Section id="variables" title="Variables de entorno">
        {envVars.map((v) => (
          <li key={v.name} className={row}>
            <div>
              <p><code className="text-xs font-medium">{v.name}</code> <span className={muted}>· {v.scope}</span></p>
              <p className={muted}>{v.purpose}</p>
            </div>
            <Badge status={v.status} />
          </li>
        ))}
      </Section>
    </div>
  );
}
