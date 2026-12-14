import { Suspense } from "react";
import { Badge, Card, PageHeader, SectionTitle } from "@/components/ui";
import { createClient } from "@/lib/supabase/server";

const STAGES = [
  { key: "radar", label: "En radar", dot: "bg-brand-500" },
  { key: "testing", label: "En test", dot: "bg-cyan-500" },
  { key: "live", label: "En tienda", dot: "bg-emerald-500" },
  { key: "affiliate", label: "Afiliado", dot: "bg-fuchsia-500" },
  { key: "retired", label: "Retirados", dot: "bg-slate-400" },
  { key: "blocked", label: "Bloqueados", dot: "bg-red-400" },
] as const;

function ScoreBar({ score }: { score: number | null }) {
  if (score === null) return <span className="text-slate-400">–</span>;
  return (
    <div className="flex items-center justify-end gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-500" style={{ width: `${Math.min(100, Math.max(0, score))}%` }} />
      </div>
      <span className="w-10 text-right font-medium tabular-nums text-slate-900">{score}</span>
    </div>
  );
}

async function PanelContent() {
  const supabase = await createClient();
  const [{ data: workspaces }, { data: products, error: productsError }, { data: rules, error: rulesError }] =
    await Promise.all([
      supabase.from("workspaces").select("name").limit(1),
      supabase
        .from("products")
        .select("id, title, category, stage, score, margin_pct, shipping_days_max")
        .order("score", { ascending: false, nullsFirst: false })
        .limit(200),
      supabase.from("rules").select("key, value, description").order("key"),
    ]);

  const hasAccess = (workspaces?.length ?? 0) > 0;
  const counts = Object.fromEntries(STAGES.map((s) => [s.key, 0])) as Record<string, number>;
  for (const p of products ?? []) counts[p.stage] = (counts[p.stage] ?? 0) + 1;
  const radar = (products ?? []).filter((p) => p.stage === "radar" || p.stage === "testing").slice(0, 25);

  if (!hasAccess) {
    return (
      <Card className="p-8 text-center">
        <p className="font-medium text-slate-900">Tu cuenta todavía no tiene acceso a ningún espacio de trabajo.</p>
        <p className="mt-1 text-sm text-slate-500">Cuando te den acceso, aquí verás el radar de productos.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-10">
      <PageHeader title="Radar" description={workspaces![0].name}>
        <Badge tone="brand">Recogida diaria · 06:00</Badge>
      </PageHeader>

      {(productsError || rulesError) && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          No se han podido cargar los datos: {(productsError ?? rulesError)!.message}
        </p>
      )}

      <section aria-labelledby="embudo" className="space-y-3">
        <SectionTitle id="embudo">Embudo de productos</SectionTitle>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {STAGES.map((s) => (
            <Card key={s.key} className="p-4">
              <dt className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className={`h-2 w-2 rounded-full ${s.dot}`} aria-hidden="true" />
                {s.label}
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-slate-900">{counts[s.key]}</dd>
            </Card>
          ))}
        </dl>
      </section>

      <section aria-labelledby="radar" className="space-y-3">
        <SectionTitle id="radar">Mejores candidatos</SectionTitle>
        <Card className="overflow-hidden">
          {radar.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-600" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6"><circle cx="10" cy="10" r="7" /><circle cx="10" cy="10" r="3" /><path d="M10 10l5-5" strokeLinecap="round" /></svg>
              </div>
              <p className="font-medium text-slate-900">Todavía no hay productos</p>
              <p className="mt-1 text-sm text-slate-500">Aparecerán aquí tras la primera recogida diaria.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-medium">Producto</th>
                    <th scope="col" className="px-5 py-3 font-medium">Categoría</th>
                    <th scope="col" className="px-5 py-3 font-medium">Fase</th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">Puntuación</th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">Margen</th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">Envío</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {radar.map((p) => (
                    <tr key={p.id} className="transition hover:bg-slate-50/70">
                      <td className="max-w-xs truncate px-5 py-3 font-medium text-slate-900">{p.title}</td>
                      <td className="max-w-[14rem] truncate px-5 py-3 text-slate-500">{p.category ?? "Sin categoría"}</td>
                      <td className="px-5 py-3">
                        <Badge tone={p.stage === "testing" ? "brand" : "slate"}>{STAGES.find((s) => s.key === p.stage)?.label}</Badge>
                      </td>
                      <td className="px-5 py-3"><ScoreBar score={p.score} /></td>
                      <td className="px-5 py-3 text-right tabular-nums text-slate-600">{p.margin_pct != null ? `${p.margin_pct} %` : "–"}</td>
                      <td className="px-5 py-3 text-right tabular-nums text-slate-600">{p.shipping_days_max != null ? `${p.shipping_days_max} días` : "–"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </section>

      <section aria-labelledby="reglas" className="space-y-3">
        <SectionTitle id="reglas">Reglas con las que decide el sistema</SectionTitle>
        <Card>
          <ul className="divide-y divide-slate-100 text-sm">
            {(rules ?? []).map((r) => (
              <li key={r.key} className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <span className="text-slate-700">{r.description ?? r.key}</span>
                <code className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700 sm:max-w-[50%] sm:text-right">
                  {Array.isArray(r.value) ? r.value.join(", ") : String(r.value)}
                </code>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}

function Skeleton() {
  return (
    <div role="status" aria-label="Cargando el panel" className="animate-pulse space-y-10">
      <div className="h-8 w-40 rounded-lg bg-slate-200" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((s) => <div key={s.key} className="h-24 rounded-xl bg-slate-200/70" />)}
      </div>
      <div className="h-64 rounded-xl bg-slate-200/70" />
    </div>
  );
}

export default function PanelPage() {
  return (
    <Suspense fallback={<Skeleton />}>
      <PanelContent />
    </Suspense>
  );
}
