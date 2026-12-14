export function initials(email: string): string {
  const name = email.split("@")[0] ?? "";
  const parts = name.split(/[._-]+/).filter(Boolean);
  const letters = parts.length >= 2 ? parts[0][0] + parts[1][0] : name.slice(0, 2);
  return letters.toUpperCase() || "?";
}

export const ROLE_LABEL: Record<string, string> = { owner: "Propietario", admin: "Administrador", member: "Miembro" };
export const PLAN_LABEL: Record<string, string> = { internal: "Interno", free: "Gratis", pro: "Pro" };

export function formatDate(iso: string | null, withTime = false): string {
  if (!iso) return "–";
  return new Date(iso).toLocaleString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    timeZone: "Europe/Madrid",
  });
}

export const eur = (n: number) => n.toLocaleString("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });

/** Fecha ISO de hace `days` días. */
export function daysAgoIso(days: number, now: Date = new Date()): string {
  return new Date(now.getTime() - days * 86_400_000).toISOString();
}

/** Día (AAAA-MM-DD) en hora de Madrid. */
export function madridDay(iso: string | Date): string {
  return new Date(iso).toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });
}

/** Suma valores por día para los últimos `days` días (el último es hoy). Los días sin datos valen 0. */
export function sumByDay<T>(rows: T[], dateOf: (r: T) => string, valueOf: (r: T) => number, days: number, now: Date = new Date()): { day: string; value: number }[] {
  const out = Array.from({ length: days }, (_, i) => ({ day: madridDay(new Date(now.getTime() - (days - 1 - i) * 86_400_000)), value: 0 }));
  const index = new Map(out.map((d, i) => [d.day, i]));
  for (const r of rows) {
    const i = index.get(madridDay(dateOf(r)));
    if (i !== undefined) out[i].value += valueOf(r);
  }
  return out;
}

export function shortDay(day: string): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });
}
