# Estado del proyecto

Última actualización: 14 dic 2026. **Actualiza este archivo al terminar cualquier tarea** (qué cambió, qué queda, qué bloquea). Es lo primero que lee un agente nuevo.

## Resumen en una línea

Cimientos y radar construidos y desplegados; el radar aún no recoge datos reales porque faltan dos claves en Vercel.

## Hecho

- Base de datos multicliente con RLS (migraciones 0001 a 0005) en Supabase `bjckctgihaziilzvjzeq`.
- Motor de puntuación (`src/lib/radar/score.ts`) con pruebas.
- Adaptador de CJ Dropshipping y tarea diaria `/api/cron/radar` (05:00 UTC). **Sin probar contra el API real.**
- Panel en https://radartech-ivory.vercel.app: acceso, Inicio, Radar, El proyecto (no técnico), Mi cuenta, Sistema, Cambios. Vídeos, Tiendas e Ingresos marcados "Pronto".
- Proyección de gastos y beneficios por fase en `docs/PROYECCION.md` (escenarios orgánicos y con anuncios de pago, con estadísticas del sector; recalcular con datos reales).
- Documentación: `AGENTS.md`, `docs/*`, `llms.txt`, contenido del panel en `src/content/`.

## Bloqueos (dependen de Hugo)

| Qué | Dónde | Efecto |
| --- | --- | --- |
| `CJ_API_KEY` | Variables de Vercel | Sin ella la tarea diaria devuelve 503 y no entra ningún producto. |
| `SUPABASE_SECRET_KEY` | Variables de Vercel | Sin ella las tareas del servidor no pueden escribir. |
| Acceso a Google Trends API (alfa) | https://developers.google.com/search/apis/trends | Señal de tendencia sin fuente. |

Comprobado en Vercel el 14 dic 2026: solo existen `CRON_SECRET`, `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

## Pendiente (no bloqueado), por prioridad

1. **Enlaces con identificador por vídeo** y tabla de eventos (base de la medición; ver `docs/PLAN-DATOS.md` §4 y §6).
2. **Margen neto** en vez de bruto en el motor de puntuación (envío, comisiones, IVA, devoluciones, coste de vídeo).
3. Fuentes de precio de venta y plazo de envío (hoy ningún producto puede ser elegible, a propósito).
4. Ingesta de Meta Ad Library (señal "anuncios").
5. Ascenso automático de fase y registro en `decisions`, con las reglas de gasto propuestas en `docs/PROYECCION.md` §6.
6. Fichas creativas y generación de vídeo (Higgsfield como primer adaptador), con etiqueta obligatoria de contenido IA.
7. Plantilla de tienda y adaptador de motor de tienda.
8. Cerrar el registro abierto del login cuando ya no haga falta (hoy cualquiera puede crear cuenta, aunque sin espacio de trabajo no ve datos).

## Riesgos conocidos

- El adaptador de CJ se escribió con la documentación, no con respuestas reales: revisar el mapeo en la primera ejecución.
- Los pesos de la puntuación son una hipótesis sin validar con ventas.
- El radar hoy es por workspace; para el SaaS debe pasar a ámbito global (ver `docs/ARQUITECTURA.md`).
