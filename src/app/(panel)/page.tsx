import { Suspense } from "react";
import { logout } from "@/app/login/actions";
import { createClient } from "@/lib/supabase/server";

const STAGES = [
  { key: "radar", label: "En radar" },
  { key: "testing", label: "En test" },
  { key: "live", label: "En tienda" },
  { key: "affiliate", label: "Afiliado" },
  { key: "retired", label: "Retirados" },
  { key: "blocked", label: "Bloqueados" },
] as const;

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

  return (
    <main className="mx-auto max-w-5xl space-y-10 p-6 sm:p-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">RadarTech</h1>
          {hasAccess && <p className="text-sm text-neutral-500">{workspaces![0].name}</p>}
        </div>
        <form action={logout}>
          <button className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm dark:border-neutral-700">Salir</button>
        </form>
      </header>

      {!hasAccess ? (
        <p role="status" className="rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          Tu cuenta todavía no tiene acceso a ningún espacio de trabajo.
        </p>
      ) : (
        <>
          {(productsError || rulesError) && (
            <p role="alert" className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-900">
              No se han podido cargar los datos: {(productsError ?? rulesError)!.message}
            </p>
          )}

          <section aria-labelledby="embudo" className="space-y-3">
            <h2 id="embudo" className="text-sm font-medium uppercase tracking-wide text-neutral-500">Embudo de productos</h2>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-6">
              {STAGES.map((s) => (
                <div key={s.key} className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
                  <dt className="text-xs text-neutral-500">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tabular-nums">{counts[s.key]}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="radar" className="space-y-3">
            <h2 id="radar" className="text-sm font-medium uppercase tracking-wide text-neutral-500">Radar</h2>
            {radar.length === 0 ? (
              <p className="rounded-lg border border-dashed border-neutral-300 p-6 text-sm text-neutral-500 dark:border-neutral-700">
                Todavía no hay productos. Aparecerán aquí cuando se conecten las fuentes de datos.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs text-neutral-500">
                    <tr>
                      <th scope="col" className="px-4 py-2 font-medium">Producto</th>
                      <th scope="col" className="px-4 py-2 font-medium">Categoría</th>
                      <th scope="col" className="px-4 py-2 font-medium">Fase</th>
                      <th scope="col" className="px-4 py-2 text-right font-medium">Puntuación</th>
                      <th scope="col" className="px-4 py-2 text-right font-medium">Margen</th>
                      <th scope="col" className="px-4 py-2 text-right font-medium">Envío</th>
                    </tr>
                  </thead>
                  <tbody>
                    {radar.map((p) => (
                      <tr key={p.id} className="border-t border-neutral-200 dark:border-neutral-800">
                        <td className="px-4 py-2">{p.title}</td>
                        <td className="px-4 py-2 text-neutral-500">{p.category ?? "Sin categoría"}</td>
                        <td className="px-4 py-2">{STAGES.find((s) => s.key === p.stage)?.label}</td>
                        <td className="px-4 py-2 text-right tabular-nums">{p.score ?? "–"}</td>
                        <td className="px-4 py-2 text-right tabular-nums">{p.margin_pct != null ? `${p.margin_pct} %` : "–"}</td>
                        <td className="px-4 py-2 text-right tabular-nums">{p.shipping_days_max != null ? `${p.shipping_days_max} días` : "–"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section aria-labelledby="reglas" className="space-y-3">
            <h2 id="reglas" className="text-sm font-medium uppercase tracking-wide text-neutral-500">Reglas con las que decide el sistema</h2>
            <ul className="divide-y divide-neutral-200 rounded-lg border border-neutral-200 text-sm dark:divide-neutral-800 dark:border-neutral-800">
              {(rules ?? []).map((r) => (
                <li key={r.key} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span>{r.description ?? r.key}</span>
                  <span className="font-mono text-xs text-neutral-500 sm:text-right">
                    {Array.isArray(r.value) ? r.value.join(", ") : String(r.value)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}

export default function PanelPage() {
  return (
    <Suspense fallback={<p role="status" className="p-10 text-sm text-neutral-500">Cargando el panel…</p>}>
      <PanelContent />
    </Suspense>
  );
}
