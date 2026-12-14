import type { ListOptions, SupplierAdapter, SupplierProduct } from "./types";

// API 2.0 de CJ Dropshipping: https://developers.cjdropshipping.com/en/api/api2/api/product.html
const BASE = "https://developers.cjdropshipping.com/api2.0/v1";
// El API admite una llamada por segundo.
const MIN_INTERVAL_MS = 1100;
// productFlag de listV2: 0 = en tendencia, 1 = nuevos.
const PRODUCT_FLAGS = [0, 1] as const;

type CjEnvelope<T> = { code: number; result: boolean; message: string; data: T };
type CjListData = { content?: { productList?: Record<string, unknown>[] }[] };

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);

/** Convierte un elemento de `productList` de listV2 al formato común. Devuelve null si no trae id o nombre. */
export function mapCjProduct(item: Record<string, unknown>, warehouseCountry: string): SupplierProduct | null {
  const ref = str(item.id);
  const title = str(item.nameEn);
  if (!ref || !title) return null;
  const category =
    [item.oneCategoryName, item.twoCategoryName, item.threeCategoryName].map(str).filter(Boolean).join(" / ") || null;
  // nowPrice es el precio vigente si hay descuento; si no viene, vale sellPrice.
  const cost = num(item.nowPrice) ?? num(item.sellPrice);
  const ce = item.hasCECertification;
  return {
    ref,
    title,
    category,
    imageUrl: str(item.bigImage),
    cost,
    currency: "USD",
    listedCount: num(item.listedNum),
    inventory: num(item.warehouseInventoryNum),
    hasCeCertification: ce === null || ce === undefined ? null : ce === true || ce === 1 || ce === "1",
    warehouseCountry,
    url: `https://cjdropshipping.com/product/-p-${ref}.html`,
    raw: item,
  };
}

export class CjAdapter implements SupplierAdapter {
  readonly slug = "cj";
  private token: string | null = null;
  private lastCall = 0;

  constructor(
    private readonly apiKey: string,
    private readonly fetchImpl: typeof fetch = fetch,
    private readonly sleep: (ms: number) => Promise<void> = (ms) => new Promise((r) => setTimeout(r, ms)),
  ) {}

  private async throttle() {
    const wait = this.lastCall + MIN_INTERVAL_MS - Date.now();
    if (wait > 0) await this.sleep(wait);
    this.lastCall = Date.now();
  }

  private async call<T>(path: string, init?: RequestInit): Promise<T> {
    await this.throttle();
    const res = await this.fetchImpl(`${BASE}${path}`, init);
    if (!res.ok) throw new Error(`CJ respondió ${res.status} en ${path.split("?")[0]}`);
    const body = (await res.json()) as CjEnvelope<T>;
    if (!body.result) throw new Error(`CJ rechazó ${path.split("?")[0]}: ${body.message} (código ${body.code})`);
    return body.data;
  }

  private async accessToken(): Promise<string> {
    if (this.token) return this.token;
    const data = await this.call<{ accessToken: string }>("/authentication/getAccessToken", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ apiKey: this.apiKey }),
    });
    this.token = data.accessToken;
    return this.token;
  }

  async listCandidates({ warehouseCountries, pagesPerQuery }: ListOptions): Promise<SupplierProduct[]> {
    const token = await this.accessToken();
    const byRef = new Map<string, SupplierProduct>();
    for (const country of warehouseCountries) {
      for (const flag of PRODUCT_FLAGS) {
        for (let page = 1; page <= pagesPerQuery; page++) {
          const query = new URLSearchParams({
            countryCode: country,
            productFlag: String(flag),
            page: String(page),
            size: "100",
            orderBy: "1",
            sort: "desc",
            features: "enable_category",
          });
          const data = await this.call<CjListData>(`/product/listV2?${query}`, {
            headers: { "CJ-Access-Token": token },
          });
          const items = (data.content ?? []).flatMap((c) => c.productList ?? []);
          for (const item of items) {
            const mapped = mapCjProduct(item, country);
            // Un producto puede salir en varios almacenes; se queda el primero.
            if (mapped && !byRef.has(mapped.ref)) byRef.set(mapped.ref, mapped);
          }
          if (items.length < 100) break;
        }
      }
    }
    return [...byRef.values()];
  }
}
