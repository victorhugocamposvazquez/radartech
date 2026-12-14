import { describe, expect, it } from "vitest";
import { daysAgoIso, initials } from "./format";

describe("initials", () => {
  it("usa las dos primeras partes del nombre del correo", () => {
    expect(initials("hugo.campos@example.com")).toBe("HC");
  });
  it("usa las dos primeras letras si no hay separadores", () => {
    expect(initials("hugo@example.com")).toBe("HU");
  });
  it("no falla con correos vacíos", () => {
    expect(initials("")).toBe("?");
  });
});

describe("daysAgoIso", () => {
  it("resta días a la fecha dada", () => {
    expect(daysAgoIso(30, new Date("2026-12-31T00:00:00Z"))).toBe("2026-12-01T00:00:00.000Z");
  });
});
