# Proyección de gastos y beneficios por fase

Pedido por Hugo el 14 dic 2026 ("hazlo basado en datos y estadísticas"). **No es una promesa**: RadarTech no tiene aún ninguna venta. Son tres escenarios construidos con estadísticas públicas del sector y supuestos explícitos. En cuanto haya datos propios, esta proyección se recalcula con ellos y los supuestos se sustituyen por medidas reales.

Actualiza este archivo cuando cambie un precio, una fase o cuando existan datos reales (ver "Cuándo se recalcula").

## 1. Lo que dicen las estadísticas del sector

| Dato | Valor | Fuente |
| --- | --- | --- |
| Tiendas de dropshipping que fracasan o se abandonan el primer año | 80–90 % | Branvas, citado por TrueProfit (2026) |
| Tiendas que se mantienen rentables a largo plazo | 10–20 % | Dropshipping.com, citado por SaleHoo; TrueProfit |
| Margen bruto medio | 67 % | TrueProfit, más de 5.000 tiendas (oct 2026) |
| Margen neto medio | 18,6 % (principiantes por debajo del 10 %, los mejores hasta el 30 %) | TrueProfit; SaleHoo |
| Conversión de una tienda de dropshipping sin marca | 1–2 % (media general 1–3 %) | ecomcalctools (2026) |
| Visualizaciones medias por vídeo en TikTok, cuentas de 1–5 mil seguidores | 350 (945 con 5–10 mil; 3.240 con 10–50 mil) | Socialinsider, datos de 2025 |
| Coste medio por compra en anuncios de Meta | 38 $ (49 $ en electrónica) | Dato de Meta 2025 citado por SaleHoo |
| Devoluciones en comercio online en la UE | 18–22 % de pedidos de media; electrónica 5–15 % | eightx (2026), estimación del sector |
| Comisión de TikTok Shop España desde el 8 ene 2026 | 9 % (7 % en algunas categorías; 4 % 60 días para nuevos) | marketing4ecommerce |
| Problemas principales de los vendedores | Retrasos de envío 64 %, margen bajo por anuncios caros 52 %, proveedores poco fiables 48 % | Encuesta a 3.161 tiendas, citada por SaleHoo |

Conclusiones que guían el diseño:

1. **Lo normal es perder dinero.** La mayoría fracasa por pagar anuncios para descubrir qué vende. Por eso RadarTech valida con vídeo orgánico antes de gastar en anuncios, y sube de fase solo cuando los datos lo justifican.
2. **Los anuncios no cuadran con productos baratos sin validar.** Un producto de 35 € deja unos 15,7 € de margen por pedido; un coste por compra de 38 $ lo convierte en pérdida. Solo se anuncia lo que ya vende en orgánico, con un tope.
3. **El orgánico es un juego de volumen.** Con 350–1.000 visualizaciones por vídeo, hacen falta cientos de vídeos al mes. Por eso el coste por vídeo (metraje del proveedor reeditado antes que IA completa) es la variable que más importa al principio.

## 2. Economía de un pedido (tienda propia, España)

| Concepto | Importe | Base |
| --- | --- | --- |
| Precio de venta (IVA incluido) | 34,90 € | Supuesto: gadget de precio medio |
| Precio sin IVA (21 %) | 28,84 € | |
| Producto + envío desde almacén UE | −11,00 € | Supuesto: margen bruto ~62 %, por debajo de la media del 67 % |
| Comisión de pago (tarjetas UE, ~1,5 % + 0,25 €) | −0,68 € | Tarifa estándar de pasarelas con tarjetas del EEE |
| Devoluciones esperadas (10 % × 15 € perdidos) | −1,50 € | Electrónica 5–15 % |
| **Margen por pedido antes de marketing** | **15,66 €** | |

En TikTok Shop se resta además el 9 % de comisión (unos 3 €), pero la compra ocurre dentro de la app y suele convertir más. El sistema lo comparará como un canal más.

## 3. Embudo orgánico por escenario

Pedidos por vídeo = visualizaciones medias × clics al enlace × conversión de la tienda.

| Escenario | Visualizaciones medias por vídeo | Clic al enlace | Conversión | Pedidos por cada 100 vídeos |
| --- | --- | --- | --- | --- |
| Pesimista | 400 (cuenta pequeña) | 0,3 % | 1,0 % | 1,2 |
| Base | 1.000 | 0,5 % | 1,5 % | 7,5 |
| Optimista | 3.000 (algún vídeo viral) | 0,8 % | 2,5 % | 60 |

Las visualizaciones y la conversión salen de los datos del punto 1. **El clic al enlace es la cifra menos respaldada**: no hay estadística pública fiable para enlaces en orgánico. Es lo primero que se medirá con los enlaces con identificador por vídeo.

## 4. Fases, gastos y resultado mensual

Las fases coinciden con la hoja de ruta. **Regla clave: el gasto fijo solo sube cuando la fase anterior se paga sola.** El escenario pesimista nunca llega a la fase 2, porque las reglas lo frenan.

### Fase 0: construcción (ahora, mes 1)

| Gasto mensual | Importe |
| --- | --- |
| Vercel, Supabase, CJ, PostHog | 0 € (planes gratuitos) |
| Dominio | ~1 € |
| **Total** | **0–20 €** |

Ingresos: 0. Ojo: el plan gratuito de Vercel no admite uso comercial; al abrir la tienda hay que pasar a Pro.

### Fase 1: validación orgánica (meses 2–4, ~150 vídeos/mes)

| Gasto mensual | Importe |
| --- | --- |
| Higgsfield Plus (1.200 créditos; un clip de 5 s en 720p ≈ 7,5 créditos) | ~55 € |
| Vercel Pro + Supabase Pro | ~45 € |
| Cuota de autónomo (tarifa plana, a confirmar con gestoría) | ~80 € |
| Gestoría y varios | ~60 € |
| **Total fijo** | **~240 €** |

| Escenario | Pedidos/mes | Facturación | Beneficio mensual |
| --- | --- | --- | --- |
| Pesimista | 2 | 63 € | −212 € |
| Base | 11 | 393 € | −64 € |
| Optimista | 90 | 3.141 € | +1.169 € |

### Fase 2: ganadores y afiliados (meses 5–8, ~400 vídeos/mes)

Solo se entra si en fase 1 el margen cubre los gastos fijos. Gasto fijo ~400 €/mes (Higgsfield Ultra ~120 €, voz IA, modelo de lenguaje para las fichas creativas, infraestructura, autónomo, gestoría).

| Escenario | Pedidos/mes | Facturación | Beneficio mensual |
| --- | --- | --- | --- |
| Pesimista | (no llega; se queda en fase 1) | | |
| Base | 30 | 1.047 € | +70 € |
| Optimista | 240 | 8.376 € | +3.358 € |

### Fase 3: escala UE y anuncios en ganadores (meses 9–18, ~1.200 vídeos/mes en 5 idiomas)

Gasto fijo ~1.000 €/mes. Se reinvierte el 50 % del beneficio orgánico en anuncios, solo en productos ya validados, con un coste por compra objetivo de 9–12 € (muy por debajo de la media de Meta, porque son creatividades y productos ya probados).

| Escenario | Pedidos/mes | Facturación | Anuncios | Beneficio mensual |
| --- | --- | --- | --- | --- |
| Base | 107 | 3.736 € | 205 € | +472 € |
| Optimista | 1.291 | 45.051 € | 5.138 € | +14.078 € |

Los beneficios son antes de IRPF o Impuesto de Sociedades.

### Fase 4: SaaS

Solo con resultados propios que lo respalden (escenario base u optimista sostenido 6 meses). Sin proyección hasta entonces: depende del precio por uso y de si el radar compartido funciona con varios clientes.

## 4b. Con anuncios de pago

Añadido el 14 dic 2026 a petición de Hugo ("con Ads ya me puedes hacer escenarios más reales"). Sustituye a la reinversión simple del 50 % de la fase 3.

### Datos de anuncios (España y comercio online)

| Dato | Valor | Fuente |
| --- | --- | --- |
| CPM de Meta en España (mediana dic 2025–nov 2026) | 9,94 € (5,78 € en enero; 15,67 € en junio; 14,76 € en noviembre) | Superads, más de 3.000 M$ de gasto |
| Coste por compra en Meta, España | 67–96 € según el mes | Superads |
| Meta, tiendas con pedido medio < 50 $ (electrónica, hogar) | CTR 1,5–1,9 %; conversión 2,8–3,0 %; coste por cliente 15–16 $; ROAS 2,0x | Lebesgue (mediana) |
| Meta, pedido medio 50–100 $ (electrónica, hogar) | Coste por cliente 17,5–17,8 $; ROAS 2,7–2,9x | Lebesgue (mediana) |
| CPM de TikTok Ads en España | 3,20–6,80 $ (CPC 0,25–0,65 $) | Stackmatix (2026) |

Coste por pedido = CPM ÷ (1.000 × CTR × conversión).

| Escenario | CPM | CTR | Conversión | Coste por pedido | ROAS |
| --- | --- | --- | --- | --- | --- |
| Pesimista (media de España) | 12 € | 1,0 % | 1,5 % | 80 € | 0,4x |
| Base | 10 € | 1,5 % | 2,0 % | 33 € | 1,0x |
| Optimista (tiendas buenas de Lebesgue) | 8 € | 1,9 % | 3,0 % | 14 € | 2,5x |

**ROAS de equilibrio: 2,2x.** Con un producto de 34,90 € el margen es 15,66 €, así que cada pedido pagado debe costar menos de eso. Solo el escenario optimista lo consigue, y por poco. Si se encendieran anuncios en todo sin filtro, la fase 2 perdería unos 300–480 € al mes en los escenarios pesimista y base.

### Qué cambia el resultado: tres palancas

1. **Packs para subir el pedido medio.** Un pack de 2 unidades a 54,90 € deja 24,24 € de margen (coste 18 €). Las referencias de Lebesgue muestran que el ROAS sube de 2,0x a 2,7–2,9x al pasar de menos de 50 $ a 50–100 $ de pedido medio.
2. **Anunciar solo vídeos que ya vendieron en orgánico.** Son el producto y la creatividad ya probados, lo que mejora CTR y conversión frente a la media.
3. **Prueba con tope y apagado automático.** Cada ganador recibe 150 € de prueba. Sigue solo si el coste por pedido queda por debajo del 70 % del margen (unos 17 € con pack). Si no, se apaga y la pérdida queda limitada a esos 150 €.

### Resultado mensual con anuncios (orgánico + anuncios, ya restados los gastos fijos)

Supuestos: los ganadores que pasan la prueba consiguen un coste por pedido de 14–18 €, en línea con las medianas de Lebesgue. Al subir el presupuesto, el coste por pedido empeora.

| Fase | Escenario | Ganadores con anuncios | Gasto en anuncios | Pedidos/mes | Facturación | Beneficio mensual |
| --- | --- | --- | --- | --- | --- | --- |
| 2 (meses 5–8) | Pesimista | ninguno pasa la prueba; no se llega a la fase 2 | 0 € | — | — | igual que sin anuncios |
| 2 | Base | 1 de 2 (20 €/día), coste por pedido 16 € | 750 € | 68 | 3.133 € | **+229 €** (antes +70 €) |
| 2 | Optimista | 2 de 2 (30 €/día), coste por pedido 14 € | 1.800 € | 369 | 15.458 € | **+4.675 €** (antes +3.358 €) |
| 3 (meses 9–18) | Base | 3 de 4 (30 €/día), coste por pedido 18 € | 2.850 € | 257 | 11.969 € | **+1.462 €** (antes +472 €) |
| 3 | Optimista | 6 (50 €/día), coste por pedido 16 € | 9.000 € | 1.282 | 55.982 € | **+14.910 €** (antes +14.078 €) |

Lectura:

- Los anuncios **multiplican la facturación**, de 3 a 4 veces en el escenario base, pero **el beneficio crece menos**, porque cada pedido pagado deja 6–10 € y no 15–24 €. Es el patrón del sector: un margen neto del 10–20 %.
- **El riesgo en dinero sube.** En la fase 3 se mueven 3.000–9.000 € al mes en anuncios. El dinero debe salir del beneficio ya cobrado, nunca de una aportación de Hugo.
- **Los anuncios solo funcionan si el orgánico ha encontrado ganadores.** Sin ganadores no hay nada que anunciar con beneficio.

### Requisitos antes del primer euro en anuncios

- Medición de conversiones desde el servidor (Meta Conversions API y TikTok Events API) y consentimiento de cookies: sin ellos, el algoritmo no aprende y no podemos calcular el coste por pedido.
- **Fase de aprendizaje de Meta**: necesita unas 50 conversiones por semana por conjunto de anuncios para optimizar bien. Con 5–10 € al día por producto no se alcanza nunca. Mejor una sola campaña de catálogo (Advantage+) que agrupe todos los ganadores, con unos 20 € al día en total, que un presupuesto pequeño para cada uno.
- Conciliación diaria: gasto en la plataforma frente a pedidos reales de la tienda, porque las plataformas tienden a atribuirse más ventas de las reales.

## 5. Lectura honesta

- **Pérdida máxima prevista**: unos 700–1.000 € (fase 1 completa en el escenario pesimista más la construcción). Es el coste de comprobar si el método funciona, y está limitado por reglas.
- **Escenario más probable al principio: entre pesimista y base.** Las cuentas nuevas parten de pocas visualizaciones y el 80–90 % del sector fracasa el primer año. Lo que puede mover a RadarTech hacia el escenario optimista es el volumen de vídeos barato y el bucle de aprendizaje (más visualizaciones y clics con cada ronda), no la suerte con un producto.
- **La variable que lo decide todo** es pedidos por cada 100 vídeos. Pasar de 1,2 a 7,5 es pasar de perder a cubrir costes; llegar a 60 es un negocio. Será la cifra principal del panel.
- **Afiliados** no aparecen en los números: con comisiones bajas solo compensan con mucho tráfico. Se añadirán cuando haya datos de clics.

## 6. Reglas de gasto propuestas (para la tabla `rules`)

| Regla | Valor propuesto | Para qué |
| --- | --- | --- |
| `budget.max_monthly_fixed` | 250 € en fase 1 | Tope de gasto fijo hasta que haya ventas. |
| `phase.advance_min_margin` | Margen orgánico ≥ gastos fijos durante 2 meses seguidos | Subir de fase solo si se paga sola. |
| `phase.stop_after_months` | 3 meses en fase 1 sin cubrir el 50 % de los fijos | Parar y revisar el método antes de seguir perdiendo. |
| `ads.max_cpa_ratio` | Coste por compra ≤ 70 % del margen por pedido | No anunciar con pérdida. |
| `ads.test_budget` | 150 € por ganador | Prueba de anuncios con pérdida máxima conocida. |
| `ads.require_organic_sales` | Al menos 3 ventas orgánicas atribuidas al vídeo | Solo se anuncia lo ya validado. |
| `ads.min_aov` | 45 € (pack o venta adicional) | Por debajo, el ROAS de equilibrio es inalcanzable con las medianas del sector. |
| `ads.max_monthly_spend` | ≤ beneficio cobrado del mes anterior | Los anuncios se pagan con ventas, nunca con aportaciones. |
| `budget.reinvest_pct` | 50 % | Reinversión en lo que ya funciona. |

## 7. Cuándo se recalcula

- Con los primeros 300 vídeos publicados: sustituir visualizaciones y clics por las medias reales.
- Con los primeros 30 pedidos: sustituir conversión, devoluciones y margen por pedido.
- Cada vez que cambie un precio de la tabla de gastos.

El objetivo es que esta página la genere el panel (sección Ingresos) con los datos reales en lugar de supuestos.

## Fuentes

- Superads, CPM y coste por compra en Meta, España: https://www.superads.ai/facebook-ads-costs/cpm-cost-per-mille/spain y https://www.superads.ai/facebook-ads-costs/cost-per-purchase/spain
- Lebesgue, Meta por sector y pedido medio: https://lebesgue.io/facebook-ads/meta-ads-benchmarks-by-industry-and-aov
- Stackmatix, coste de TikTok Ads por país: https://stackmatix.com/blog/tiktok-ads-cost-by-country-2026

- TrueProfit, márgenes de dropshipping: https://trueprofit.io/dropshipping-profit-margin
- TrueProfit, tasa de éxito: https://trueprofit.io/blog/dropshipping-success-rate
- SaleHoo, estadísticas de dropshipping: https://www.salehoo.com/learn/dropshipping-market-size
- ecomcalctools, conversión: https://ecomcalctools.com/blog/dropshipping-conversion-rate/
- Socialinsider, referencias de TikTok: https://www.socialinsider.io/blog/tiktok-benchmarks/
- eightx, devoluciones en la UE: https://eightx.co/blog/eu-ecommerce-return-rate-benchmark
- marketing4ecommerce, comisión de TikTok Shop: https://marketing4ecommerce.net/en/tiktok-shop-increases-commission/
- pctechmag, precios de Higgsfield: https://pctechmag.com/2026/12/higgsfield-ai-pricing-in-2026-what-a-video-clip-really-costs/
- craftshift, precio de Shopify Basic: https://craftshift.com/shopify-basic-plan-2026/
