import { describe, expect, it } from "vitest";
import { growthPct } from "./growth";

describe("growthPct", () => {
  it("calcula el crecimiento", () => {
    expect(growthPct(100, 250)).toBe(150);
    expect(growthPct(200, 150)).toBe(-25);
  });
  it("devuelve null sin base de comparación", () => {
    expect(growthPct(null, 10)).toBeNull();
    expect(growthPct(0, 10)).toBeNull();
    expect(growthPct(10, null)).toBeNull();
  });
});
