import { describe, expect, it } from "vitest";
import { daysAgoIso, initials, sumByDay } from "./format";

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

describe("sumByDay", () => {
  const now = new Date("2026-12-14T10:00:00Z");
  it("agrupa por día de Madrid y rellena con ceros", () => {
    const rows = [
      { at: "2026-12-14T08:00:00Z", v: 2 },
      { at: "2026-12-14T09:00:00Z", v: 3 },
      { at: "2026-12-12T23:30:00Z", v: 1 }, // 13 de diciembre en Madrid
      { at: "2026-11-01T00:00:00Z", v: 99 }, // fuera del periodo
    ];
    expect(sumByDay(rows, (r) => r.at, (r) => r.v, 3, now)).toEqual([
      { day: "2026-12-12", value: 0 },
      { day: "2026-12-13", value: 1 },
      { day: "2026-12-14", value: 5 },
    ]);
  });
});
