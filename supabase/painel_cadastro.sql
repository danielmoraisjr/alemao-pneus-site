-- Libera o cadastro de pneus, produtos e serviços pelo painel (/gestao/).
-- Rodar uma vez no Supabase da loja: SQL Editor → colar tudo → Run. Pode rodar de novo sem problema.
--
-- Só contas com app_metadata.alemao_role = 'admin' gravam. Itens criados no painel usam código LOJA-…;
-- os do Master entram por api/estoque.js e não podem ser criados nem excluídos por aqui.
begin;

do $$ begin
  if to_regclass('public.equipe') is not null then raise exception 'painel_equipe.sql já foi aplicado e inclui isto. Não rode este arquivo depois dele.'; end if;
end $$;

alter table public.catalog_items enable row level security;
grant select, insert, update, delete on public.catalog_items to authenticated;
grant select, insert, update on public.catalog_items to service_role;

drop policy if exists painel_le on public.catalog_items;
drop policy if exists painel_cria on public.catalog_items;
drop policy if exists painel_edita on public.catalog_items;
drop policy if exists painel_exclui on public.catalog_items;

create policy painel_le on public.catalog_items for select to authenticated
  using ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin');
create policy painel_cria on public.catalog_items for insert to authenticated
  with check ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin' and master_code like 'LOJA-%');
create policy painel_edita on public.catalog_items for update to authenticated
  using ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin')
  with check ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin');
create policy painel_exclui on public.catalog_items for delete to authenticated
  using ((select auth.jwt()->'app_metadata'->>'alemao_role') = 'admin' and master_code like 'LOJA-%');

-- O Muse grava pelo código: ele precisa ser único.
create unique index if not exists catalog_items_master_code_unico on public.catalog_items (master_code);

commit;
