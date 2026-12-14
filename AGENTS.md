<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# RadarTech: guía para agentes de IA

Lee esto antes de tocar nada. Vale para cualquier agente (Claude, Codex, Gemini, Cursor, Copilot u otros). Documentación en español; English readers: same rules apply.

Orden de lectura: este archivo → `docs/ESTADO.md` (en qué punto estamos) → `docs/ARQUITECTURA.md` → `docs/PLAN-DATOS.md` → `docs/PROYECCION.md` → `docs/DECISIONES.md` → `docs/DESARROLLO.md`.

## Qué es

Sistema autónomo de venta online (dropshipping y afiliados). Detecta productos con señales tempranas de demanda, genera y publica vídeos, y decide con datos qué productos pasan a tienda. Está pensado para venderse después como SaaS con cobro por uso.

## Principios que no se negocian

1. **Decide el sistema, no una persona.** Los productos entran, ascienden y se retiran por reglas y umbrales (tabla `rules`). No añadas pasos de aprobación manual.
2. **Todo es intercambiable.** Cada servicio externo (proveedor, generador de vídeo, motor de tienda, red social, afiliados) va detrás de un adaptador con una interfaz común y una fila en `providers`. Nunca acoples la lógica a un proveedor concreto.
3. **Multicliente desde el origen.** Toda tabla de datos lleva `workspace_id` y RLS por pertenencia. Cualquier tabla nueva también.
4. **Multitienda.** Productos, vídeos y ventas pueden pertenecer a varias tiendas; la marca de cada tienda es configuración, no código.
5. **Sin datos inventados.** Una señal que falta es `null` y puntúa cero. No pongas valores por defecto que parezcan datos reales, ni en código ni en la base de datos.
6. **Filtros de riesgo automáticos.** Categorías reguladas, marcas registradas y productos sin CE quedan fuera por regla.
7. **Vídeos de terceros no se reutilizan.** Solo metraje de proveedor con permiso (`videos.rights_ok`) o generado.

## Stack

Next.js (App Router, TypeScript, Tailwind) en Vercel. Supabase (Postgres, Auth, RLS). Pruebas con Vitest. Ojo al aviso de arriba: esta versión de Next tiene cambios (por ejemplo `src/proxy.ts` en lugar de middleware, y `cacheComponents` activado, que obliga a envolver en `<Suspense>` lo que lee datos por petición).

## Mapa del código

- `src/lib/radar/score.ts`: motor de puntuación (función pura).
- `src/lib/radar/ingest.ts`: recogida diaria: proveedor, señales, puntuación.
- `src/lib/suppliers/`: contrato `SupplierAdapter` y adaptadores (`cj.ts`).
- `src/lib/supabase/`: `server.ts` (sesión del usuario, respeta RLS) y `admin.ts` (clave secreta, solo servidor).
- `src/app/(panel)/`: panel privado (Resumen `/`, `/radar`, `/proyecto` (explicación no técnica), `/cuenta`, `/sistema`, `/cambios`, y `/videos`, `/tiendas`, `/ingresos` por llegar). Componentes comunes en `src/components/`. Usuario y espacio actual: `getPanelSession()` en `src/lib/panel/session.ts`. `src/app/login/`: acceso. `src/app/api/cron/`: tareas programadas (protegidas con `CRON_SECRET`, definidas en `vercel.json`).
- `src/content/system.ts`, `src/content/changelog.ts` y `src/content/proyecto.ts`: documentación que muestra el panel. Mantén la hoja de ruta de `proyecto.ts` al día con lo que esté hecho.
- `supabase/migrations/`: cambios de esquema.

## Cómo trabajar

- Se trabaja directamente en `main`; Vercel publica cada push.
- Antes de subir: `npm test`, `npm run lint` y `npm run build`.
- Cambios de esquema: archivo nuevo numerado en `supabase/migrations/` y aplicarlo al proyecto de Supabase `radartech` (ref `bjckctgihaziilzvjzeq`, cuenta propia de RadarTech).
- Comentarios, textos de interfaz y mensajes de commit en español.
- **Documentación obligatoria en cada cambio** (regla de Hugo: cualquier agente, también externo, debe poder continuar el trabajo sin preguntar). Al terminar: entrada arriba en `src/content/changelog.ts`; `docs/ESTADO.md` al día (hecho, pendiente, bloqueos); `docs/DECISIONES.md` si se decidió algo; `src/content/system.ts` si cambian servicios, variables, tareas o señales; `docs/ARQUITECTURA.md` o `docs/PLAN-DATOS.md` si cambia el diseño; hoja de ruta de `src/content/proyecto.ts` si cambia una fase. Lista completa en `docs/DESARROLLO.md`.
- **Proactividad**: Hugo no quiere ser el arquitecto. Propón el método completo, señala carencias y cuestiona el plan cuando haya algo mejor (ver `docs/DECISIONES.md`).
- Los secretos van en variables de entorno de Vercel. Nunca en el repo.
