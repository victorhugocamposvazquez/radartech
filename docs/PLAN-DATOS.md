# Plan de datos de RadarTech

Pedido por Hugo el 14 dic 2026. Idea central: los datos no solo miden los vídeos; **deciden qué vídeos se crean**. Cada vídeo es un experimento diseñado a partir de lo que ya sabemos, y su resultado alimenta el siguiente.

```
Mercado + resultados propios → ficha creativa → variantes de vídeo → publicación
        ↑                                                             ↓
        └──── aprendizaje por atributo (qué gancho, formato, ángulo…) ←┘
```

## 1. Datos de entrada, antes de crear nada

| Fuente | Qué aporta al vídeo | Herramienta | Coste |
| --- | --- | --- | --- |
| Anuncios activos de la competencia | Ángulos y ganchos que ya les son rentables (si un anuncio lleva semanas activo, funciona). Se analiza la fórmula, nunca se copia el vídeo. | Meta Ad Library API (incluye anuncios comerciales emitidos en la UE; requiere usuario autorizado) | Gratis |
| Reseñas y comentarios de clientes | Dolores, objeciones, beneficios y el lenguaje real del comprador. Es la mejor fuente de guiones. | Reseñas del proveedor y marketplaces; comentarios de nuestros propios vídeos vía APIs oficiales | Gratis o bajo |
| Búsquedas | Qué palabras usa la gente, estacionalidad y diferencias por país. | Google Trends API (alfa; hay que solicitar acceso) | Gratis |
| Tendencias de la red | Sonidos, formatos y temas en alza. | Música en tendencia de TikTok vía Higgsfield; Creative Center | Incluido |
| Nuestros resultados | Qué combinación de atributos rinde por categoría, país y audiencia. | Base de datos propia (punto 4) | Gratis |

## 2. Ficha creativa automática por producto

Con lo anterior, un modelo de lenguaje genera para cada producto que pasa a test:

- **Ángulo**: problema que resuelve, transformación, regalo, novedad, comparación…
- **Ganchos**: 3 a 5 primeras frases o imágenes, priorizadas por lo que mejor ha funcionado en la categoría.
- **Formato**: demostración, antes/después, reseña tipo cliente, unboxing, lista…
- **Guion, voz, música, duración y llamada a la acción**.
- **Audiencia y país** objetivo.

La ficha cita de qué datos sale cada decisión, para poder auditarla.

## 3. Variantes como experimento controlado

De cada ficha salen varias variantes que cambian **un atributo cada vez** (por ejemplo, mismo guion con 3 ganchos distintos). Cada vídeo se guarda con sus atributos etiquetados. Antes de publicar se puede filtrar con un predictor de viralidad (Higgsfield ofrece uno; hay que validar que acierta con nuestros datos).

## 4. Medición de extremo a extremo

- **Identificador por vídeo**: enlace corto con UTM para saber qué vídeo trajo cada clic, compra y devolución.
- **Métricas de vídeo**: APIs oficiales de TikTok, Instagram/Facebook y YouTube, recogidas a diario.
- **Tienda**: PostHog (plan gratuito: 1 millón de eventos al mes, 5.000 grabaciones de sesión, pruebas A/B, alojamiento en la UE). Embudo ficha → carrito → pago.
- **Anuncios, cuando los haya**: Meta Conversions API y TikTok Events API desde el servidor (gratis).
- **Consentimiento de cookies** obligatorio en la UE para la medición en tienda y los píxeles.

Métrica reina: **beneficio neto por euro invertido**, por vídeo, por atributo y por herramienta.

## 5. Aprendizaje y decisión

- **Bandido multibrazo**: el sistema reparte publicaciones y presupuesto dando más a lo que gana, sin dejar de probar un poco lo demás. Sin esperar al final de cada prueba.
- **Modelo por atributo**: estima cuánto aporta cada gancho, formato, ángulo o duración por categoría y país. Sus conclusiones alimentan la siguiente ficha creativa.
- **Recalibrado del radar**: con ventas reales se ajustan los pesos de la nota de productos.
- Los mismos ángulos ganadores se reutilizan en la ficha de la tienda, los anuncios y el título en marketplaces.

## 6. Cambios previstos en la base de datos

Todas con `workspace_id` y RLS, como el resto.

- `market_insights`: hallazgos del mercado (anuncio, reseña, búsqueda, tendencia) por producto o categoría, con su fuente.
- `creative_briefs`: ficha creativa por producto y los datos que la justifican.
- `video_attributes`: atributos etiquetados de cada vídeo.
- `tracking_links`: enlace corto por vídeo y publicación.
- `experiments` y `experiment_arms`: pruebas activas y su reparto.
- `attribute_effects`: lo aprendido por atributo, categoría y país.

## 7. Orden de trabajo

1. Enlaces con identificador y tabla de eventos (base de todo).
2. Recogida de métricas de vídeo por API.
3. Ingesta de señales de mercado (Ad Library; Google Trends cuando haya acceso).
4. Fichas creativas automáticas y variantes etiquetadas.
5. Bandido multibrazo y modelo por atributo.
6. PostHog y consentimiento en la tienda; APIs de conversión cuando haya anuncios.

## 8. Revisión crítica y mejoras propias

Huecos del plan actual que hay que cubrir:

1. **Arranque en frío.** Al principio no hay resultados propios. Las decisiones del bandido y de la ficha creativa parten de los datos de mercado como punto de partida (prior) y van pesando más nuestros datos a medida que llegan.
2. **Beneficio real, no margen bruto.** La regla de margen debe calcularse sobre beneficio neto por pedido: coste del producto, envío, comisión de pago, IVA, devoluciones esperadas por categoría y coste de vídeo y anuncios. El motor de puntuación usa hoy el margen bruto y hay que cambiarlo.
3. **Señal de demanda débil.** El número de tiendas que listan un producto en CJ es una aproximación pobre. Hay que sumarle ventas reales observables (por ejemplo TikTok Shop) cuando se pueda; existen fuentes de pago para eso que solo compensan cuando haya ingresos.
4. **Etiquetado de contenido con IA.** Las obligaciones de transparencia del Reglamento de IA de la UE se aplican desde el 2 ago 2026, y TikTok exige marcar el contenido generado con IA. Cada vídeo debe guardar si lleva IA y publicarse con su etiqueta. Esto se hace automático, no opcional.
5. **Estrategia de cuentas.** El alcance orgánico depende de cuentas sanas y coherentes. Propuesta: una cuenta por país y, más adelante, por nicho cuando los datos lo justifiquen; ritmo de publicación limitado y sin conductas que parezcan automatizadas en exceso.
6. **Validar antes de gastar en vídeo.** Un producto puede probarse primero con una página de venta y vídeo de bajo coste (metraje del proveedor reeditado) antes de invertir en vídeo IA caro.
7. **Resumen semanal automático.** Informe para Hugo con lo decidido, lo aprendido y el dinero, sin que tenga que entrar al panel.

## Acciones de Hugo

- Solicitar acceso a Google Trends API: https://developers.google.com/search/apis/trends (botón "Apply for the alpha").
