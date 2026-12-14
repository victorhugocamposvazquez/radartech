import { describe, expect, it } from "vitest";
import { parseEcbUsdRate } from "./fx";

describe("parseEcbUsdRate", () => {
  it("lee el cambio del XML del BCE", () => {
    const xml = `<Cube><Cube time='2026-12-11'><Cube currency='USD' rate='1.0842'/><Cube currency='JPY' rate='160.1'/></Cube></Cube>`;
    expect(parseEcbUsdRate(xml)).toBe(1.0842);
  });
  it("falla si no viene el dólar", () => {
    expect(() => parseEcbUsdRate("<Cube/>")).toThrow();
  });
});
