# Desarrollo, despliegue y operación

## Requisitos

Node.js 22 o superior y npm. Next.js 16 tiene cambios importantes respecto a versiones anteriores: lee las guías en `node_modules/next/dist/docs/` antes de escribir código (ver `AGENTS.md`).

## Puesta en marcha local

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Variables de entorno

La lista completa, con su estado, está en `src/content/system.ts` (`envVars`) y en la página Sistema del panel.

| Variable | Tipo | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | pública | Dirección del proyecto Supabase (`https://bjckctgihaziilzvjzeq.supabase.co`). |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | pública | Clave pública para el acceso de usuarios. |
| `SUPABASE_SECRET_KEY` | secreta | Escrituras del servidor (salta RLS). Solo en `src/lib/supabase/admin.ts`. |
| `CJ_API_KEY` | secreta | API de CJ Dropshipping. |
| `CRON_SECRET` | secreta | Protege `/api/cron/*`. |

Las variables `NEXT_PUBLIC_*` se incrustan al compilar: si cambian, hay que volver a compilar. Los secretos viven solo en Vercel; nunca en el repo.

## Comprobaciones antes de subir

```bash
npm test          # Vitest (pruebas junto a cada módulo: *.test.ts)
npm run lint
npm run build
```

## Base de datos

- Esquema en `supabase/migrations/`, numerado y en orden. Un proyecto nuevo se monta aplicándolas todas en orden.
- Cambio de esquema: archivo nuevo `NNNN_descripcion.sql`, aplicarlo al proyecto `bjckctgihaziilzvjzeq` (por MCP de Supabase o `supabase db push`) y actualizar la tabla de `docs/ARQUITECTURA.md`.
- Toda tabla nueva: `workspace_id`, RLS activado y políticas con `private.is_workspace_member`.
- Tras crear una cuenta en el panel, el usuario debe añadirse a `workspace_members` del workspace `radartech` para ver datos.

## Despliegue

- Vercel (proyecto `radartech`, equipo DEV TEAM) publica cada push a `main` en https://radartech-ivory.vercel.app.
- Tareas programadas en `vercel.json`. Para lanzar la del radar a mano:

```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://radartech-ivory.vercel.app/api/cron/radar
```

## Capturas del panel sin sesión (solo local)

Para revisar el diseño sin Supabase real, se añade temporalmente al principio de `proxy()` en `src/proxy.ts` y de `getPanelSession` en `src/lib/panel/session.ts` un retorno condicionado a `process.env.SHOT` (dejar pasar y devolver un usuario de prueba). Se compila con `SHOT=1` y valores ficticios de `NEXT_PUBLIC_SUPABASE_*`, se hacen las capturas con Playwright y **se deshace el cambio antes de subir**. Nunca se sube al repo.

## Al terminar cualquier cambio

1. Entrada nueva arriba en `src/content/changelog.ts`.
2. `src/content/system.ts` si cambian servicios, variables, tareas o señales.
3. `docs/ESTADO.md`: qué está hecho, qué queda y qué bloquea.
4. `docs/DECISIONES.md` si se decidió algo.
5. `docs/ARQUITECTURA.md` o `docs/PLAN-DATOS.md` si cambia el diseño.
6. Hoja de ruta en `src/content/proyecto.ts` si cambia el estado de una fase.
