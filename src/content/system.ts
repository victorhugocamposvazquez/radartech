// Inventario de lo que usa el sistema. Fuente única: lo muestra el panel en /sistema.
// Si añades o cambias un servicio, una variable, una tarea o un adaptador, actualiza este archivo.

export type Status = "activo" | "pendiente" | "previsto";

export const services: { name: string; role: string; detail: string; status: Status }[] = [
  { name: "GitHub", role: "Código", detail: "Repositorio victorhugocamposvazquez/radartech, rama main.", status: "activo" },
  { name: "Vercel", role: "Alojamiento y tareas programadas", detail: "Proyecto radartech (equipo DEV TEAM). Publica cada cambio de main.", status: "activo" },
  { name: "Supabase", role: "Base de datos y acceso de usuarios", detail: "Proyecto radartech (ref bjckctgihaziilzvjzeq) en la cuenta propia de RadarTech.", status: "activo" },
  { name: "CJ Dropshipping", role: "Proveedor: catálogo y señales del radar", detail: "API 2.0, una llamada por segundo. Falta la clave del API.", status: "pendiente" },
  { name: "Banco Central Europeo", role: "Cambio de dólar a euro", detail: "Tipo de cambio diario público, sin clave.", status: "activo" },
  { name: "Higgsfield", role: "Generador de vídeo", detail: "Primer generador previsto para el paso 2.", status: "previsto" },
  { name: "Shopify", role: "Motor de tienda: pagos y pedidos", detail: "Primer motor previsto para el paso 3.", status: "previsto" },
  { name: "TikTok, Instagram, YouTube, Facebook", role: "Publicación de vídeos", detail: "Previstas para el paso 2.", status: "previsto" },
];

export const envVars: { name: string; scope: "pública" | "secreta"; purpose: string; status: Status }[] = [
  { name: "NEXT_PUBLIC_SUPABASE_URL", scope: "pública", purpose: "Dirección del proyecto de Supabase.", status: "activo" },
  { name: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", scope: "pública", purpose: "Clave pública de Supabase para el acceso de usuarios.", status: "activo" },
  { name: "CRON_SECRET", scope: "secreta", purpose: "Protege las tareas programadas: solo Vercel puede lanzarlas.", status: "activo" },
  { name: "SUPABASE_SECRET_KEY", scope: "secreta", purpose: "Permite a las tareas del servidor escribir en la base de datos.", status: "pendiente" },
  { name: "CJ_API_KEY", scope: "secreta", purpose: "Clave del API de CJ Dropshipping.", status: "pendiente" },
];

export const jobs: { name: string; schedule: string; path: string; does: string }[] = [
  {
    name: "Recogida del radar",
    schedule: "Cada día a las 05:00 UTC",
    path: "/api/cron/radar",
    does: "Trae productos del proveedor, guarda las señales del día y recalcula la puntuación.",
  },
];

export const scoring: { signal: string; weight: number; source: string; status: Status }[] = [
  { signal: "Demanda: crecimiento semanal de tiendas que listan el producto", weight: 30, source: "CJ Dropshipping (necesita 7 días de historial)", status: "pendiente" },
  { signal: "Tendencia de búsqueda", weight: 20, source: "Sin fuente todavía", status: "previsto" },
  { signal: "Anuncios nuevos", weight: 15, source: "Sin fuente todavía", status: "previsto" },
  { signal: "Poca competencia", weight: 15, source: "CJ Dropshipping", status: "pendiente" },
  { signal: "Margen", weight: 15, source: "Falta fuente de precio de venta", status: "previsto" },
  { signal: "Envío rápido", weight: 5, source: "Falta cálculo de envío", status: "previsto" },
];
