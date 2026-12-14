insert into public.providers (kind, slug, name) values ('supplier', 'cj', 'CJ Dropshipping')
on conflict (kind, slug) do nothing;

insert into public.rules (workspace_id, key, value, description)
select w.id, r.key, r.value::jsonb, r.description
from public.workspaces w,
  (values
    ('radar.warehouse_countries', '["DE","FR","ES","IT","CZ","PL","NL","BE"]', 'Países de almacén del proveedor en los que busca el radar'),
    ('radar.pages_per_query', '1', 'Páginas de 100 productos por país y tipo en cada recogida')
  ) as r(key, value, description)
where w.slug = 'radartech'
on conflict (workspace_id, key) do nothing;
