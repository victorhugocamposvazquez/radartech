# Arquitectura de RadarTech

## Flujo del negocio

1. **Radar.** Una tarea diaria trae productos de los proveedores, guarda señales en serie temporal y calcula una puntuación de 0 a 100.
2. **Test.** Los productos que superan `radar.min_score` y no tienen bloqueos reciben vídeos, que se publican en orgánico. Los vídeos hacen de prueba de mercado.
3. **Tienda o afiliado.** Si los vídeos superan los umbrales de retención y clics, el producto pasa a una tienda (margen alto) o se monetiza con enlace de afiliado (margen bajo).
4. **Escala.** Se reinvierte un porcentaje fijo del beneficio (`budget.reinvest_pct`) en lo que ya funcionó. Lo que no rinde en el plazo se retira solo.

Marketplaces (decisión de Hugo, 14 dic 2026): Amazon y similares serán un canal de venta más, detrás de su adaptador. Primero en dropshipping con proveedores con almacén en la UE (somos vendedor registrado, nuestro nombre en albaranes, devoluciones propias, responsable UE por GPSR); si un producto vende de forma constante, se compra stock para FBA. Es una fase posterior a la tienda propia.

Plan de datos: ver `docs/PLAN-DATOS.md`. Los datos de mercado y los resultados propios generan la ficha creativa de cada vídeo; cada vídeo es un experimento con atributos etiquetados.

Fases de un producto (`products.stage`): `radar`, `testing`, `live`, `affiliate`, `retired`, `blocked`. Cada cambio de fase automático se registra en `decisions`.

## Estado actual

Hecho: esquema, RLS, motor de puntuación, panel (resumen, radar con filtros, mi cuenta, sistema, cambios), adaptador de CJ Dropshipping y tarea diaria de recogida.

Sin hacer: fuentes de tendencia, anuncios, precio de venta y envío; ascenso automático de fase; generación y publicación de vídeos; tienda; cobro del SaaS.

Mientras falten el precio de venta y el plazo de envío, ningún producto puede ser elegible: el motor bloquea por "margen desconocido" y "plazo de envío desconocido". Es intencionado.

## Modelo de datos (Supabase, esquema `public`)

| Tabla | Para qué |
| --- | --- |
| `workspaces`, `workspace_members` | Clientes del sistema y sus usuarios. El negocio propio es el workspace `radartech`. |
| `providers` | Catálogo global de adaptadores (`kind`: `supplier`, `video_generator`, `store_engine`, `social_network`, `affiliate_program`, `signal_source`). |
| `workspace_providers` | Conexión y configuración de cada adaptador por cliente. |
| `rules` | Umbrales con los que decide el sistema, por workspace. |
| `products` | Productos y su fase. `margin_pct` es una columna calculada. |
| `product_signals` | Señales en el tiempo (`metric`: `listed_num`, `inventory`, y las que se añadan). |
| `product_scores` | Histórico de puntuaciones con su desglose. |
| `decisions` | Registro de cada decisión automática. |
| `stores`, `store_products` | Tiendas (marca en `branding`) y qué producto está en cuál. |
| `videos`, `video_posts`, `video_metrics` | Vídeos, su origen (`ai_full`, `supplier_reedit`, `hybrid`), coste, publicaciones y resultados. |
| `revenue_events` | Ventas, comisiones y devoluciones. |
| `usage_events` | Consumo por cliente, base del cobro por uso. |
| `alerts` | Avisos para el panel. |

Seguridad: RLS activo en todo. Los usuarios solo leen lo de sus workspaces (`private.is_workspace_member`) y solo pueden modificar `rules`. Las escrituras del sistema usan la clave secreta desde el servidor.

Nota: hoy los productos del radar pertenecen a un workspace. La decisión de negocio es que el radar sea compartido entre clientes (no importa que compitan), así que al abrir el SaaS habrá que mover productos y señales a un ámbito global.

## Puntuación (`src/lib/radar/score.ts`)

Pesos: demanda 30, tendencia 20, anuncios 15, competencia 15, margen 15, envío 5. Bloqueos independientes de la nota: categoría excluida, margen bajo o desconocido, envío lento o desconocido. Los pesos y curvas son una hipótesis inicial sin validar con ventas; se ajustarán con datos reales.

Con CJ como única fuente, "demanda" se mide como el crecimiento semanal de `listedNum` (tiendas que listan el producto) y "competencia" como su valor absoluto. Hacen falta 7 días de historial para que haya crecimiento.

## Adaptadores

Un adaptador implementa la interfaz de su tipo (por ejemplo `SupplierAdapter` en `src/lib/suppliers/types.ts`) y devuelve datos normalizados. Para añadir un proveedor: nuevo archivo en `src/lib/suppliers/`, fila en `providers` por migración, y pruebas del mapeo con una respuesta de ejemplo.

CJ Dropshipping: API 2.0, endpoint `product/listV2`, cabecera `CJ-Access-Token`, una llamada por segundo, 1.000 al día en cuentas gratuitas. Documentación: https://developers.cjdropshipping.com/en/api/api2/api/product.html. El adaptador no se ha probado todavía contra el API real, solo contra la forma documentada de la respuesta.

## Infraestructura

- GitHub `victorhugocamposvazquez/radartech`, rama `main`.
- Vercel: proyecto `radartech`, equipo DEV TEAM, https://radartech-ivory.vercel.app.
- Supabase: proyecto `radartech`, ref `bjckctgihaziilzvjzeq`, en la cuenta propia de RadarTech (antes estuvo en la organización Gradiox, ref `canzifdkbupkbezndhar`, ya en desuso).
- Variables de entorno: ver `.env.example` y la página Sistema del panel.

## Migraciones

`supabase/migrations/` contiene todas las migraciones en orden (0001 a 0005). Para montar un proyecto nuevo de Supabase basta con aplicarlas en ese orden.
