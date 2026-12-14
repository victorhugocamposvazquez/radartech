import type { SupabaseClient } from "@supabase/supabase-js";
import type { SupplierAdapter, SupplierProduct } from "@/lib/suppliers/types";
import { growthPct } from "./growth";
import { parseRadarRules, scoreProduct } from "./score";

const DAY = 86_400_000;
const chunk = <T,>(items: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size));

export type IngestSummary = {
  fetched: number;
  created: number;
  blocked: number;
  withGrowth: number;
  topScore: number | null;
};

type Deps = {
  db: SupabaseClient;
  supplier: SupplierAdapter;
  workspaceSlug: string;
  usdPerEur: number;
  now?: Date;
};

/** Trae el catálogo del proveedor, guarda las señales del día y recalcula la puntuación de cada producto. */
export async function runRadarIngest({ db, supplier, workspaceSlug, usdPerEur, now = new Date() }: Deps): Promise<IngestSummary> {
  const must = <T,>(res: { data: T; error: { message: string } | null }, what: string): NonNullable<T> => {
    if (res.error) throw new Error(`${what}: ${res.error.message}`);
    if (res.data === null || res.data === undefined) throw new Error(`${what}: sin datos`);
    return res.data;
  };

  const workspace = must(await db.from("workspaces").select("id").eq("slug", workspaceSlug).single(), "Leer workspace");
  const provider = must(
    await db.from("providers").select("id").eq("kind", "supplier").eq("slug", supplier.slug).single(),
    "Leer proveedor",
  );
  const ruleRows = must(await db.from("rules").select("key, value").eq("workspace_id", workspace.id), "Leer reglas");
  const rules = parseRadarRules(ruleRows);
  const rule = (key: string) => ruleRows.find((r) => r.key === key)?.value;
  const countries = rule("radar.warehouse_countries");
  const pages = Number(rule("radar.pages_per_query"));
  if (!Array.isArray(countries) || countries.length === 0) throw new Error("Falta la regla radar.warehouse_countries");
  if (!Number.isInteger(pages) || pages < 1) throw new Error("Falta la regla radar.pages_per_query");

  const fetched = await supplier.listCandidates({ warehouseCountries: countries.map(String), pagesPerQuery: pages });
  if (fetched.length === 0) return { fetched: 0, created: 0, blocked: 0, withGrowth: 0, topScore: null };

  // Productos que ya conocíamos y su medida de hace una semana.
  const existing = new Map<string, { id: string; stage: string }>();
  for (const refs of chunk(fetched.map((p) => p.ref), 150)) {
    const rows = must(
      await db.from("products").select("id, supplier_ref, stage").eq("workspace_id", workspace.id).eq("supplier_id", provider.id).in("supplier_ref", refs),
      "Leer productos existentes",
    );
    for (const r of rows) existing.set(r.supplier_ref, { id: r.id, stage: r.stage });
  }
  const previousListed = new Map<string, number>();
  const from = new Date(now.getTime() - 10 * DAY).toISOString();
  const to = new Date(now.getTime() - 6 * DAY).toISOString();
  for (const ids of chunk([...existing.values()].map((e) => e.id), 150)) {
    const rows = must(
      await db.from("product_signals").select("product_id, value, captured_at").eq("metric", "listed_num").in("product_id", ids).gte("captured_at", from).lte("captured_at", to).order("captured_at", { ascending: true }),
      "Leer señales anteriores",
    );
    // Orden ascendente: se queda la medida más reciente dentro de la ventana.
    for (const r of rows) previousListed.set(r.product_id, Number(r.value));
  }

  const toEur = (p: SupplierProduct) =>
    p.cost === null ? null : Math.round((p.currency === "USD" ? p.cost / usdPerEur : p.cost) * 100) / 100;

  const scored = fetched.map((p) => {
    const known = existing.get(p.ref);
    const growth = known ? growthPct(previousListed.get(known.id), p.listedCount) : null;
    const result = scoreProduct(
      {
        category: p.category,
        // Precio de venta, plazo de envío, tendencia y anuncios aún no tienen fuente: se dejan sin dato.
        marginPct: null,
        shippingDaysMax: null,
        orderGrowthPct: growth,
        trendGrowthPct: null,
        newAds14d: null,
        competitors: p.listedCount,
      },
      rules,
    );
    const categoryBlock = result.blockers.find((b) => b.startsWith("categoría excluida"));
    return { p, known, growth, result, categoryBlock };
  });

  const baseRow = ({ p, result }: (typeof scored)[number]) => ({
    workspace_id: workspace.id,
    supplier_id: provider.id,
    supplier_ref: p.ref,
    title: p.title,
    category: p.category,
    supplier_url: p.url,
    cost_eur: toEur(p),
    score: result.score,
    images: p.imageUrl ? [p.imageUrl] : [],
    metadata: { warehouse_country: p.warehouseCountry, has_ce: p.hasCeCertification, supplier_cost: p.cost, supplier_currency: p.currency },
  });
  // Solo se marca como bloqueado lo nuevo o lo que sigue en radar; no se toca lo que ya avanzó de fase.
  const blocks = (s: (typeof scored)[number]) => Boolean(s.categoryBlock) && (!s.known || s.known.stage === "radar");
  const plainRows = scored.filter((s) => !blocks(s)).map(baseRow);
  const blockedRows = scored
    .filter(blocks)
    .map((s) => ({ ...baseRow(s), stage: "blocked", blocked_reason: s.categoryBlock!, stage_changed_at: now.toISOString() }));

  const idByRef = new Map<string, string>();
  for (const rows of [...chunk(plainRows, 500), ...chunk(blockedRows, 500)]) {
    const saved = must(
      await db.from("products").upsert(rows, { onConflict: "workspace_id,supplier_id,supplier_ref" }).select("id, supplier_ref"),
      "Guardar productos",
    );
    for (const r of saved) idByRef.set(r.supplier_ref, r.id);
  }

  const capturedAt = now.toISOString();
  const signals = scored.flatMap(({ p }) => {
    const product_id = idByRef.get(p.ref);
    if (!product_id) return [];
    const common = { workspace_id: workspace.id, product_id, source_id: provider.id, country: p.warehouseCountry, captured_at: capturedAt };
    return [
      ...(p.listedCount !== null ? [{ ...common, metric: "listed_num", value: p.listedCount }] : []),
      ...(p.inventory !== null ? [{ ...common, metric: "inventory", value: p.inventory }] : []),
    ];
  });
  for (const rows of chunk(signals, 1000)) {
    const { error } = await db.from("product_signals").insert(rows);
    if (error) throw new Error(`Guardar señales: ${error.message}`);
  }
  const scoreRows = scored.flatMap(({ p, result, growth }) => {
    const product_id = idByRef.get(p.ref);
    return product_id
      ? [{ workspace_id: workspace.id, product_id, score: result.score, breakdown: { ...result.breakdown, growth_pct: growth, blockers: result.blockers }, computed_at: capturedAt }]
      : [];
  });
  for (const rows of chunk(scoreRows, 1000)) {
    const { error } = await db.from("product_scores").insert(rows);
    if (error) throw new Error(`Guardar puntuaciones: ${error.message}`);
  }
  const usage = await db.from("usage_events").insert({ workspace_id: workspace.id, kind: "product_scanned", quantity: fetched.length, provider_id: provider.id });
  if (usage.error) throw new Error(`Guardar consumo: ${usage.error.message}`);

  return {
    fetched: fetched.length,
    created: fetched.filter((p) => !existing.has(p.ref)).length,
    blocked: blockedRows.length,
    withGrowth: scored.filter((s) => s.growth !== null).length,
    topScore: Math.max(...scored.map((s) => s.result.score)),
  };
}
