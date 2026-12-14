import Link from "next/link";
import { Suspense } from "react";
import { AreaChart, Change, periodChange } from "@/components/chart";
import { NoAccess } from "@/components/empty";
import { IconAlert, IconBolt } from "@/components/icons";
import { Badge, Card } from "@/components/ui";
import { daysAgoIso, shortDay, sumByDay } from "@/lib/panel/format";
import { eur, formatDate, getPanelSession } from "@/lib/panel/session";
import { createClient } from "@/lib/supabase/server";

const DAYS = 30;
const n = (v: number) => v.toLocaleString("es-ES");

function Stat({ label, value, sub, href }: { label: string; value: string; sub?: string; href?: string }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#687385]">{label}</p>
        {href && <Link href={href} className="text-sm font-medium text-brand-600 hover:text-[#1a1f36]">Ver</Link>}
      </div>
      <p className="mt-1 text-xl font-semibold tabular-nums text-[#1a1f36]">{value}</p>
      {sub && <p className="text-xs text-[#687385]">{sub}</p>}
    </div>
  );
}

function ChartCard({ id, title, total, values, days, color, stroke }: { id: string; title: string; total: string; values: number[]; days: string[]; color: string; stroke: string }) {
  const empty = values.every((v) => v === 0);
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2">
        <p className="text-sm font-medium text-[#414552]">{title}</p>
        <Change value={periodChange(values)} />
      </div>
      <p className="mt-1 text-xl font-semibold tabular-nums text-[#1a1f36]">{total}</p>
      <div className="relative mt-3 h-24">
        <AreaChart values={values} height={96} fillId={id} from={color} strokeClass={stroke} showGrid={false} />
        {empty && <p className="absolute inset-0 grid place-items-center text-xs text-[#a3acb9]">Sin datos en el periodo</p>}
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-[#a3acb9]">
        <span>{shortDay(days[0])}</span>
        <span>Hoy</span>
      </div>
    </div>
  );
}

async function Overview() {
  const session = await getPanelSession();
  if (!session?.workspace) return <NoAccess />;

  const supabase = await createClient();
  const since = daysAgoIso(DAYS);
  const [daily, stages, revenue, usage, alerts, decisions, lastScore] = await Promise.all([
    supabase.rpc("daily_radar_stats", { days: DAYS }),
    supabase.from("products").select("stage").limit(5000),
    supabase.from("revenue_events").select("kind, amount_eur, occurred_at").gte("occurred_at", since),
    supabase.from("usage_events").select("cost_eur, occurred_at").gte("occurred_at", since),
    supabase.from("alerts").select("id, severity, title, created_at").eq("resolved", false).order("created_at", { ascending: false }).limit(4),
    supabase.from("decisions").select("id, action, from_stage, to_stage, decided_at, products(title)").order("decided_at", { ascending: false }).limit(4),
    supabase.from("product_scores").select("computed_at").order("computed_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  const error = [daily, stages, revenue, usage, alerts, decisions].find((r) => r.error)?.error;

  const series = (daily.data ?? []) as { day: string; scanned: number; candidates: number }[];
  const days = series.length ? series.map((d) => d.day) : sumByDay([], () => "", () => 0, DAYS).map((d) => d.day);
  const scanned = series.length ? series.map((d) => Number(d.scanned)) : Array(DAYS).fill(0);
  const candidates = series.length ? series.map((d) => Number(d.candidates)) : Array(DAYS).fill(0);
  const income = sumByDay(revenue.data ?? [], (r) => r.occurred_at, (r) => (r.kind === "refund" ? -1 : 1) * Number(r.amount_eur), DAYS).map((d) => d.value);
  const cost = sumByDay(usage.data ?? [], (r) => r.occurred_at, (r) => Number(r.cost_eur), DAYS).map((d) => d.value);

  const today = scanned.at(-1) ?? 0;
  const yesterday = scanned.at(-2) ?? 0;
  const list = stages.data ?? [];
  const inTest = list.filter((p) => p.stage === "testing").length;
  const live = list.filter((p) => p.stage === "live" || p.stage === "affiliate").length;
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);

  const setup = [
    { done: true, title: "Cuenta creada y con acceso", detail: "" },
    { done: Boolean(process.env.CJ_API_KEY), title: "Clave de CJ Dropshipping", detail: "Variable CJ_API_KEY en Vercel." },
    { done: Boolean(process.env.SUPABASE_SECRET_KEY), title: "Clave secreta de Supabase", detail: "Variable SUPABASE_SECRET_KEY en Vercel." },
    { done: Boolean(lastScore.data), title: "Primera recogida del radar", detail: "Automática cada día a las 06:00." },
  ];
  const done = setup.filter((s) => s.done).length;

  return (
    <div className="space-y-12">
      {error && <p role="alert" className="rounded-md bg-[#ffe7f2] px-4 py-3 text-sm text-[#b3093c]">No se han podido cargar todos los datos: {error.message}</p>}

      <section aria-labelledby="hoy">
        <h1 id="hoy" className="text-[28px] font-bold tracking-tight text-[#1a1f36]">Hoy</h1>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_260px]">
          <div>
            <div className="flex flex-wrap gap-x-10 gap-y-3">
              <div>
                <p className="text-sm text-[#687385]">Productos analizados</p>
                <p className="mt-1 text-xl font-semibold tabular-nums text-[#1a1f36]">{n(today)}</p>
              </div>
              <div>
                <p className="text-sm text-[#687385]">Ayer</p>
                <p className="mt-1 text-xl font-semibold tabular-nums text-[#a3acb9]">{n(yesterday)}</p>
              </div>
            </div>
            <div className="relative mt-6 h-52">
              <AreaChart values={scanned} height={208} fillId="hoy-area" from="#5b5bf6" />
              {sum(scanned) === 0 && (
                <div className="absolute inset-0 grid place-items-center">
                  <p className="rounded-md bg-white/90 px-3 py-1.5 text-sm text-[#687385] shadow-[0_0_0_1px_#ebeef1]">La actividad aparecerá tras la primera recogida del radar</p>
                </div>
              )}
            </div>
            <div className="mt-2 flex justify-between text-xs text-[#a3acb9]">
              <span>{shortDay(days[0])}</span>
              <span>{shortDay(days[Math.floor(days.length / 2)])}</span>
              <span>Hoy</span>
            </div>
          </div>

          <div className="divide-y divide-[#ebeef1] border-t border-[#ebeef1] pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <Stat label="Candidatos hoy (≥ 70)" value={n(candidates.at(-1) ?? 0)} href="/radar" />
            <Stat label="En test" value={n(inTest)} sub={`${n(live)} vendiendo`} />
            <Stat label="Última recogida" value={lastScore.data ? formatDate(lastScore.data.computed_at, true) : "Ninguna"} href="/sistema" />
          </div>
        </div>
      </section>

      <section aria-labelledby="periodo" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ebeef1] pb-4">
          <h2 id="periodo" className="text-lg font-bold tracking-tight text-[#1a1f36]">Resumen del periodo</h2>
          <span className="rounded-md bg-white px-2.5 py-1 text-sm font-medium text-[#414552] shadow-[0_0_0_1px_rgb(64_68_82/0.16),0_2px_5px_rgb(64_68_82/0.08)]">Últimos 30 días</span>
        </div>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          <ChartCard id="c-cand" title="Candidatos detectados" total={n(sum(candidates))} values={candidates} days={days} color="#5b5bf6" stroke="stroke-brand-500" />
          <ChartCard id="c-inc" title="Ingresos" total={eur(sum(income))} values={income} days={days} color="#10b981" stroke="stroke-emerald-500" />
          <ChartCard id="c-cost" title="Coste de herramientas" total={eur(sum(cost))} values={cost} days={days} color="#d946ef" stroke="stroke-fuchsia-500" />
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-3">
        <section aria-labelledby="puesta" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 id="puesta" className="text-base font-bold text-[#1a1f36]">Puesta en marcha</h2>
            <span className="text-sm text-[#687385]">{done} de {setup.length}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#ebeef1]" aria-hidden="true">
            <div className="h-full rounded-full bg-brand-500" style={{ width: `${(done / setup.length) * 100}%` }} />
          </div>
          <ul className="divide-y divide-[#ebeef1]">
            {setup.map((s) => (
              <li key={s.title} className="flex gap-3 py-3">
                <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full text-[10px] font-bold ${s.done ? "bg-brand-500 text-white" : "border border-[#c0c8d2] text-transparent"}`} aria-hidden="true">✓</span>
                <div className="min-w-0">
                  <p className={`text-sm ${s.done ? "text-[#687385]" : "font-medium text-[#1a1f36]"}`}>{s.title}</p>
                  {!s.done && <p className="text-xs text-[#687385]">{s.detail}</p>}
                </div>
                <span className="sr-only">{s.done ? "Hecho" : "Pendiente"}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="alertas" aria-labelledby="alertas-t" className="scroll-mt-20 space-y-3">
          <h2 id="alertas-t" className="text-base font-bold text-[#1a1f36]">Alertas</h2>
          {(alerts.data ?? []).length === 0 ? (
            <Card className="flex items-center gap-2 px-4 py-4 text-sm text-[#687385]"><span className="h-2 w-2 rounded-full bg-[#1ea672]" aria-hidden="true" />Todo en orden</Card>
          ) : (
            <ul className="divide-y divide-[#ebeef1]">
              {alerts.data!.map((a) => (
                <li key={a.id} className="flex items-start gap-3 py-3">
                  <IconAlert className={`mt-0.5 h-4 w-4 shrink-0 ${a.severity === "error" ? "text-[#df1b41]" : "text-[#c84801]"}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1a1f36]">{a.title}</p>
                    <p className="text-xs text-[#687385]">{formatDate(a.created_at, true)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="decisiones" className="space-y-3">
          <h2 id="decisiones" className="text-base font-bold text-[#1a1f36]">Decisiones del sistema</h2>
          {(decisions.data ?? []).length === 0 ? (
            <Card className="flex items-center gap-2 px-4 py-4 text-sm text-[#687385]"><IconBolt className="h-4 w-4 text-[#a3acb9]" />Aún no hay decisiones</Card>
          ) : (
            <ul className="divide-y divide-[#ebeef1]">
              {decisions.data!.map((d) => (
                <li key={d.id} className="flex items-start gap-3 py-3">
                  <IconBolt className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#1a1f36]">{(d.products as unknown as { title: string } | null)?.title ?? d.action}</p>
                    <p className="text-xs text-[#687385]">{d.from_stage ?? "–"} → {d.to_stage ?? "–"} · {formatDate(d.decided_at, true)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <p className="text-xs text-[#a3acb9]"><Badge tone="slate">{session.workspace.name}</Badge> · Datos en hora de Madrid</p>
    </div>
  );
}

function Skeleton() {
  return (
    <div role="status" aria-label="Cargando el inicio" className="animate-pulse space-y-12">
      <div className="h-9 w-24 rounded-md bg-[#ebeef1]" />
      <div className="grid gap-10 lg:grid-cols-[1fr_260px]"><div className="h-64 rounded-md bg-[#f6f8fa]" /><div className="h-64 rounded-md bg-[#f6f8fa]" /></div>
      <div className="grid gap-12 md:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="h-40 rounded-md bg-[#f6f8fa]" />)}</div>
    </div>
  );
}

export default function InicioPage() {
  return (
    <Suspense fallback={<Skeleton />}>
      <Overview />
    </Suspense>
  );
}
