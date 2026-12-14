-- Preparación SaaS: cada cliente es un workspace con sus datos aislados
create table workspaces (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  plan text not null default 'internal',
  created_at timestamptz not null default now()
);
create table workspace_members (
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner',
  primary key (workspace_id, user_id)
);
create table usage_events (
  id bigint generated always as identity primary key,
  workspace_id uuid not null references workspaces(id) on delete cascade,
  kind text not null,
  quantity numeric not null default 1,
  cost_eur numeric(10,4) not null default 0,
  provider_id uuid references providers(id),
  occurred_at timestamptz not null default now()
);
create index on usage_events (workspace_id, kind, occurred_at desc);
alter table workspaces enable row level security;
alter table workspace_members enable row level security;
alter table usage_events enable row level security;

insert into workspaces (slug, name) values ('radartech', 'RadarTech (propio)');

do $$
declare ws uuid; t text;
begin
  select id into ws from workspaces where slug = 'radartech';
  foreach t in array array['stores','products','product_signals','product_scores','rules','decisions','videos','video_posts','video_metrics','revenue_events','alerts'] loop
    execute format('alter table %I add column workspace_id uuid references workspaces(id) on delete cascade', t);
    execute format('update %I set workspace_id = %L', t, ws);
    execute format('alter table %I alter column workspace_id set not null', t);
    execute format('create index on %I (workspace_id)', t);
  end loop;
end $$;

alter table rules drop constraint rules_pkey;
alter table rules add primary key (workspace_id, key);
alter table stores drop constraint stores_slug_key;
alter table stores add unique (workspace_id, slug);
alter table products drop constraint products_supplier_id_supplier_ref_key;
alter table products add unique (workspace_id, supplier_id, supplier_ref);

create table workspace_providers (
  workspace_id uuid not null references workspaces(id) on delete cascade,
  provider_id uuid not null references providers(id) on delete cascade,
  config jsonb not null default '{}',
  is_active boolean not null default true,
  primary key (workspace_id, provider_id)
);
alter table workspace_providers enable row level security;
