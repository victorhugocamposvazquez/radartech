import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EmptyState, NoAccess } from "@/components/empty";
import { IconRadar, IconSearch } from "@/components/icons";
import { Badge, Card, PageHeader, SectionTitle } from "@/components/ui";
import { getPanelSession } from "@/lib/panel/session";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Radar · RadarTech" };

const STAGES = [
  { key: "radar", label: "En radar", dot: "bg-brand-500" },
  { key: "testing", label: "En test", dot: "bg-cyan-500" },
  { key: "live", label: "En tienda", dot: "bg-emerald-500" },
  { key: "affiliate", label: "Afiliado", dot: "bg-fuchsia-500" },
  { key: "retired", label: "Retirados", dot: "bg-slate-400" },
  { key: "blocked", label: "Bloqueados", dot: "bg-red-400" },
] as const;
type StageKey = (typeof STAGES)[number]["key"];
const isStage = (v: string | undefined): v is StageKey => STAGES.some((s) => s.key === v);

function ScoreBar({ score }: { score: number | null }) {
  if (score === null) return <span className="text-[#a3acb9]">–</span>;
  return (
    <div className="flex items-center justify-end gap-2">
      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#f6f8fa]" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-500" style={{ width: `${Math.min(100, Math.max(0, score))}%` }} />
      </div>
      <span className="w-10 text-right font-medium tabular-nums text-[#1a1f36]">{score}</span>
    </div>
  );
}

type Search = Promise<{ fase?: string; q?: string }>;

async function RadarContent({ searchParams }: { searchParams: Search }) {
  const session = await getPanelSession();
  if (!session?.workspace) return <NoAccess />;
  const { fase, q } = await searchParams;
  const stage = isStage(fase) ? fase : null;
  const term = (q ?? "").trim().slice(0, 80);

  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select("id, title, category, stage, score, margin_pct, shipping_days_max, blocked_reason, supplier_url")
    .order("score", { ascending: false, nullsFirst: false })
    .limit(100);
  if (stage) query = query.eq("stage", stage);
  if (term) query = query.ilike("title", `%${term.replace(/[%_]/g, "")}%`);

  const [{ data: products, error }, { data: allStages }, { data: rules }] = await Promise.all([
    query,
    supabase.from("products").select("stage").limit(5000),
    supabase.from("rules").select("key, value, description").order("key"),
  ]);
  const counts = Object.fromEntries(STAGES.map((s) => [s.key, 0])) as Record<string, number>;
  for (const p of allStages ?? []) counts[p.stage] = (counts[p.stage] ?? 0) + 1;
  const total = (allStages ?? []).length;

  const href = (next: { fase?: string | null; q?: string }) => {
    const p = new URLSearchParams();
    const f = next.fase === undefined ? stage : next.fase;
    const t = next.q === undefined ? term : next.q;
    if (f) p.set("fase", f);
    if (t) p.set("q", t);
    const s = p.toString();
    return s ? `/radar?${s}` : "/radar";
  };

  return (
    <div className="space-y-10">
      <PageHeader title="Radar" description="Productos detectados, ordenados por puntuación.">
        <Badge tone="slate">Recogida diaria · 06:00</Badge>
      </PageHeader>

      {error && <p role="alert" className="rounded-md bg-[#ffe7f2] px-4 py-3 text-sm text-[#b3093c]">No se han podido cargar los productos: {error.message}</p>}

      <nav aria-label="Filtrar por fase" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((s) => {
          const on = stage === s.key;
          return (
            <Link
              key={s.key}
              href={href({ fase: on ? null : s.key })}
              aria-current={on ? "true" : undefined}
              className={`rounded-lg px-3.5 py-2.5 transition ${on ? "bg-white shadow-[0_0_0_2px_#5b5bf6]" : "bg-white shadow-[0_0_0_1px_#e3e8ee] hover:shadow-[0_0_0_1px_#c0c8d2,0_2px_5px_rgb(64_68_82/0.08)]"}`}
            >
              <span className={`flex items-center gap-1.5 text-sm font-medium ${on ? "text-brand-600" : "text-[#414552]"}`}><span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />{s.label}</span>
              <span className="mt-0.5 block text-lg font-semibold tabular-nums text-[#1a1f36]">{counts[s.key]}</span>
            </Link>
          );
        })}
      </nav>

      <section aria-labelledby="lista" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionTitle id="lista">{stage ? STAGES.find((s) => s.key === stage)!.label : "Todos los productos"} <span className="font-normal text-[#a3acb9]">· {products?.length ?? 0} de {stage ? counts[stage] : total}</span></SectionTitle>
          <form action="/radar" className="flex items-center gap-2">
            {stage && <input type="hidden" name="fase" value={stage} />}
            <label className="relative">
              <span className="sr-only">Buscar producto</span>
              <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a3acb9]" />
              <input name="q" defaultValue={term} placeholder="Buscar producto…" className="w-64 rounded-md bg-white py-1.5 pl-9 pr-3 text-sm shadow-[0_0_0_1px_rgb(64_68_82/0.16),0_2px_5px_rgb(64_68_82/0.08)] outline-none focus:shadow-[0_0_0_1px_#5b5bf6,0_0_0_4px_rgb(91_91_246/0.2)]" />
            </label>
            {(stage || term) && <Link href="/radar" className="text-sm font-medium text-[#687385] hover:text-[#1a1f36]">Limpiar</Link>}
          </form>
        </div>
        <div className="overflow-hidden">
          {(products ?? []).length === 0 ? (
            <EmptyState
              icon={<IconRadar className="h-6 w-6" />}
              title={total === 0 ? "Todavía no hay productos" : "Ningún producto coincide"}
              description={total === 0 ? "Aparecerán aquí tras la primera recogida diaria del radar." : "Prueba con otra búsqueda o quita el filtro de fase."}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#ebeef1] text-xs text-[#687385]">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Producto</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Categoría</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Fase</th>
                    <th scope="col" className="px-4 py-2.5 text-right font-medium">Puntuación</th>
                    <th scope="col" className="px-4 py-2.5 text-right font-medium">Margen</th>
                    <th scope="col" className="px-4 py-2.5 text-right font-medium">Envío</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebeef1]">
                  {products!.map((p) => (
                    <tr key={p.id} className="transition hover:bg-[#f6f8fa]">
                      <td className="max-w-xs px-4 py-2.5">
                        {p.supplier_url ? (
                          <a href={p.supplier_url} target="_blank" rel="noreferrer" className="block truncate font-medium text-[#1a1f36] hover:text-brand-700">{p.title}</a>
                        ) : (
                          <span className="block truncate font-medium text-[#1a1f36]">{p.title}</span>
                        )}
                        {p.blocked_reason && <span className="block truncate text-xs text-[#df1b41]">{p.blocked_reason}</span>}
                      </td>
                      <td className="max-w-[14rem] truncate px-4 py-2.5 text-[#687385]">{p.category ?? "Sin categoría"}</td>
                      <td className="px-4 py-2.5"><Badge tone={p.stage === "blocked" ? "red" : p.stage === "testing" ? "brand" : p.stage === "live" ? "green" : "slate"}>{STAGES.find((s) => s.key === p.stage)?.label}</Badge></td>
                      <td className="px-4 py-2.5"><ScoreBar score={p.score} /></td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-[#414552]">{p.margin_pct != null ? `${p.margin_pct} %` : "–"}</td>
                      <td className="px-4 py-2.5 text-right tabular-nums text-[#414552]">{p.shipping_days_max != null ? `${p.shipping_days_max} días` : "–"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="reglas" className="space-y-3">
        <SectionTitle id="reglas">Reglas con las que decide el sistema</SectionTitle>
        <Card>
          <ul className="divide-y divide-[#ebeef1] text-sm">
            {(rules ?? []).map((r) => (
              <li key={r.key} className="flex flex-col gap-1 px-4 py-2.5.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <span className="text-[#414552]">{r.description ?? r.key}</span>
                <code className="rounded-md bg-[#f6f8fa] px-2 py-0.5 font-mono text-xs text-[#414552] sm:max-w-[50%] sm:text-right">{Array.isArray(r.value) ? r.value.join(", ") : String(r.value)}</code>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}

export default function RadarPage({ searchParams }: { searchParams: Search }) {
  return (
    <Suspense fallback={<div role="status" aria-label="Cargando el radar" className="h-96 animate-pulse rounded-lg bg-[#f6f8fa]" />}>
      <RadarContent searchParams={searchParams} />
    </Suspense>
  );
}
