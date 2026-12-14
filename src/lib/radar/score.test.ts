import { describe, expect, it } from "vitest";
import { parseRadarRules, scoreProduct, type ProductSignals, type RadarRules } from "./score";

const rules: RadarRules = {
  minScore: 70,
  minMarginPct: 55,
  maxShippingDays: 8,
  blockedCategories: ["salud", "suplementos"],
};

const strong: ProductSignals = {
  category: "Mascotas",
  marginPct: 75,
  shippingDaysMax: 4,
  orderGrowthPct: 180,
  trendGrowthPct: 90,
  newAds14d: 8,
  competitors: 5,
};

describe("scoreProduct", () => {
  it("da por elegible un producto con señales fuertes", () => {
    const r = scoreProduct(strong, rules);
    expect(r.blockers).toEqual([]);
    expect(r.score).toBeGreaterThanOrEqual(70);
    expect(r.eligible).toBe(true);
  });

  it("nunca pasa de 100 ni baja de 0", () => {
    const max = scoreProduct({ ...strong, orderGrowthPct: 9999, trendGrowthPct: 9999, newAds14d: 10, competitors: 0, marginPct: 99, shippingDaysMax: 1 }, rules);
    const min = scoreProduct({ ...strong, orderGrowthPct: -50, trendGrowthPct: -50, newAds14d: 0, competitors: 999 }, rules);
    expect(max.score).toBe(100);
    expect(min.score).toBeGreaterThanOrEqual(0);
    expect(min.eligible).toBe(false);
  });

  it("bloquea categorías excluidas aunque la puntuación sea alta, sin distinguir acentos ni mayúsculas", () => {
    const r = scoreProduct({ ...strong, category: "SALUD y bienestar" }, rules);
    expect(r.eligible).toBe(false);
    expect(r.blockers[0]).toContain("salud");
  });

  it("bloquea por margen bajo, envío lento o datos que faltan", () => {
    expect(scoreProduct({ ...strong, marginPct: 40 }, rules).blockers).toContain("margen por debajo del mínimo");
    expect(scoreProduct({ ...strong, shippingDaysMax: 20 }, rules).blockers).toContain("envío demasiado lento");
    expect(scoreProduct({ ...strong, marginPct: null }, rules).eligible).toBe(false);
    expect(scoreProduct({ ...strong, shippingDaysMax: null }, rules).eligible).toBe(false);
  });

  it("no inventa demanda cuando faltan señales", () => {
    const r = scoreProduct({ ...strong, orderGrowthPct: null, trendGrowthPct: null, newAds14d: null, competitors: null }, rules);
    expect(r.breakdown.demand + r.breakdown.trend + r.breakdown.ads + r.breakdown.competition).toBe(0);
    expect(r.eligible).toBe(false);
  });

  it("penaliza el mercado saturado de anuncios", () => {
    const few = scoreProduct({ ...strong, newAds14d: 8 }, rules).breakdown.ads;
    const many = scoreProduct({ ...strong, newAds14d: 60 }, rules).breakdown.ads;
    expect(few).toBeGreaterThan(many);
    expect(many).toBe(0);
  });
});

describe("parseRadarRules", () => {
  it("lee las reglas de la tabla", () => {
    expect(
      parseRadarRules([
        { key: "radar.min_score", value: 70 },
        { key: "radar.min_margin_pct", value: 55 },
        { key: "radar.max_shipping_days", value: 8 },
        { key: "radar.blocked_categories", value: ["salud"] },
      ]),
    ).toEqual({ minScore: 70, minMarginPct: 55, maxShippingDays: 8, blockedCategories: ["salud"] });
  });

  it("falla si falta una regla en vez de asumir un valor", () => {
    expect(() => parseRadarRules([])).toThrow();
  });
});
