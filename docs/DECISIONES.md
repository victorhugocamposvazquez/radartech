# Registro de decisiones

Decisiones de producto y arquitectura, con fecha y motivo. Añade las nuevas **arriba**. Si un dato nuevo invalida una decisión, no la borres: añade una nueva que la sustituya y enlázala.

Formato: **fecha — decisión.** Motivo. (Quién decidió.)

- **2026-12-14 — Claude diseña la arquitectura y el método.** Hugo no quiere ser el ideador: los agentes proponen el método completo, anticipan carencias y cuestionan el plan; Hugo valida y aporta visión de negocio. (Hugo)
- **2026-12-14 — Toda la documentación sirve también a agentes externos.** `AGENTS.md` como estándar, `llms.txt`, `docs/ESTADO.md` y este registro; se actualizan en cada cambio. (Hugo)
- **2026-12-14 — Los datos deciden qué vídeos se crean.** No solo medir vídeos: mercado y resultados propios generan la ficha creativa; cada vídeo es un experimento con atributos. Ver `docs/PLAN-DATOS.md`. (Hugo; método por Claude)
- **2026-12-14 — Amazon como canal opcional.** Primero dropshipping con proveedores con almacén en la UE; si un producto vende de forma constante, stock en FBA. Fase posterior a la tienda propia. (Hugo)
- **2026-12-14 — Diseño propio inspirado en Stripe, sin shadcn/ui por ahora.** El kit oficial de Stripe solo sirve dentro de Stripe Apps. (Hugo pospuso shadcn/ui)
- **2026-12-14 — Supabase en una cuenta dedicada a RadarTech**, fuera de la organización Gradiox. Proyecto `bjckctgihaziilzvjzeq`; el antiguo `canzifdkbupkbezndhar` lo borra Hugo. (Hugo)
- **2026-12-14 — Trabajo directo en `main`, sin ramas ni PR.** Vercel publica cada push. (Hugo)
- **2026-12-14 — Preparado para SaaS multicliente.** Toda tabla con `workspace_id` y RLS. Primero se valida con el negocio propio. Los clientes pueden competir por los mismos productos. (Hugo)
- **2026-12-14 — Arquitectura de adaptadores para todo.** Proveedores, generadores de vídeo, tiendas (no atarse a Shopify), redes y afiliados son intercambiables y se comparan por coste y resultado. (Hugo)
- **2026-12-14 — Sin aprobación manual de productos.** Entran, suben y se retiran por reglas y umbrales; a Hugo solo le llega un resumen. (Hugo)
- **2026-12-14 — Una tienda general al empezar**, con soporte multitienda desde el diseño; tiendas de nicho solo cuando los datos agrupen ganadores. Plantilla Next.js con marca configurable. (Hugo)
- **2026-12-14 — Vídeos: IA y metraje de proveedor con permiso.** Nunca reutilizar vídeos de otros creadores; solo analizar su fórmula. (Hugo)
- **2026-12-14 — Mercado inicial España**, después IT/PT/FR/DE con doblaje IA; Latinoamérica solo vía afiliados. Presupuesto casi cero, se crece reinvirtiendo. (Claude, aceptado por Hugo)
