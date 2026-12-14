import { describe, expect, it, vi } from "vitest";
import { CjAdapter, mapCjProduct } from "./cj";

// Forma documentada de un elemento de listV2.
const item = {
  id: "04A22450-67F0-4617-A132-E7AE7F8963B0",
  nameEn: "Personalized Belly-baring Cat Ear Hoody Coat",
  sku: "CJNSSYWY01847",
  bigImage: "https://example.com/a.png",
  sellPrice: "11.85",
  listedNum: 100,
  warehouseInventoryNum: 320,
  oneCategoryName: "Women's Clothing",
  twoCategoryName: "Tops & Sets",
  threeCategoryName: "Hoodies & Sweatshirts",
  hasCECertification: 1,
};

describe("mapCjProduct", () => {
  it("normaliza un producto de listV2", () => {
    const p = mapCjProduct(item, "DE")!;
    expect(p).toMatchObject({
      ref: item.id,
      title: item.nameEn,
      category: "Women's Clothing / Tops & Sets / Hoodies & Sweatshirts",
      cost: 11.85,
      currency: "USD",
      listedCount: 100,
      inventory: 320,
      hasCeCertification: true,
      warehouseCountry: "DE",
    });
  });

  it("prefiere el precio vigente con descuento", () => {
    expect(mapCjProduct({ ...item, nowPrice: "9.50" }, "DE")!.cost).toBe(9.5);
  });

  it("deja en null lo que no viene, sin inventarlo", () => {
    const p = mapCjProduct({ id: "x", nameEn: "y" }, "ES")!;
    expect(p.cost).toBeNull();
    expect(p.listedCount).toBeNull();
    expect(p.category).toBeNull();
    expect(p.hasCeCertification).toBeNull();
  });

  it("descarta elementos sin id o sin nombre", () => {
    expect(mapCjProduct({ nameEn: "y" }, "ES")).toBeNull();
    expect(mapCjProduct({ id: "x" }, "ES")).toBeNull();
  });
});

describe("CjAdapter", () => {
  const ok = (data: unknown) => new Response(JSON.stringify({ code: 200, result: true, message: "ok", data }));

  it("pide el token una vez, consulta por país y tipo, y quita duplicados", async () => {
    const fetchMock = vi.fn(async (url: string | URL | Request, _init?: RequestInit) => {
      void _init;
      const u = String(url);
      if (u.includes("getAccessToken")) return ok({ accessToken: "tok" });
      return ok({ content: [{ productList: [item] }] });
    });
    const adapter = new CjAdapter("key", fetchMock as unknown as typeof fetch, async () => {});
    const products = await adapter.listCandidates({ warehouseCountries: ["DE", "ES"], pagesPerQuery: 2 });

    expect(products).toHaveLength(1);
    const urls = fetchMock.mock.calls.map((c) => String(c[0]));
    expect(urls.filter((u) => u.includes("getAccessToken"))).toHaveLength(1);
    // 2 países x 2 tipos; no pide la página 2 porque la 1 no vino llena.
    expect(urls.filter((u) => u.includes("listV2"))).toHaveLength(4);
    expect(urls.some((u) => u.includes("countryCode=ES") && u.includes("productFlag=1"))).toBe(true);
    const listCall = fetchMock.mock.calls.find((c) => String(c[0]).includes("listV2"))!;
    expect((listCall[1] as RequestInit).headers).toEqual({ "CJ-Access-Token": "tok" });
  });

  it("falla con el mensaje de CJ cuando rechaza la llamada", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ code: 1600001, result: false, message: "Invalid API key", data: null })));
    const adapter = new CjAdapter("bad", fetchMock as unknown as typeof fetch, async () => {});
    await expect(adapter.listCandidates({ warehouseCountries: ["DE"], pagesPerQuery: 1 })).rejects.toThrow("Invalid API key");
  });
});
