// Registro de cambios. Fuente única: lo muestra el panel en /cambios.
// Al terminar cualquier cambio visible o de arquitectura, añade una entrada ARRIBA del todo.

export type ChangeKind = "nuevo" | "mejora" | "arreglo" | "infra";
export type ChangelogEntry = { date: string; title: string; kind: ChangeKind; items: string[] };

export const changelog: ChangelogEntry[] = [
  {
    date: "2026-12-14",
    title: "Proyección de gastos y beneficios por fase",
    kind: "nuevo",
    items: [
      "Nuevo docs/PROYECCION.md: estadísticas del sector, economía de un pedido, tres escenarios (pesimista, base, optimista) y gasto por fase.",
      "Propuesta de reglas de gasto: tope fijo, subir de fase solo si se paga sola y parada tras 3 meses sin cubrir costes.",
      "Escenarios con anuncios de pago (Meta y TikTok, datos de España): packs para subir el pedido medio, prueba de 150 € por ganador y apagado automático.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Documentación para cualquier agente, también externo",
    kind: "infra",
    items: [
      "README como punto de entrada, llms.txt e instrucciones para Gemini y Copilot que remiten a AGENTS.md.",
      "Nuevos docs/ESTADO.md (hecho, pendiente y bloqueos), docs/DECISIONES.md (decisiones con fecha y motivo) y docs/DESARROLLO.md (instalación, variables, migraciones, despliegue).",
      "AGENTS.md obliga a mantener esta documentación al día en cada cambio.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Plan de datos: los datos deciden qué vídeos se crean",
    kind: "nuevo",
    items: [
      "Nuevo plan en docs/PLAN-DATOS.md: fuentes de mercado, ficha creativa automática, variantes como experimento, medición hasta el beneficio y aprendizaje por atributo.",
      "Nueva sección «El cerebro de datos» y fase en la hoja de ruta de la página El proyecto.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Marketplaces en la hoja de ruta",
    kind: "mejora",
    items: ["Vender en Amazon y otros marketplaces queda como fase opcional de la hoja de ruta, como un canal de venta más."],
  },
  {
    date: "2026-12-14",
    title: "Página «El proyecto» para todos los públicos",
    kind: "nuevo",
    items: [
      "Nueva sección /proyecto en el menú: qué es RadarTech, el problema que resuelve, los cuatro pasos, ventajas, fuentes de ingresos, países, hoja de ruta, riesgos y glosario.",
      "Escrita sin tecnicismos; el contenido vive en src/content/proyecto.ts.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Base de datos en la cuenta propia de RadarTech",
    kind: "infra",
    items: [
      "Nuevo proyecto de Supabase (ref bjckctgihaziilzvjzeq) en una cuenta dedicada, fuera de Gradiox.",
      "Migraciones 0001 a 0005 aplicadas; el panel apunta ya a la nueva base de datos.",
      "Los usuarios deben registrarse de nuevo: las cuentas del proyecto antiguo no se trasladan.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Diseño más limpio y denso",
    kind: "mejora",
    items: [
      "Acceso con banda diagonal de color y tarjeta centrada.",
      "Barra lateral blanca y compacta; cabecera con buscador de productos, ayuda, alertas, ajustes y menú de usuario.",
      "Inicio con gráfico de actividad de 30 días, indicadores laterales y gráficos de candidatos, ingresos y costes.",
      "Nueva función daily_radar_stats en la base de datos para los gráficos.",
    ],
  },
  {
    date: "2026-12-14",
    title: "Panel completo con zona de usuario",
    kind: "nuevo",
    items: [
      "Zona Mi cuenta: perfil, espacio de trabajo, cambio de contraseña y cierre de sesión en todos los dispositivos.",
      "Menú de usuario con avatar, cabecera con ruta y aviso de alertas.",
      "Página de Resumen: indicadores de 30 días, distribución de puntuaciones, puesta en marcha, alertas y decisiones.",
      "Radar en su propia página, con filtro por fase y búsqueda.",
      "Barra lateral por secciones y apartados de Vídeos, Tiendas e Ingresos (se activan en los pasos 2 y 3).",
    ],
  },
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
