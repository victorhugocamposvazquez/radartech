// Motor de puntuación del radar. Función pura: mismas señales y reglas, misma decisión.

export type ProductSignals = {
  category: string | null;
  marginPct: number | null;
  shippingDaysMax: number | null;
  /** Crecimiento de pedidos de los últimos 7 días frente a los 7 anteriores, en %. */
  orderGrowthPct: number | null;
  /** Crecimiento del interés de búsqueda en 30 días, en %. */
  trendGrowthPct: number | null;
  /** Anuncios nuevos detectados para el producto en los últimos 14 días. */
  newAds14d: number | null;
  /** Tiendas que ya venden el producto. */
  competitors: number | null;
};

export type RadarRules = {
  minScore: number;
  minMarginPct: number;
  maxShippingDays: number;
  blockedCategories: string[];
};

export type ScoreResult = {
  score: number;
  breakdown: Record<"demand" | "trend" | "ads" | "competition" | "margin" | "shipping", number>;
  /** Motivos que descartan el producto con independencia de la puntuación. */
  blockers: string[];
  eligible: boolean;
};

const WEIGHTS = { demand: 30, trend: 20, ads: 15, competition: 15, margin: 15, shipping: 5 } as const;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

export function scoreProduct(signals: ProductSignals, rules: RadarRules): ScoreResult {
  const blockers: string[] = [];

  if (signals.category) {
    const category = normalize(signals.category);
    const hit = rules.blockedCategories.find((b) => category.includes(normalize(b)));
    if (hit) blockers.push(`categoría excluida: ${hit}`);
  }
  if (signals.marginPct === null) blockers.push("margen desconocido");
  else if (signals.marginPct < rules.minMarginPct) blockers.push("margen por debajo del mínimo");
  if (signals.shippingDaysMax === null) blockers.push("plazo de envío desconocido");
  else if (signals.shippingDaysMax > rules.maxShippingDays) blockers.push("envío demasiado lento");

  // Una señal que falta puntúa 0: sin datos no se asume demanda.
  const parts = {
    // 0 % de crecimiento = 0; se satura en +200 %.
    demand: clamp01((signals.orderGrowthPct ?? 0) / 200),
    // Se satura en +100 %.
    trend: clamp01((signals.trendGrowthPct ?? 0) / 100),
    // Pocos anuncios nuevos = alguien lo está probando; demasiados = mercado saturado.
    ads: adsCurve(signals.newAds14d ?? 0),
    // Sin dato de competencia no se premia.
    competition: signals.competitors === null ? 0 : clamp01(1 - signals.competitors / 50),
    // Del mínimo exigido hasta 80 % de margen.
    margin:
      signals.marginPct === null
        ? 0
        : clamp01((signals.marginPct - rules.minMarginPct) / Math.max(1, 80 - rules.minMarginPct)),
    shipping:
      signals.shippingDaysMax === null
        ? 0
        : clamp01(1 - (signals.shippingDaysMax - 2) / Math.max(1, rules.maxShippingDays - 2)),
  };

  const breakdown = Object.fromEntries(
    Object.entries(parts).map(([k, v]) => [k, round2(v * WEIGHTS[k as keyof typeof WEIGHTS])]),
  ) as ScoreResult["breakdown"];
  const score = round2(Object.values(breakdown).reduce((a, b) => a + b, 0));

  return { score, breakdown, blockers, eligible: blockers.length === 0 && score >= rules.minScore };
}

/** Sube hasta 10 anuncios nuevos y cae a 0 al llegar a 60. */
function adsCurve(ads: number): number {
  if (ads <= 0) return 0;
  if (ads <= 10) return ads / 10;
  return clamp01(1 - (ads - 10) / 50);
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Convierte las filas de la tabla `rules` en reglas tipadas del radar. */
export function parseRadarRules(rows: { key: string; value: unknown }[]): RadarRules {
  const get = (key: string) => rows.find((r) => r.key === key)?.value;
  const num = (key: string) => {
    const n = Number(get(key));
    if (!Number.isFinite(n)) throw new Error(`Falta la regla ${key} o no es un número`);
    return n;
  };
  const blocked = get("radar.blocked_categories");
  if (!Array.isArray(blocked)) throw new Error("Falta la regla radar.blocked_categories");
  return {
    minScore: num("radar.min_score"),
    minMarginPct: num("radar.min_margin_pct"),
    maxShippingDays: num("radar.max_shipping_days"),
    blockedCategories: blocked.map(String),
  };
}
