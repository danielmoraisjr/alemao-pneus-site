-- Volta às regras de antes de painel_equipe.sql. Não apaga dados: equipe e histórico continuam guardados.
begin;
drop trigger if exists trava_master on public.catalog_items;
do $$ declare p record; adm text := '((select auth.jwt()->''app_metadata''->>''alemao_role'') = ''admin'')'; dono text; begin
  for p in select * from (values
    ('catalog_items','painel_le',''),('combos','combo_staff',''),('combo_items','combo_items_staff',''),('orders','orders_staff',''),('order_items','order_items_staff',''),
    ('integration_jobs','jobs_staff',''),('site_events','events_admin',''),('customer_profiles','profiles_read','d'),('customer_vehicles','vehicles_read','d'),('customer_services','services_read','d')) v(t, n, d)
  loop
    dono := case when p.d = 'd' then 'user_id = (select auth.uid()) or ' else '' end;
    execute format('drop policy if exists %I on public.%I', p.n, p.t);
    execute format('create policy %I on public.%I for select to authenticated using (%s%s)', p.n, p.t, dono, adm);
  end loop;
end $$;
drop policy if exists painel_cria on public.catalog_items;
drop policy if exists painel_edita on public.catalog_items;
drop policy if exists painel_exclui on public.catalog_items;
create policy painel_cria on public.catalog_items for insert to authenticated with check ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin' and master_code like 'LOJA-%');
create policy painel_edita on public.catalog_items for update to authenticated using ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin') with check ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin');
create policy painel_exclui on public.catalog_items for delete to authenticated using ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin' and master_code like 'LOJA-%');
create or replace function public.dashboard_metrics() returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'visitors', (select count(distinct session_id) from public.site_events where created_at >= now() - interval '1 day'),
    'online', (select count(distinct session_id) from public.site_events where created_at >= now() - interval '5 minutes'),
    'customers', (select count(*) from public.customer_profiles), 'orders', (select count(*) from public.orders),
    'sales', (select count(*) from public.orders where status = 'completed'),
    'revenue', (select coalesce(sum(total_cents), 0) from public.orders where status = 'completed'),
    'sources', (select coalesce(jsonb_agg(x), '[]') from (select source, count(distinct session_id) as total from public.site_events where event_type = 'visit' and created_at >= now() - interval '7 days' group by source order by total desc) x),
    'measures', (select coalesce(jsonb_agg(x), '[]') from (select measure, count(*) as total from public.site_events where event_type = 'measure' and created_at >= now() - interval '7 days' group by measure order by total desc limit 10) x),
    'daily', (select coalesce(jsonb_agg(x order by event_day), '[]') from (select (created_at at time zone 'America/Sao_Paulo')::date as event_day, count(distinct session_id) as total from public.site_events where created_at >= now() - interval '7 days' group by 1) x),
    'cart_sessions', (select count(distinct session_id) from public.site_events where event_type = 'cart' and created_at >= now() - interval '7 days'),
    'checkout_sessions', (select count(distinct session_id) from public.site_events where event_type = 'checkout' and created_at >= now() - interval '7 days')
  ) where (select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin'
$$;
commit;
