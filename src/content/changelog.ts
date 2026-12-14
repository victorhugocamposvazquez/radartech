// Registro de cambios. Fuente única: lo muestra el panel en /cambios.
// Al terminar cualquier cambio visible o de arquitectura, añade una entrada ARRIBA del todo.

export type ChangeKind = "nuevo" | "mejora" | "arreglo" | "infra";
export type ChangelogEntry = { date: string; title: string; kind: ChangeKind; items: string[] };

export const changelog: ChangelogEntry[] = [
  {
    date: "2026-12-14",
    title: "Nuevo diseño del panel y de la pantalla de acceso",
    kind: "mejora",
    items: [
      "Pantalla de acceso a dos columnas con fondo de color en movimiento.",
      "Barra lateral de navegación, tarjetas, indicadores de estado y barras de puntuación.",
      "Registro de cambios en forma de línea de tiempo.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Documentación en el panel y para agentes de IA",
    kind: "nuevo",
    items: [
      "Página Sistema: servicios, variables, tareas programadas y adaptadores en uso.",
      "Página Cambios: este registro.",
      "AGENTS.md y docs/ARQUITECTURA.md con el contexto que necesita cualquier agente para continuar.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Recogida diaria del radar desde CJ Dropshipping",
    kind: "nuevo",
    items: [
      "Adaptador de proveedor intercambiable; el primero es CJ Dropshipping (almacenes de la UE).",
      "Tarea diaria que guarda productos, señales (tiendas que lo listan, inventario) y puntuación.",
      "Conversión de dólares a euros con el cambio oficial del BCE.",
      "Pendiente de activar: faltan las claves CJ_API_KEY y SUPABASE_SECRET_KEY en Vercel.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Panel publicado en Vercel",
    kind: "infra",
    items: ["Proyecto radartech en Vercel enlazado a la rama main: cada cambio se publica solo."],
  },
  {
    date: "2026-12-14",
    title: "Motor de puntuación y panel con acceso privado",
    kind: "nuevo",
    items: [
      "Puntuación de 0 a 100 por producto con filtros de exclusión (categoría, margen, envío).",
      "Acceso con correo y contraseña; cada cuenta solo ve su espacio de trabajo.",
      "Panel con embudo de productos, radar y reglas.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Base de datos preparada para varios clientes",
    kind: "infra",
    items: [
      "Espacios de trabajo aislados, medición de consumo y conexiones por cliente.",
      "Tablas de productos, señales, puntuaciones, tiendas, vídeos, ingresos, reglas, decisiones y alertas.",
    ],
  },
];
