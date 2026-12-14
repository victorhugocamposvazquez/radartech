# RadarTech

Sistema autónomo de venta online (dropshipping, afiliados y, más adelante, marketplaces). Detecta productos con señales tempranas de demanda, genera vídeos a partir de datos, los publica en redes y decide con números qué productos pasan a la venta. Está diseñado para poder venderse después como SaaS con cobro por uso.

> English summary for external agents: RadarTech is an autonomous e-commerce system (product radar → data-driven videos → store/affiliate/marketplace). Docs and code comments are in Spanish. Start with `AGENTS.md`, then `docs/ESTADO.md`.

## Por dónde empezar (personas y agentes de IA)

| Documento | Para qué |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Reglas obligatorias para cualquier agente: principios, mapa del código, cómo trabajar. |
| [`docs/ESTADO.md`](docs/ESTADO.md) | Qué está hecho, qué falta, qué bloquea y cuál es el siguiente paso. **Léelo antes de empezar una tarea.** |
| [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) | Flujo del negocio, modelo de datos, puntuación, adaptadores e infraestructura. |
| [`docs/PLAN-DATOS.md`](docs/PLAN-DATOS.md) | Cómo los datos deciden qué vídeos se crean y cómo se mide hasta el beneficio. |
| [`docs/DECISIONES.md`](docs/DECISIONES.md) | Decisiones tomadas, con fecha y motivo. No las reabras sin un dato nuevo. |
| [`docs/DESARROLLO.md`](docs/DESARROLLO.md) | Puesta en marcha local, variables, migraciones, despliegue, pruebas y capturas. |
| [`llms.txt`](llms.txt) | Índice corto para agentes externos. |

En el panel desplegado hay además una explicación no técnica (`/proyecto`), el inventario de servicios (`/sistema`) y el registro de cambios (`/cambios`).

## Inicio rápido

```bash
npm install
cp .env.example .env.local   # rellena las claves (ver docs/DESARROLLO.md)
npm run dev
```

Comprobaciones antes de subir cualquier cambio: `npm test`, `npm run lint` y `npm run build`.

## Stack

Next.js 16 (App Router, TypeScript, Tailwind v4) en Vercel, Supabase (Postgres, Auth, RLS) y Vitest.
