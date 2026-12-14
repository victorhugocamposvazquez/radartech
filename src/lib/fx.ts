/** Tipo de cambio oficial del BCE: cuántos dólares vale un euro. */
export function parseEcbUsdRate(xml: string): number {
  const match = xml.match(/currency=['"]USD['"]\s+rate=['"]([\d.]+)['"]/);
  const rate = match ? Number(match[1]) : NaN;
  if (!Number.isFinite(rate) || rate <= 0) throw new Error("No se encontró el cambio USD en la respuesta del BCE");
  return rate;
}

export async function fetchUsdPerEur(fetchImpl: typeof fetch = fetch): Promise<number> {
  const res = await fetchImpl("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml");
  if (!res.ok) throw new Error(`El BCE respondió ${res.status}`);
  return parseEcbUsdRate(await res.text());
}
