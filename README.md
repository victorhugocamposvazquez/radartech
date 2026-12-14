# RadarTech

Sistema autónomo de venta online: detecta productos con señales tempranas de demanda, genera y publica vídeos, y decide con datos qué productos pasan a tienda.

## Piezas

- **Radar**: puntúa productos según señales (pedidos, tendencias, anuncios, competencia).
- **Vídeos**: generación y publicación en TikTok, Reels, Shorts y Facebook.
- **Tiendas**: plantilla Next.js multitienda con marca configurable.
- **Panel**: embudo de productos, vídeos, ingresos, reglas y alertas.

Cada servicio externo (generador de vídeo, motor de tienda, proveedor, red social, afiliados) va detrás de un adaptador intercambiable, registrado en la tabla `providers`.

## Stack

Next.js (App Router, TypeScript, Tailwind), Supabase (Postgres) y Vercel.

## Desarrollo

```bash
npm install
npm run dev
```

## Variables de entorno

Copia `.env.example` a `.env.local` y completa la clave pública de Supabase. En Vercel están definidas en el proyecto `radartech`.

## Pruebas

```bash
npm test
```
