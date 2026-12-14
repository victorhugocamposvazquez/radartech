-- Adaptadores intercambiables: generador de vídeo, motor de tienda, proveedor, red social, afiliados, fuente de señales
create type provider_kind as enum ('video_generator','store_engine','supplier','social_network','affiliate_program','signal_source');
create table providers (
  id uuid primary key default gen_random_uuid(),
  kind provider_kind not null,
  slug text not null,
  name text not null,
  config jsonb not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (kind, slug)
);

-- Multitienda: marca configurable por tienda
create table stores (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  niche text,
  country text not null default 'ES',
  language text not null default 'es',
  domain text,
  engine_id uuid references providers(id),
  branding jsonb not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create type product_stage as enum ('radar','testing','live','affiliate','retired','blocked');
create table products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  supplier_id uuid references providers(id),
  supplier_ref text,
  supplier_url text,
  cost_eur numeric(10,2),
  shipping_cost_eur numeric(10,2),
  shipping_days_max int,
  target_price_eur numeric(10,2),
  margin_pct numeric(5,2) generated always as (
    case when target_price_eur > 0
      then round((target_price_eur - coalesce(cost_eur,0) - coalesce(shipping_cost_eur,0)) / target_price_eur * 100, 2)
    end) stored,
  stage product_stage not null default 'radar',
  blocked_reason text,
  score numeric(6,2),
  images jsonb not null default '[]',
  metadata jsonb not null default '{}',
  first_seen_at timestamptz not null default now(),
  stage_changed_at timestamptz not null default now(),
  unique (supplier_id, supplier_ref)
);
create index on products (stage, score desc);

create table product_signals (
  id bigint generated always as identity primary key,
  product_id uuid not null references products(id) on delete cascade,
  source_id uuid references providers(id),
  metric text not null,
  value numeric not null,
  country text,
  captured_at timestamptz not null default now()
);
create index on product_signals (product_id, metric, captured_at desc);

create table product_scores (
  id bigint generated always as identity primary key,
  product_id uuid not null references products(id) on delete cascade,
  score numeric(6,2) not null,
  breakdown jsonb not null default '{}',
  computed_at timestamptz not null default now()
);
create index on product_scores (product_id, computed_at desc);

create table rules (
  key text primary key,
  value jsonb not null,
  description text,
  updated_at timestamptz not null default now()
);

create table decisions (
  id bigint generated always as identity primary key,
  product_id uuid references products(id) on delete cascade,
  store_id uuid references stores(id),
  action text not null,
  from_stage product_stage,
  to_stage product_stage,
  reason jsonb not null default '{}',
  decided_at timestamptz not null default now()
);

create table store_products (
  store_id uuid not null references stores(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  external_ref text,
  price_eur numeric(10,2),
  is_published boolean not null default false,
  published_at timestamptz,
  primary key (store_id, product_id)
);

create type video_origin as enum ('ai_full','supplier_reedit','hybrid');
create table videos (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  generator_id uuid references providers(id),
  origin video_origin not null,
  language text not null default 'es',
  hook text,
  script text,
  file_url text,
  cost_eur numeric(10,2) not null default 0,
  status text not null default 'pending',
  rights_ok boolean not null default false,
  created_at timestamptz not null default now()
);

create table video_posts (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references videos(id) on delete cascade,
  network_id uuid references providers(id),
  store_id uuid references stores(id),
  external_url text,
  posted_at timestamptz,
  status text not null default 'scheduled'
);

create table video_metrics (
  id bigint generated always as identity primary key,
  post_id uuid not null references video_posts(id) on delete cascade,
  views bigint not null default 0,
  avg_watch_pct numeric(5,2),
  likes bigint not null default 0,
  comments bigint not null default 0,
  shares bigint not null default 0,
  link_clicks bigint not null default 0,
  captured_at timestamptz not null default now()
);
create index on video_metrics (post_id, captured_at desc);

create table revenue_events (
  id bigint generated always as identity primary key,
  product_id uuid references products(id),
  store_id uuid references stores(id),
  video_post_id uuid references video_posts(id),
  kind text not null check (kind in ('sale','affiliate_commission','refund')),
  amount_eur numeric(10,2) not null,
  cost_eur numeric(10,2) not null default 0,
  country text,
  occurred_at timestamptz not null default now()
);
create index on revenue_events (product_id, occurred_at desc);

create table alerts (
  id bigint generated always as identity primary key,
  severity text not null default 'info',
  title text not null,
  detail jsonb not null default '{}',
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table providers enable row level security;
alter table stores enable row level security;
alter table products enable row level security;
alter table product_signals enable row level security;
alter table product_scores enable row level security;
alter table rules enable row level security;
alter table decisions enable row level security;
alter table store_products enable row level security;
alter table videos enable row level security;
alter table video_posts enable row level security;
alter table video_metrics enable row level security;
alter table revenue_events enable row level security;
alter table alerts enable row level security;

insert into providers (kind, slug, name) values
  ('video_generator','higgsfield','Higgsfield'),
  ('store_engine','shopify','Shopify'),
  ('social_network','tiktok','TikTok'),
  ('social_network','instagram','Instagram Reels'),
  ('social_network','youtube','YouTube Shorts'),
  ('social_network','facebook','Facebook');

insert into rules (key, value, description) values
  ('radar.min_score', '70', 'Puntuación mínima del radar para entrar en test'),
  ('radar.min_margin_pct', '55', 'Margen bruto mínimo sobre el precio de venta'),
  ('radar.max_shipping_days', '8', 'Plazo máximo de envío en el país objetivo'),
  ('radar.blocked_categories', '["salud","suplementos","medicamentos","armas","tabaco","adultos","marcas registradas","juguetes sin CE","electrónica sin CE"]', 'Categorías excluidas por riesgo legal o de cuenta'),
  ('test.videos_per_product', '4', 'Vídeos por producto en la fase de test'),
  ('test.window_days', '7', 'Días de test antes de decidir'),
  ('test.min_avg_watch_pct', '35', 'Retención media mínima para ascender'),
  ('test.min_click_rate_pct', '1.5', 'Clics al enlace sobre visualizaciones para ascender'),
  ('budget.reinvest_pct', '40', 'Porcentaje del beneficio que el sistema puede reinvertir'),
  ('stores.niche_min_winners', '4', 'Ganadores en una misma categoría para abrir tienda de nicho');
