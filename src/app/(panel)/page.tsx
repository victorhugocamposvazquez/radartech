import Link from "next/link";
import { Suspense } from "react";
import { NoAccess } from "@/components/empty";
import { IconAlert, IconBolt, IconRadar } from "@/components/icons";
import { Badge, Card, PageHeader, SectionTitle } from "@/components/ui";
import { daysAgoIso } from "@/lib/panel/format";
import { eur, formatDate, getPanelSession } from "@/lib/panel/session";
import { createClient } from "@/lib/supabase/server";

function Kpi({ label, value, hint, accent }: { label: string; value: string; hint: string; accent: string }) {
  return (
    <Card className="relative overflow-hidden p-5">
      <span className={`absolute inset-x-0 top-0 h-0.5 ${accent}`} aria-hidden="true" />
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{hint}</p>
    </Card>
  );
}

function Step({ done, title, detail }: { done: boolean; title: string; detail: string }) {
  return (
    <li className="flex gap-3 px-5 py-3.5">
      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${done ? "bg-emerald-500 text-white" : "border-2 border-slate-300 text-transparent"}`} aria-hidden="true">✓</span>
      <div>
        <p className={`text-sm font-medium ${done ? "text-slate-500 line-through decoration-slate-300" : "text-slate-900"}`}>{title}</p>
        {!done && <p className="text-sm text-slate-500">{detail}</p>}
      </div>
      <span className="sr-only">{done ? "Hecho" : "Pendiente"}</span>
    </li>
  );
}

async function Overview() {
  const session = await getPanelSession();
  if (!session?.workspace) return <NoAccess />;

  const supabase = await createClient();
  const since = daysAgoIso(30);
  const [products, revenue, usage, alerts, decisions, lastScore] = await Promise.all([
    supabase.from("products").select("stage, score").limit(5000),
    supabase.from("revenue_events").select("kind, amount_eur, cost_eur").gte("occurred_at", since),
    supabase.from("usage_events").select("cost_eur").gte("occurred_at", since),
    supabase.from("alerts").select("id, severity, title, created_at").eq("resolved", false).order("created_at", { ascending: false }).limit(5),
    supabase.from("decisions").select("id, action, from_stage, to_stage, decided_at, products(title)").order("decided_at", { ascending: false }).limit(6),
    supabase.from("product_scores").select("computed_at").order("computed_at", { ascending: false }).limit(1).maybeSingle(),
  ]);
  const error = [products, revenue, usage, alerts, decisions].find((r) => r.error)?.error;

  const list = products.data ?? [];
  const inTest = list.filter((p) => p.stage === "testing").length;
  const live = list.filter((p) => p.stage === "live" || p.stage === "affiliate").length;
  const income = (revenue.data ?? []).reduce((a, r) => a + (r.kind === "refund" ? -1 : 1) * Number(r.amount_eur), 0);
  const toolCost = (usage.data ?? []).reduce((a, r) => a + Number(r.cost_eur), 0);

  const buckets = Array.from({ length: 10 }, (_, i) => ({ from: i * 10, n: 0 }));
  for (const p of list) if (p.score !== null) buckets[Math.min(9, Math.floor(Number(p.score) / 10))].n++;
  const maxBucket = Math.max(1, ...buckets.map((b) => b.n));
  const scored = buckets.reduce((a, b) => a + b.n, 0);

  const setup = [
    { done: true, title: "Cuenta creada y con acceso", detail: "" },
    { done: Boolean(process.env.CJ_API_KEY), title: "Clave del proveedor CJ Dropshipping", detail: "Añade CJ_API_KEY en las variables de Vercel." },
    { done: Boolean(process.env.SUPABASE_SECRET_KEY), title: "Clave secreta de Supabase", detail: "Añade SUPABASE_SECRET_KEY en las variables de Vercel." },
    { done: Boolean(lastScore.data), title: "Primera recogida del radar", detail: "Se lanza sola cada día a las 06:00 una vez estén las claves." },
  ];
  const pending = setup.filter((s) => !s.done).length;

  return (
    <div className="space-y-10">
      <PageHeader title={`Hola, ${session.user.email.split("@")[0]}`} description={`Resumen de ${session.workspace.name} en los últimos 30 días.`}>
        <Badge tone={lastScore.data ? "green" : "slate"}>
          {lastScore.data ? `Última recogida: ${formatDate(lastScore.data.computed_at, true)}` : "Sin recogidas todavía"}
        </Badge>
      </PageHeader>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">No se han podido cargar todos los datos: {error.message}</p>}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Kpi label="Productos analizados" value={list.length.toLocaleString("es-ES")} hint="En todas las fases" accent="bg-gradient-to-r from-brand-500 to-cyan-500" />
        <Kpi label="En test" value={inTest.toLocaleString("es-ES")} hint={`${live} ya vendiendo`} accent="bg-cyan-500" />
        <Kpi label="Ingresos" value={eur(income)} hint="Ventas y comisiones, menos devoluciones" accent="bg-emerald-500" />
        <Kpi label="Coste de herramientas" value={eur(toolCost)} hint="Vídeos, análisis y publicaciones" accent="bg-fuchsia-500" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section aria-labelledby="distribucion" className="space-y-3 lg:col-span-2">
          <div className="flex items-center justify-between">
            <SectionTitle id="distribucion">Distribución de puntuaciones</SectionTitle>
            <Link href="/radar" className="text-sm font-medium text-brand-600 hover:text-brand-700">Ver radar →</Link>
          </div>
          <Card className="p-5">
            {scored === 0 ? (
              <div className="grid h-48 place-items-center text-center">
                <div>
                  <IconRadar className="mx-auto h-8 w-8 text-slate-300" />
                  <p className="mt-2 text-sm text-slate-500">Aparecerá tras la primera recogida del radar.</p>
                </div>
              </div>
            ) : (
              <figure>
                <div className="flex h-48 items-end gap-2" role="img" aria-label={`Productos por tramo de puntuación: ${buckets.map((b) => `${b.from}-${b.from + 9}: ${b.n}`).join(", ")}`}>
                  {buckets.map((b) => (
                    <div key={b.from} className="group relative flex h-full flex-1 flex-col justify-end">
                      <span className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded bg-slate-900 px-1.5 py-0.5 text-[11px] font-medium text-white opacity-0 transition group-hover:opacity-100">{b.n}</span>
                      <div
                        className={`rounded-t-md ${b.from >= 70 ? "bg-gradient-to-t from-brand-600 to-cyan-400" : "bg-slate-200 group-hover:bg-slate-300"}`}
                        style={{ height: `${Math.max(2, (b.n / maxBucket) * 100)}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex gap-2 text-center text-[11px] text-slate-400" aria-hidden="true">
                  {buckets.map((b) => <span key={b.from} className="flex-1">{b.from}</span>)}
                </div>
                <figcaption className="mt-3 text-xs text-slate-500">En color, los tramos que superan el umbral para entrar en test (70).</figcaption>
              </figure>
            )}
          </Card>
        </section>

        <section aria-labelledby="puesta" className="space-y-3">
          <div className="flex items-center justify-between">
            <SectionTitle id="puesta">Puesta en marcha</SectionTitle>
            <Badge tone={pending ? "amber" : "green"}>{pending ? `${pending} pendientes` : "Completa"}</Badge>
          </div>
          <Card><ul className="divide-y divide-slate-100">{setup.map((s) => <Step key={s.title} {...s} />)}</ul></Card>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="alertas" id="alertas" className="scroll-mt-20 space-y-3">
          <SectionTitle id="alertas-t">Alertas</SectionTitle>
          <Card>
            {(alerts.data ?? []).length === 0 ? (
              <p className="flex items-center gap-2 px-5 py-6 text-sm text-slate-500"><span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />Todo en orden. No hay alertas abiertas.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {alerts.data!.map((a) => (
                  <li key={a.id} className="flex items-start gap-3 px-5 py-3.5">
                    <IconAlert className={`mt-0.5 h-4 w-4 shrink-0 ${a.severity === "error" ? "text-red-500" : "text-amber-500"}`} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900">{a.title}</p>
                      <p className="text-xs text-slate-500">{formatDate(a.created_at, true)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>

        <section aria-labelledby="decisiones" className="space-y-3">
          <SectionTitle id="decisiones">Últimas decisiones del sistema</SectionTitle>
          <Card>
            {(decisions.data ?? []).length === 0 ? (
              <p className="flex items-center gap-2 px-5 py-6 text-sm text-slate-500"><IconBolt className="h-4 w-4 text-slate-400" />El sistema aún no ha tomado decisiones.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {decisions.data!.map((d) => (
                  <li key={d.id} className="flex items-start gap-3 px-5 py-3.5">
                    <IconBolt className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{(d.products as unknown as { title: string } | null)?.title ?? d.action}</p>
                      <p className="text-xs text-slate-500">{d.from_stage ?? "–"} → {d.to_stage ?? "–"} · {formatDate(d.decided_at, true)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div role="status" aria-label="Cargando el resumen" className="animate-pulse space-y-10">
      <div className="h-10 w-64 rounded-lg bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-28 rounded-xl bg-slate-200/70" />)}</div>
      <div className="grid gap-6 lg:grid-cols-3"><div className="h-64 rounded-xl bg-slate-200/70 lg:col-span-2" /><div className="h-64 rounded-xl bg-slate-200/70" /></div>
    </div>
  );
}

export default function ResumenPage() {
  return (
    <Suspense fallback={<Skeleton />}>
      <Overview />
    </Suspense>
  );
}
