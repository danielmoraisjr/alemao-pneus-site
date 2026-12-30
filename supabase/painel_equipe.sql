-- Equipe do painel: contas individuais, papéis, verificação em duas etapas obrigatória e histórico de alterações.
--
-- QUANDO RODAR: só depois que o painel novo (com verificação em duas etapas) estiver no ar no site oficial.
-- O painel antigo não pede o código e ficaria sem ver nada. Antes, faça um backup (docs/OPERACAO.md).
-- COMO: SQL Editor do Supabase da loja → colar tudo → Run. Pode rodar de novo sem problema.
-- Já inclui o que supabase/painel_cadastro.sql faz; não rode aquele depois deste.
-- Para voltar atrás: supabase/painel_equipe_desfazer.sql (não apaga nenhum dado).
begin;

create schema if not exists privado;            -- fora da API pública
revoke all on schema privado from public, anon, authenticated;
grant usage on schema privado to authenticated, service_role;

-- 1. Quem é da equipe ------------------------------------------------------------------------------
create table if not exists public.equipe (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nome text not null check (char_length(nome) between 2 and 80),
  papel text not null check (papel in ('proprietario','administrador','financeiro','vendedor','estoquista','marketing','desenvolvedor')),
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);
alter table public.equipe enable row level security;
revoke all on public.equipe from anon, authenticated;
grant select on public.equipe to authenticated;
grant update (nome, papel, ativo) on public.equipe to authenticated;
grant select on public.equipe to service_role;

-- Quem já era administrador vira proprietário para não ficar trancado do lado de fora.
insert into public.equipe (user_id, nome, papel)
select id, left(coalesce(nullif(raw_user_meta_data->>'name', ''), 'Administrador'), 80), 'proprietario'
from auth.users where raw_app_meta_data->>'alemao_role' = 'admin'
on conflict (user_id) do nothing;

-- 2. O que cada papel pode -------------------------------------------------------------------------
-- Lido no banco a cada consulta: tirar o acesso de alguém vale na hora, mesmo com a sessão aberta.
-- Sem o código da verificação em duas etapas (aal2), ninguém pode nada.
create or replace function privado.papel() returns text language sql stable security definer set search_path = '' as $$
  select e.papel from public.equipe e
  where e.user_id = auth.uid() and e.ativo and coalesce(auth.jwt()->>'aal', '') = 'aal2'
$$;
create or replace function privado.pode(acao text) returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(case privado.papel()
    when 'proprietario'  then true
    when 'administrador' then true
    when 'financeiro'    then acao in ('catalogo', 'pedidos', 'metricas')
    when 'vendedor'      then acao in ('catalogo', 'pedidos', 'clientes')
    when 'estoquista'    then acao in ('catalogo', 'catalogo_editar')
    when 'marketing'     then acao in ('catalogo', 'metricas')
    when 'desenvolvedor' then acao in ('catalogo', 'metricas', 'integracao', 'historico')
  end, false)
$$;
revoke all on function privado.papel(), privado.pode(text) from public, anon;
grant execute on function privado.papel(), privado.pode(text) to authenticated;

drop policy if exists equipe_le on public.equipe;
drop policy if exists equipe_edita on public.equipe;
create policy equipe_le on public.equipe for select to authenticated using (user_id = (select auth.uid()) or (select privado.pode('equipe')));
create policy equipe_edita on public.equipe for update to authenticated using ((select privado.pode('equipe'))) with check ((select privado.pode('equipe')));

-- Só proprietário mexe em proprietário, e a loja nunca fica sem nenhum.
create or replace function privado.regras_equipe() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and 'proprietario' in (old.papel, new.papel) and new is distinct from old
     and coalesce(privado.papel(), '') <> 'proprietario' then
    raise exception 'Só um proprietário pode alterar um proprietário.' using errcode = '42501';
  end if;
  if old.papel = 'proprietario' and old.ativo and not (new.papel = 'proprietario' and new.ativo) then
    perform pg_advisory_xact_lock(hashtextextended('equipe-proprietario', 0));   -- dois ao mesmo tempo não deixam a loja sem dono
    if not exists (select 1 from public.equipe where papel = 'proprietario' and ativo and user_id <> old.user_id) then
      raise exception 'A loja precisa de pelo menos um proprietário ativo.' using errcode = '23514';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists equipe_regras on public.equipe;
create trigger equipe_regras before update on public.equipe for each row execute function privado.regras_equipe();

-- Dá um papel a uma conta que já existe em Authentication → Users. Cada pessoa com o próprio e-mail.
create or replace function public.equipe_adicionar(p_email text, p_nome text, p_papel text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if not privado.pode('equipe') then raise exception 'Sem permissão.' using errcode = '42501'; end if;
  if p_papel = 'proprietario' and privado.papel() <> 'proprietario' then raise exception 'Só um proprietário pode criar outro.' using errcode = '42501'; end if;
  select id into v_id from auth.users where lower(email) = lower(trim(p_email)) and email_confirmed_at is not null;
  if v_id is null then raise exception 'Não existe conta confirmada com esse e-mail. Crie primeiro no Supabase.' using errcode = 'P0002'; end if;
  if exists (select 1 from public.equipe where user_id = v_id) then raise exception 'Essa pessoa já está na equipe.' using errcode = '23505'; end if;
  insert into public.equipe (user_id, nome, papel) values (v_id, trim(p_nome), p_papel);
end $$;
revoke all on function public.equipe_adicionar(text, text, text) from public, anon;
grant execute on function public.equipe_adicionar(text, text, text) to authenticated;

-- 3. Histórico: ninguém altera nem apaga -----------------------------------------------------------
create table if not exists public.historico (
  id bigint generated always as identity primary key,
  em timestamptz not null default now(),
  quem uuid,
  quem_nome text not null,
  tabela text not null,
  registro text not null,
  acao text not null check (acao in ('INSERT', 'UPDATE', 'DELETE')),
  antes jsonb,
  depois jsonb
);
create index if not exists historico_em_idx on public.historico (em desc);
alter table public.historico enable row level security;
revoke all on public.historico from anon, authenticated, service_role;
grant select on public.historico to authenticated;
drop policy if exists historico_le on public.historico;
create policy historico_le on public.historico for select to authenticated using ((select privado.pode('historico')));

create or replace function privado.historico_fechado() returns trigger language plpgsql set search_path = '' as $$
begin raise exception 'O histórico não pode ser alterado.' using errcode = '42501'; end $$;
drop trigger if exists historico_fechado on public.historico;
drop trigger if exists historico_fechado_tudo on public.historico;
create trigger historico_fechado before update or delete on public.historico for each row execute function privado.historico_fechado();
create trigger historico_fechado_tudo before truncate on public.historico for each statement execute function privado.historico_fechado();

-- Guarda só os campos que mudaram. A hora da sincronização muda a cada 30 minutos e não entra.
create or replace function privado.anotar() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  a jsonb := case when tg_op = 'INSERT' then '{}'::jsonb else to_jsonb(old) end;
  d jsonb := case when tg_op = 'DELETE' then '{}'::jsonb else to_jsonb(new) end;
  tira text[] := array['synced_at', 'created_at', 'criado_em', 'customer_name', 'phone', 'vehicle'];   -- sem dado pessoal de cliente
  v_registro text := coalesce(d->>'title', a->>'title', d->>'nome', a->>'nome', d->>'id', a->>'id');
  v_quem uuid := auth.uid();
begin
  a := a - tira; d := d - tira;
  if tg_op = 'UPDATE' then
    if a = d then return null; end if;
    select coalesce(jsonb_object_agg(key, value) filter (where d->key is distinct from value), '{}'), coalesce(jsonb_object_agg(key, d->key) filter (where d->key is distinct from value), '{}')
      into a, d from jsonb_each(a);
  end if;
  insert into public.historico (quem, quem_nome, tabela, registro, acao, antes, depois)
  values (v_quem, coalesce((select nome from public.equipe where user_id = v_quem),
      case when v_quem is not null then 'Conta fora da equipe' when auth.role() = 'service_role' then 'Integração do Master' else 'Direto no Supabase' end),
    tg_table_name, left(v_registro, 180), tg_op, nullif(a, '{}'), nullif(d, '{}'));
  return null;
end $$;
revoke all on function privado.regras_equipe(), privado.historico_fechado(), privado.anotar() from public, anon, authenticated;
do $$ declare t text; begin
  foreach t in array array['catalog_items', 'orders', 'equipe'] loop
    execute format('drop trigger if exists anota on public.%I', t);
    execute format('create trigger anota after insert or update or delete on public.%I for each row execute function privado.anotar()', t);
  end loop;
end $$;

-- 4. Permissões das tabelas ------------------------------------------------------------------------
grant select, insert, update, delete on public.catalog_items to authenticated;
grant select, insert, update on public.catalog_items to service_role;
do $$ declare p record; begin   -- regras antigas, que só olhavam o papel gravado no login
  for p in select schemaname, tablename, policyname from pg_policies where schemaname = 'public'
    and policyname in ('painel_le','painel_cria','painel_edita','painel_exclui','catalog_staff','combo_staff','combo_items_staff','orders_staff','order_items_staff','jobs_staff','profiles_read','vehicles_read','services_read','events_admin')
  loop execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename); end loop;
end $$;
create policy painel_le on public.catalog_items for select to authenticated using ((select privado.pode('catalogo')));
create policy painel_cria on public.catalog_items for insert to authenticated with check ((select privado.pode('catalogo_editar')) and master_code like 'LOJA-%');
create policy painel_edita on public.catalog_items for update to authenticated using ((select privado.pode('catalogo_editar'))) with check ((select privado.pode('catalogo_editar')));
create policy painel_exclui on public.catalog_items for delete to authenticated using ((select privado.pode('catalogo_editar')) and master_code like 'LOJA-%');
create policy combo_staff on public.combos for select to authenticated using ((select privado.pode('catalogo')));
create policy combo_items_staff on public.combo_items for select to authenticated using ((select privado.pode('catalogo')));
create policy orders_staff on public.orders for select to authenticated using ((select privado.pode('pedidos')));
create policy order_items_staff on public.order_items for select to authenticated using ((select privado.pode('pedidos')));
create policy jobs_staff on public.integration_jobs for select to authenticated using ((select privado.pode('integracao')));
create policy profiles_read on public.customer_profiles for select to authenticated using (user_id = (select auth.uid()) or (select privado.pode('clientes')));
create policy vehicles_read on public.customer_vehicles for select to authenticated using (user_id = (select auth.uid()) or (select privado.pode('clientes')));
create policy services_read on public.customer_services for select to authenticated using (user_id = (select auth.uid()) or (select privado.pode('clientes')));
create policy events_admin on public.site_events for select to authenticated using ((select privado.pode('metricas')));

-- Pneu que vem do Master: pelo painel só dá para mostrar ou esconder. Preço e estoque são do Master.
create or replace function privado.trava_master() returns trigger language plpgsql set search_path = '' as $$
begin
  if current_user = 'authenticated' then
    if old.master_code not like 'LOJA-%' and (to_jsonb(new) - 'published') is distinct from (to_jsonb(old) - 'published') then
      raise exception 'Este item vem do Master. Altere preço e estoque no Master.' using errcode = '42501';
    end if;
    if new.master_code is distinct from old.master_code then raise exception 'O código não pode mudar.' using errcode = '42501'; end if;
  end if;
  return new;
end $$;
grant execute on function privado.trava_master() to authenticated;
drop trigger if exists trava_master on public.catalog_items;
create trigger trava_master before update on public.catalog_items for each row execute function privado.trava_master();
create unique index if not exists catalog_items_master_code_unico on public.catalog_items (master_code);

create or replace function public.dashboard_metrics() returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'visitors', (select count(distinct session_id) from public.site_events where created_at >= now() - interval '1 day'),
    'online', (select count(distinct session_id) from public.site_events where created_at >= now() - interval '5 minutes'),
    'customers', case when privado.pode('clientes') then (select count(*) from public.customer_profiles) end,
    'orders', case when privado.pode('pedidos') then (select count(*) from public.orders) end,
    'sales', case when privado.pode('pedidos') then (select count(*) from public.orders where status = 'completed') end,
    'revenue', case when privado.pode('pedidos') then (select coalesce(sum(total_cents), 0) from public.orders where status = 'completed') end,
    'sources', (select coalesce(jsonb_agg(x), '[]') from (select source, count(distinct session_id) as total from public.site_events where event_type = 'visit' and created_at >= now() - interval '7 days' group by source order by total desc) x),
    'measures', (select coalesce(jsonb_agg(x), '[]') from (select measure, count(*) as total from public.site_events where event_type = 'measure' and created_at >= now() - interval '7 days' group by measure order by total desc limit 10) x),
    'daily', (select coalesce(jsonb_agg(x order by event_day), '[]') from (select (created_at at time zone 'America/Sao_Paulo')::date as event_day, count(distinct session_id) as total from public.site_events where created_at >= now() - interval '7 days' group by 1) x),
    'cart_sessions', (select count(distinct session_id) from public.site_events where event_type = 'cart' and created_at >= now() - interval '7 days'),
    'checkout_sessions', (select count(distinct session_id) from public.site_events where event_type = 'checkout' and created_at >= now() - interval '7 days')
  ) where privado.pode('metricas')
$$;
revoke all on function public.dashboard_metrics() from public, anon;
grant execute on function public.dashboard_metrics() to authenticated;

commit;
