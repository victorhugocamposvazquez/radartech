-- Actividad diaria del radar para los gráficos del panel. Respeta RLS (security invoker).
create or replace function public.daily_radar_stats(days int default 30, min_score numeric default 70)
returns table (day date, scanned bigint, candidates bigint)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    d::date as day,
    count(s.id) as scanned,
    count(s.id) filter (where s.score >= min_score) as candidates
  from generate_series(
    (now() at time zone 'Europe/Madrid')::date - (days - 1),
    (now() at time zone 'Europe/Madrid')::date,
    interval '1 day'
  ) as d
  left join public.product_scores s
    on (s.computed_at at time zone 'Europe/Madrid')::date = d::date
  group by d
  order by d;
$$;
grant execute on function public.daily_radar_stats(int, numeric) to authenticated;
