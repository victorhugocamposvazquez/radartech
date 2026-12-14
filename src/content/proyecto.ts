// Explicación del proyecto para personas no técnicas. La muestra el panel en /proyecto.
// Mantén el estado de la hoja de ruta (`roadmap`) al día con lo que de verdad está hecho.

export const pitch = {
  oneLiner: "Un sistema que encuentra productos antes de que se pongan de moda, los prueba con vídeos y solo vende los que demuestran que funcionan.",
  summary:
    "RadarTech es una máquina de vender por internet que trabaja casi sola. Vigila cada día miles de productos, detecta los que empiezan a despegar, crea vídeos para redes sociales y mira cómo responde la gente. Lo que gusta pasa a una tienda online o se vende con comisión; lo que no, se descarta sin haber gastado dinero en publicidad.",
};

export const problem = [
  { title: "Se elige a ciegas", text: "La mayoría de tiendas online eligen qué vender por intuición o copiando lo que ya vende otro. Cuando llegan, el producto ya está saturado." },
  { title: "Se paga antes de saber", text: "Lo habitual es gastar en anuncios para descubrir si un producto funciona. Muchos negocios se quedan sin dinero en esa fase." },
  { title: "Todo es trabajo manual", text: "Buscar productos, grabar vídeos, montar la tienda, publicar y medir lleva horas cada día. No escala con una sola persona." },
];

export const steps = [
  {
    n: "1",
    title: "Detectar",
    short: "El radar",
    text: "Cada mañana el sistema revisa el catálogo de los proveedores y guarda cómo evoluciona cada producto: cuántas tiendas lo empiezan a vender, cuánto stock se mueve, qué margen deja y cuánto tarda en llegar. Con eso le pone una nota de 0 a 100.",
    example: "Si un producto pasa de estar en 40 tiendas a 120 en una semana y deja buen margen, sube en la lista.",
  },
  {
    n: "2",
    title: "Probar",
    short: "Vídeos que hacen de test",
    text: "Los productos con mejor nota reciben vídeos cortos creados con inteligencia artificial o reeditados a partir del material del fabricante. Se publican gratis en TikTok, Instagram, YouTube y Facebook.",
    example: "Si la gente ve el vídeo entero, comenta y pulsa el enlace, es una señal de que lo compraría.",
  },
  {
    n: "3",
    title: "Vender",
    short: "Tienda o comisión",
    text: "Cuando un producto supera los umbrales de interés, el sistema lo pone a la venta solo: en una tienda propia si el margen es alto, o con un enlace de afiliado (cobrando comisión) si conviene más.",
    example: "No hace falta tener almacén: el proveedor envía directamente al cliente.",
  },
  {
    n: "4",
    title: "Escalar",
    short: "Más en lo que funciona",
    text: "Una parte fija del beneficio se reinvierte en lo que ya ha demostrado que vende: más vídeos, anuncios y nuevos países. Lo que deja de rendir se retira automáticamente.",
    example: "El dinero solo va a productos con ventas reales, nunca a apuestas.",
  },
];

export const dataLoop = {
  intro: "La mayoría usa los datos para saber si un vídeo ha funcionado. RadarTech los usa antes, para decidir qué vídeo crear. Cada vídeo es un experimento diseñado con lo que ya sabemos, y su resultado mejora el siguiente.",
  stages: [
    { title: "Escuchar al mercado", text: "Anuncios que la competencia mantiene semanas (señal de que les son rentables), reseñas y comentarios de clientes, búsquedas en Google y sonidos en tendencia." },
    { title: "Diseñar el vídeo", text: "Con esos datos se genera una ficha creativa: ángulo, ganchos, formato, guion, música y país. Cada decisión dice de qué dato sale." },
    { title: "Probar variantes", text: "De cada ficha salen varias versiones que cambian una sola cosa (por ejemplo, el gancho) para saber exactamente qué funciona." },
    { title: "Medir hasta el beneficio", text: "Cada vídeo lleva su propio enlace: se sabe qué vídeo trajo cada visita, compra y devolución, y cuánto dejó por euro invertido." },
    { title: "Aprender y repetir", text: "El sistema da más difusión a lo que gana y aprende qué ganchos, formatos y ángulos funcionan por categoría y país. Eso alimenta la siguiente ficha." },
  ],
  note: "Lo aprendido no se queda en los vídeos: los mismos ángulos ganadores se usan en la página de la tienda, en los anuncios y en los títulos de Amazon.",
};

export const differentiators = [
  { title: "Decide con datos, no con gustos", text: "Ninguna persona aprueba productos. Entran, suben y se retiran según reglas y números que se pueden ver y ajustar en el panel." },
  { title: "Prueba antes de gastar", text: "Los vídeos en redes son gratuitos. Primero se comprueba el interés y solo después se invierte dinero." },
  { title: "Llega antes que los demás", text: "Busca productos que empiezan a crecer, no los que ya son famosos. Ahí está el margen." },
  { title: "No depende de nadie", text: "Cada pieza (proveedor, generador de vídeo, tienda, red social) se puede cambiar por otra sin rehacer el sistema. Si una herramienta sube de precio o desaparece, se sustituye." },
  { title: "Aprende con cada venta", text: "Registra qué herramienta hizo cada vídeo, cuánto costó y cuánto vendió. Con el tiempo sabe qué funciona mejor por cada euro invertido." },
  { title: "Seguro por diseño", text: "Descarta solo productos regulados, de marcas registradas o sin certificado europeo. Nunca reutiliza vídeos de otros creadores." },
];

export const revenue = [
  { title: "Tienda propia", text: "Margen alto en los productos ganadores. Empieza con una tienda general y abre tiendas especializadas cuando los datos agrupen varios éxitos en una categoría.", tag: "Margen alto" },
  { title: "Afiliados", text: "Comisión por recomendar productos de otros (por ejemplo Amazon o TikTok Shop). Sin stock ni atención al cliente.", tag: "Sin riesgo" },
  { title: "RadarTech como servicio", text: "El propio sistema se puede ofrecer a otros vendedores con una cuota o pago por uso. Ya está construido para tener varios clientes, cada uno con sus datos.", tag: "Escalable" },
];

export const markets = [
  { name: "España", note: "Primer mercado. Proveedores con almacén en Europa para entregas rápidas." },
  { name: "Italia, Portugal, Francia y Alemania", note: "Mismos productos ganadores con vídeos doblados por IA al idioma local." },
  { name: "Latinoamérica", note: "A través de afiliados, sin logística propia." },
];

export type RoadmapStatus = "hecho" | "en_marcha" | "siguiente" | "despues";

export const roadmap: { title: string; text: string; status: RoadmapStatus }[] = [
  { title: "Cimientos", text: "Base de datos, seguridad, panel de control, acceso con usuario y contraseña, y documentación.", status: "hecho" },
  { title: "Radar de productos", text: "Motor de puntuación y recogida diaria automática. Conexión con el proveedor CJ Dropshipping preparada.", status: "hecho" },
  { title: "Primeros datos reales", text: "Activar la conexión con el proveedor y acumular una semana de historial para medir crecimiento.", status: "en_marcha" },
  { title: "Precio, envío y tendencias", text: "Añadir precio de venta, plazos de entrega, búsquedas en Google y anuncios activos para afinar la nota.", status: "siguiente" },
  { title: "Cerebro de datos", text: "Medir cada vídeo hasta el beneficio y usar los datos del mercado y los resultados propios para decidir qué vídeos crear.", status: "siguiente" },
  { title: "Fábrica de vídeos", text: "Generar, publicar y medir vídeos de forma automática en las cuatro redes.", status: "siguiente" },
  { title: "Tienda y afiliados", text: "Plantilla de tienda pensada para convertir, con marca configurable, y enlaces de afiliado.", status: "despues" },
  { title: "Marketplaces", text: "Vender también los ganadores en Amazon y otros marketplaces, como un canal más. Primero con envío desde proveedores con almacén en Europa y, si el producto vende de forma constante, con stock propio en los almacenes de Amazon.", status: "despues" },
  { title: "Escala y nuevos países", text: "Reinversión automática, anuncios en ganadores y doblaje a otros idiomas.", status: "despues" },
  { title: "Abrir a otros clientes", text: "Ofrecer RadarTech como servicio cuando haya resultados propios que lo respalden.", status: "despues" },
];

export const safeguards = [
  { risk: "Gastar en algo que no vende", control: "Tope de gasto automático y retirada de productos que no rinden en el plazo fijado." },
  { risk: "Problemas legales", control: "Filtros automáticos de categorías reguladas, marcas registradas y productos sin CE." },
  { risk: "Envíos lentos y devoluciones", control: "Solo entran productos con plazo de entrega conocido y razonable." },
  { risk: "Depender de una plataforma", control: "Piezas intercambiables y varias redes y canales de venta a la vez." },
  { risk: "Datos engañosos", control: "Si falta un dato, cuenta como cero. El sistema nunca rellena huecos con suposiciones." },
];

export const glossary = [
  { term: "Dropshipping", def: "Vender sin tener stock: el proveedor envía el pedido directamente al cliente." },
  { term: "Afiliado", def: "Recomendar un producto de otra tienda y cobrar una comisión por cada venta." },
  { term: "Orgánico", def: "Alcance en redes sin pagar anuncios." },
  { term: "Producto ganador", def: "Uno que ya ha demostrado que vende con beneficio." },
  { term: "Pre-ganador", def: "Uno con señales tempranas de que va a vender, antes de que lo haga todo el mundo." },
  { term: "SaaS", def: "Software que se alquila a otras empresas por suscripción o uso." },
];
