-- Cada linha "ok" foi provada tentando a ação com o papel daquela pessoa.
\set QUIET on
\pset tuples_only on
\pset format unaligned
insert into auth.users(id,email,email_confirmed_at) select ('00000000-0000-0000-0000-00000000000'||n)::uuid, 'p'||n||'@x.co', now() from generate_series(2,9) n;
create function public.como(n int, aal text default 'aal2') returns void language sql as $$ select set_config('request.jwt.claims', json_build_object('sub','00000000-0000-0000-0000-00000000000'||n,'role','authenticated','aal',aal,'app_metadata',json_build_object('alemao_role','admin'))::text, false) $$;
create function public.t(nome text, sql text, espera text) returns text language plpgsql as $$
declare r text; begin
  begin execute sql into r; if r is null then r := 'nada'; end if; exception when others then r := 'NEGADO'; end;
  return case when r = espera then 'ok     ' else 'FALHA  ' end || nome || case when r = espera then '' else ' (veio ' || r || ', esperado ' || espera || ')' end; end $$;
grant execute on function como(int,text), t(text,text,text) to anon, authenticated, service_role;
insert into catalog_items(master_code,kind,title,price_cents,available,published) values ('M1','product','PNEU A',10000,true,true),('M2','product','PNEU OCULTO',20000,true,false);
insert into orders(request_id,created_by,customer_name,phone,total_cents) values (gen_random_uuid(),'00000000-0000-0000-0000-000000000009','Cliente X','14999999999',5000);
set role authenticated;
select como(1,'aal1'); select t('dono sem o código (aal1) não vê item oculto','select count(*)::text from catalog_items','1');
select t('dono sem o código não vê pedidos','select count(*)::text from orders','0');
select t('dono sem o código não muda o próprio papel','with x as (update equipe set nome=''Ana'' returning 1) select count(*)::text from x','0');
select como(1); select t('dono com o código vê tudo','select count(*)::text from catalog_items','2');
select t('dono adiciona administrador','select equipe_adicionar(''p2@x.co'',''Adm'',''administrador'')::text||''feito''','feito');
select t('dono adiciona vendedor','select equipe_adicionar(''P3@x.co'',''Vendas'',''vendedor'')::text||''feito''','feito');
select equipe_adicionar('p4@x.co','Estoque','estoquista'), equipe_adicionar('p5@x.co','Mkt','marketing'), equipe_adicionar('p6@x.co','Dev','desenvolvedor'), equipe_adicionar('p7@x.co','Fin','financeiro');
select t('mesma pessoa duas vezes','select equipe_adicionar(''p3@x.co'',''Vendas'',''vendedor'')::text','NEGADO');
select t('e-mail sem conta','select equipe_adicionar(''nada@x.co'',''Nada'',''vendedor'')::text','NEGADO');
select t('último dono não se desliga','with x as (update equipe set ativo=false where papel=''proprietario'' returning 1) select count(*)::text from x','NEGADO');
select t('preço do Master não muda pelo painel','with x as (update catalog_items set price_cents=1 where master_code=''M1'' returning 1) select count(*)::text from x','NEGADO');
select t('esconder pneu do Master','with x as (update catalog_items set published=false where master_code=''M1'' returning 1) select count(*)::text from x','1');
select t('criar item com código do Master','with x as (insert into catalog_items(master_code,kind,title,price_cents) values(''M9'',''product'',''X'',1) returning 1) select count(*)::text from x','NEGADO');
select como(2); select t('administrador não vira dono','with x as (update equipe set papel=''proprietario'' where user_id=auth.uid() returning 1) select count(*)::text from x','NEGADO');
select t('administrador não rebaixa o dono','with x as (update equipe set papel=''vendedor'' where papel=''proprietario'' returning 1) select count(*)::text from x','NEGADO');
select t('administrador não cria dono','select equipe_adicionar(''p8@x.co'',''Oito'',''proprietario'')::text','NEGADO');
select t('administrador vê histórico','select (count(*)>0)::text from historico','true');
select como(3); select t('vendedor vê pedidos','select count(*)::text from orders','1');
select t('vendedor não cria item','with x as (insert into catalog_items(master_code,kind,title,price_cents) values(''LOJA-V'',''product'',''X'',1) returning 1) select count(*)::text from x','NEGADO');
select t('vendedor não edita item','with x as (update catalog_items set published=true returning 1) select count(*)::text from x','0');
select t('vendedor não vê histórico','select count(*)::text from historico','0');
select t('vendedor só vê o próprio cadastro','select count(*)::text from equipe','1');
select t('vendedor não se promove','with x as (update equipe set papel=''administrador'' returning 1) select count(*)::text from x','0');
select t('vendedor não adiciona gente','select equipe_adicionar(''p8@x.co'',''Oito'',''vendedor'')::text','NEGADO');
select t('vendedor não vê números do site','select dashboard_metrics()::text','nada');
select como(4); select t('estoquista cria item da loja','with x as (insert into catalog_items(master_code,kind,title,price_cents) values(''LOJA-E'',''product'',''PNEU E'',30000) returning 1) select count(*)::text from x','1');
select t('estoquista muda preço da loja','with x as (update catalog_items set price_cents=31000 where master_code=''LOJA-E'' returning 1) select count(*)::text from x','1');
select t('estoquista não troca o código','with x as (update catalog_items set master_code=''M77'' where master_code=''LOJA-E'' returning 1) select count(*)::text from x','NEGADO');
select t('estoquista não vê pedidos','select count(*)::text from orders','0');
select como(5); select t('marketing vê números, sem faturamento','select (dashboard_metrics()->>''revenue'' is null and dashboard_metrics() ? ''visitors'')::text','true');
select t('marketing não vê pedidos','select count(*)::text from orders','0');
select como(6); select t('desenvolvedor não vê pedidos nem clientes','select ((select count(*) from orders)+(select count(*) from customer_profiles))::text','0');
select como(7); select t('financeiro vê faturamento','select (dashboard_metrics()->>''revenue'')','0');
select como(8); select t('conta fora da equipe (com papel admin antigo no login) não vê nada','select ((select count(*) from orders)+(select count(*) from historico)+(select count(*) from equipe))::text','0');
select como(9); select t('cliente vê só o próprio pedido','select count(*)::text from orders','0');
select como(1); update equipe set ativo=false where nome='Vendas';
select como(3); select t('acesso tirado vale na hora, com a sessão aberta','select count(*)::text from orders','0');
select como(1); select t('dono não apaga histórico','with x as (delete from historico returning 1) select count(*)::text from x','NEGADO');
reset role; select set_config('request.jwt.claims','{"role":"service_role"}',false);
set role service_role; update catalog_items set price_cents=12000, synced_at=now() where master_code='M1'; update catalog_items set synced_at=now();
select t('integração não apaga histórico','with x as (delete from historico returning 1) select count(*)::text from x','NEGADO');
reset role;
select t('nem o administrador do banco apaga histórico','with x as (delete from historico returning 1) select count(*)::text from x','NEGADO');
select t('preço do Master ficou anotado','select quem_nome||antes::text||depois::text from historico where registro=''PNEU A'' and depois ? ''price_cents'' order by id desc limit 1','Integração do Master{"price_cents": 10000}{"price_cents": 12000}');
select t('sincronizar sem mudança não enche o histórico','select count(*)::text from historico where quem_nome=''Integração do Master''','1');
select t('histórico sem dado de cliente','select count(*)::text from historico where (coalesce(antes,''{}'')||coalesce(depois,''{}''))::text ~ ''Cliente X|14999''','0');
select set_config('request.jwt.claims','',false);
set role anon; select t('visitante não vê oculto','select count(*)::text from catalog_items','0');
select t('visitante não lê equipe','select count(*)::text from equipe','NEGADO'); select t('visitante não lê histórico','select count(*)::text from historico','NEGADO'); select t('visitante não grava','with x as (update catalog_items set price_cents=1 returning 1) select count(*)::text from x','NEGADO');
