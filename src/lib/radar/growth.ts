/**
 * Crecimiento porcentual entre una medida anterior y la actual.
 * Devuelve null si no hay medida anterior o era cero: sin base no se puede hablar de crecimiento.
 */
export function growthPct(previous: number | null | undefined, current: number | null | undefined): number | null {
  if (previous == null || current == null || previous <= 0) return null;
  return Math.round(((current - previous) / previous) * 10000) / 100;
}
