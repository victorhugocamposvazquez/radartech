-- Acceso por pertenencia al workspace. Las escrituras del sistema usan el service role, que salta RLS.
create schema if not exists private;

create or replace function private.is_workspace_member(ws uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.workspace_members m
    where m.workspace_id = ws and m.user_id = (select auth.uid())
  );
$$;
revoke all on function private.is_workspace_member(uuid) from public;
grant usage on schema private to authenticated;
grant execute on function private.is_workspace_member(uuid) to authenticated;

create policy "miembros leen su workspace" on public.workspaces
  for select to authenticated using (private.is_workspace_member(id));
create policy "cada usuario ve sus membresías" on public.workspace_members
  for select to authenticated using (user_id = (select auth.uid()));
create policy "catálogo de adaptadores visible" on public.providers
  for select to authenticated using (true);

do $$
declare t text;
begin
  foreach t in array array['stores','products','product_signals','product_scores','rules','decisions',
    'videos','video_posts','video_metrics','revenue_events','alerts','usage_events','workspace_providers'] loop
    execute format(
      'create policy "miembros leen" on public.%I for select to authenticated using (private.is_workspace_member(workspace_id))', t);
  end loop;
end $$;

create policy "miembros leen" on public.store_products
  for select to authenticated using (
    exists (select 1 from public.stores s where s.id = store_id and private.is_workspace_member(s.workspace_id))
  );

-- Los umbrales se ajustan desde el panel
create policy "miembros ajustan reglas" on public.rules
  for update to authenticated
  using (private.is_workspace_member(workspace_id))
  with check (private.is_workspace_member(workspace_id));
