import { describe, expect, it } from "vitest";
import { periodChange } from "./chart";

describe("periodChange", () => {
  it("compara la segunda mitad con la primera", () => {
    expect(periodChange([1, 1, 2, 2])).toBe(100);
    expect(periodChange([4, 4, 2, 2])).toBe(-50);
  });
  it("devuelve null sin base", () => {
    expect(periodChange([0, 0, 3, 4])).toBeNull();
    expect(periodChange([])).toBeNull();
  });
});
