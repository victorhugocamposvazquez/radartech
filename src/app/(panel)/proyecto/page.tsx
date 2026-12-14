import type { Metadata } from "next";
import Link from "next/link";
import { Card, SectionTitle } from "@/components/ui";
import { dataLoop, differentiators, glossary, markets, pitch, problem, revenue, roadmap, safeguards, steps, type RoadmapStatus } from "@/content/proyecto";

export const metadata: Metadata = { title: "El proyecto · RadarTech" };

const muted = "text-[#687385]";

const STATUS: Record<RoadmapStatus, { label: string; dot: string; text: string }> = {
  hecho: { label: "Hecho", dot: "bg-[#30b130]", text: "text-[#05690d]" },
  en_marcha: { label: "En marcha", dot: "bg-brand-500 ring-4 ring-brand-500/20", text: "text-brand-700" },
  siguiente: { label: "Siguiente", dot: "bg-[#f5a623]", text: "text-[#a82c00]" },
  despues: { label: "Más adelante", dot: "bg-[#c0c8d2]", text: "text-[#687385]" },
};

const STEP_COLORS = ["from-brand-500 to-violet-500", "from-violet-500 to-pink-500", "from-pink-500 to-amber-500", "from-amber-500 to-cyan-500"];

function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-20 space-y-5">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
        <div className="mt-1"><SectionTitle id={id}>{title}</SectionTitle></div>
        {intro && <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>{intro}</p>}
      </div>
      {children}
    </section>
  );
}

const NAV = [
  ["problema", "El problema"],
  ["como-funciona", "Cómo funciona"],
  ["datos", "El cerebro de datos"],
  ["diferencias", "Qué lo hace distinto"],
  ["ingresos", "De dónde sale el dinero"],
  ["hoja-de-ruta", "En qué punto estamos"],
  ["riesgos", "Riesgos"],
  ["glosario", "Glosario"],
];

export default function ProyectoPage() {
  const done = roadmap.filter((r) => r.status === "hecho").length;
  return (
    <div className="space-y-14">
      {/* Portada */}
      <div className="relative overflow-hidden rounded-xl bg-[#0b1220] px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="mesh absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <p className="text-sm font-medium text-white/70">El proyecto, explicado para todos</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-[40px]">{pitch.oneLiner}</h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/80">{pitch.summary}</p>
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 text-sm sm:flex sm:flex-wrap">
            {[
              ["4 pasos", "de la idea a la venta"],
              ["0 €", "en anuncios para probar"],
              ["3 vías", "de ingresos"],
              [`${done} de ${roadmap.length}`, "fases completadas"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="text-xl font-bold tabular-nums">{n}</p>
                <p className="text-white/65">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <nav aria-label="Índice" className="-mt-6 flex flex-wrap gap-2">
        {NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-[#e3e8ee] bg-white px-3 py-1 text-sm font-medium text-[#414552] transition hover:border-brand-500/40 hover:text-brand-600">
            {label}
          </a>
        ))}
      </nav>

      <Section id="problema" eyebrow="Por qué existe" title="Vender online hoy tiene tres problemas" intro="Casi todos los negocios de venta online fracasan por lo mismo. RadarTech está diseñado para evitar los tres.">
        <div className="grid gap-4 md:grid-cols-3">
          {problem.map((p, i) => (
            <Card key={p.title} className="p-5">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ffe7f2] text-xs font-bold text-[#b3093c]">{i + 1}</span>
              <p className="mt-3 font-semibold text-[#1a1f36]">{p.title}</p>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{p.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="como-funciona" eyebrow="Cómo funciona" title="Cuatro pasos que se repiten solos cada día" intro="Cada producto recorre el mismo camino. En cada paso el sistema decide con números si avanza o se queda fuera.">
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n}>
              <Card className="flex h-full flex-col overflow-hidden">
                <div className={`h-1 bg-gradient-to-r ${STEP_COLORS[i]}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3">
                    <span className={`grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${STEP_COLORS[i]} text-sm font-bold text-white`}>{s.n}</span>
                    <div>
                      <p className="font-semibold text-[#1a1f36]">{s.title}</p>
                      <p className={`text-xs ${muted}`}>{s.short}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#414552]">{s.text}</p>
                  <p className="mt-auto rounded-md bg-[#f6f8fa] px-3 py-2 text-xs leading-relaxed text-[#545969]">
                    <span className="font-semibold text-[#1a1f36]">Ejemplo ilustrativo: </span>{s.example}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
        <p className={`text-sm ${muted}`}>
          Así se ve el embudo en la práctica: miles de productos vigilados → decenas con buena nota → unos pocos con vídeos que funcionan → los ganadores a la venta.
        </p>
      </Section>

      <Section id="datos" eyebrow="El cerebro" title="Los datos deciden qué vídeos se crean" intro={dataLoop.intro}>
        <Card className="p-5 sm:p-6">
          <ol className="grid gap-6 md:grid-cols-5 md:gap-4">
            {dataLoop.stages.map((st, i) => (
              <li key={st.title} className="relative">
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">{i + 1}</span>
                  {i < dataLoop.stages.length - 1 && <span className="hidden h-px flex-1 bg-gradient-to-r from-brand-500/40 to-transparent md:block" aria-hidden="true" />}
                  {i === dataLoop.stages.length - 1 && <span className="hidden text-xs font-medium text-brand-600 md:block" aria-hidden="true">↺ vuelve al 1</span>}
                </div>
                <p className="mt-3 text-sm font-semibold text-[#1a1f36]">{st.title}</p>
                <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{st.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-md bg-[#f6f8fa] px-4 py-3 text-sm text-[#414552]">{dataLoop.note}</p>
        </Card>
      </Section>

      <Section id="diferencias" eyebrow="Ventajas" title="Qué lo hace distinto">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d) => (
            <div key={d.title} className="border-l-2 border-brand-500/30 pl-4">
              <p className="font-semibold text-[#1a1f36]">{d.title}</p>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="ingresos" eyebrow="Potencial" title="De dónde sale el dinero" intro="El mismo motor alimenta tres fuentes de ingresos distintas, y se puede llevar a varios países sin rehacer nada.">
        <div className="grid gap-4 md:grid-cols-3">
          {revenue.map((r) => (
            <Card key={r.title} className="p-5">
              <span className="inline-flex rounded bg-brand-50 px-1.5 py-0.5 text-xs font-medium text-brand-700">{r.tag}</span>
              <p className="mt-3 font-semibold text-[#1a1f36]">{r.title}</p>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{r.text}</p>
            </Card>
          ))}
        </div>
        <Card>
          <div className="border-b border-[#ebeef1] px-5 py-3">
            <p className="text-sm font-semibold text-[#1a1f36]">Expansión por países</p>
          </div>
          <ol className="divide-y divide-[#ebeef1] text-sm">
            {markets.map((m, i) => (
              <li key={m.name} className="flex gap-4 px-5 py-3.5">
                <span className="w-5 shrink-0 font-semibold tabular-nums text-brand-600">{i + 1}</span>
                <div>
                  <p className="font-medium text-[#1a1f36]">{m.name}</p>
                  <p className={muted}>{m.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </Section>

      <Section id="hoja-de-ruta" eyebrow="Hoja de ruta" title="En qué punto estamos" intro="Se construye por fases. Cada una funciona por sí sola antes de pasar a la siguiente.">
        <Card className="p-5 sm:p-6">
          <ol className="relative space-y-6 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-[#ebeef1]">
            {roadmap.map((r) => {
              const st = STATUS[r.status];
              return (
                <li key={r.title} className="relative flex gap-4 pl-0">
                  <span className={`relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full ${st.dot}`} aria-hidden="true" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <p className="font-semibold text-[#1a1f36]">{r.title}</p>
                      <span className={`text-xs font-medium ${st.text}`}>{st.label}</span>
                    </div>
                    <p className={`mt-0.5 text-sm ${muted}`}>{r.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Card>
        <p className={`text-sm ${muted}`}>
          El detalle de cada cambio está en <Link href="/cambios" className="font-medium text-brand-600 hover:underline">Cambios</Link> y el estado de cada servicio en <Link href="/sistema" className="font-medium text-brand-600 hover:underline">Sistema</Link>.
        </p>
      </Section>

      <Section id="riesgos" eyebrow="Control" title="Riesgos y cómo se controlan">
        <Card>
          <ul className="divide-y divide-[#ebeef1] text-sm">
            {safeguards.map((s) => (
              <li key={s.risk} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6">
                <p className="font-medium text-[#1a1f36]">{s.risk}</p>
                <p className={muted}>{s.control}</p>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <Section id="glosario" eyebrow="Glosario" title="Palabras que verás en el panel">
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {glossary.map((g) => (
            <div key={g.term}>
              <dt className="text-sm font-semibold text-[#1a1f36]">{g.term}</dt>
              <dd className={`mt-0.5 text-sm ${muted}`}>{g.def}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
