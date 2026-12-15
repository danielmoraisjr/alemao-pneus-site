
create table public.catalog_items (
 id uuid primary key default gen_random_uuid(),
 master_code text not null unique check(length(master_code) between 1 and 60),
 kind text not null check(kind in ('product','service')),
 title text not null check(length(title) between 1 and 180),
 brand text, size_label text, image_url text,
 price_cents integer not null check(price_cents>=0),
 available boolean not null default false,
 published boolean not null default false,
 synced_at timestamptz,
 created_at timestamptz not null default now()
);
create index catalog_size_idx on public.catalog_items(size_label) where published;
create table public.combos (
 id uuid primary key default gen_random_uuid(), title text not null, description text,
 published boolean not null default false, created_at timestamptz default now()
);
create table public.combo_items (
 combo_id uuid references public.combos(id) on delete cascade,
 item_id uuid references public.catalog_items(id), quantity integer not null check(quantity between 1 and 20),
 primary key(combo_id,item_id)
);
create table public.orders (
 id uuid primary key default gen_random_uuid(), request_id uuid not null unique,
 created_by uuid not null references auth.users(id),
 customer_name text not null check(length(customer_name) between 2 and 100),
 phone text not null check(length(phone) between 8 and 20),
 vehicle text check(length(vehicle)<=100),
 total_cents bigint not null check(total_cents>=0),
 status text not null default 'pending_master' check(status in ('pending_master','confirmed','cancelled','completed')),
 master_reference text unique, created_at timestamptz not null default now()
);
create index orders_created_idx on public.orders(created_at desc);
create index orders_user_idx on public.orders(created_by);
create table public.order_items (
 order_id uuid references public.orders(id) on delete cascade,
 item_id uuid references public.catalog_items(id),
 master_code text not null, title text not null, quantity integer not null check(quantity between 1 and 20), unit_cents integer not null check(unit_cents>=0),
 primary key(order_id,item_id)
);
create index order_items_item_idx on public.order_items(item_id);
create table public.integration_jobs (
 id uuid primary key default gen_random_uuid(), order_id uuid unique references public.orders(id),
 status text not null default 'awaiting_connector' check(status in ('awaiting_connector','processing','confirmed','failed')),
 attempts integer not null default 0 check(attempts>=0), last_error text, created_at timestamptz not null default now()
);
alter table public.catalog_items enable row level security;
alter table public.combos enable row level security;
alter table public.combo_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.integration_jobs enable row level security;
revoke all on public.catalog_items,public.combos,public.combo_items,public.orders,public.order_items,public.integration_jobs from anon,authenticated;
grant select on public.catalog_items,public.combos,public.combo_items to anon,authenticated;
grant select on public.orders,public.order_items,public.integration_jobs to authenticated;
grant select,insert,update,delete on public.catalog_items,public.combos,public.combo_items,public.orders,public.order_items,public.integration_jobs to service_role;
create policy catalog_public on public.catalog_items for select to anon,authenticated using(published);
create policy combos_public on public.combos for select to anon,authenticated using(published);
create policy combo_items_public on public.combo_items for select to anon,authenticated using(exists(select 1 from public.combos c where c.id=combo_id and c.published) and exists(select 1 from public.catalog_items i where i.id=item_id and i.published));
create policy catalog_staff on public.catalog_items for select to authenticated using((select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy combo_staff on public.combos for select to authenticated using((select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy combo_items_staff on public.combo_items for select to authenticated using((select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy orders_staff on public.orders for select to authenticated using((select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy order_items_staff on public.order_items for select to authenticated using((select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy jobs_staff on public.integration_jobs for select to authenticated using((select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create or replace function public.create_pending_order(p_request_id uuid,p_actor uuid,p_name text,p_phone text,p_vehicle text,p_items jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare r record; n integer; v_id uuid; v_total bigint:=0; v_title text; v_code text; v_price integer; v_existing public.orders%rowtype;
begin
 if p_request_id is null or p_actor is null or p_name is null or length(trim(p_name)) not between 2 and 100 or p_phone is null or p_phone !~ '^[0-9+() -]{8,20}$' or length(coalesce(p_vehicle,''))>100 or jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) not between 1 and 20 then raise exception 'invalid_order'; end if;
 perform pg_advisory_xact_lock(hashtextextended(p_request_id::text,0));
 select * into v_existing from public.orders where request_id=p_request_id;
 if found then
  if v_existing.created_by<>p_actor then raise exception 'invalid_order'; end if;
  return jsonb_build_object('id',v_existing.id,'status',v_existing.status,'total_cents',v_existing.total_cents);
 end if;
 select count(distinct x->>'id') into n from jsonb_array_elements(p_items) x;
 if n<>jsonb_array_length(p_items) then raise exception 'duplicate_items'; end if;
 insert into public.orders(request_id,created_by,customer_name,phone,vehicle,total_cents) values(p_request_id,p_actor,trim(p_name),p_phone,p_vehicle,0) returning id into v_id;
 for r in select (x->>'id')::uuid as id,(x->>'quantity')::integer as qty from jsonb_array_elements(p_items) x order by (x->>'id')::uuid loop
  if r.qty is null or r.qty not between 1 and 20 then raise exception 'invalid_quantity'; end if;
  select title,master_code,price_cents into v_title,v_code,v_price from public.catalog_items where id=r.id and published and available and synced_at>=now()-interval '30 minutes' for share;
  if not found then raise exception 'item_unavailable'; end if;
  insert into public.order_items(order_id,item_id,master_code,title,quantity,unit_cents) values(v_id,r.id,v_code,v_title,r.qty,v_price);
  v_total:=v_total+v_price::bigint*r.qty;
 end loop;
 update public.orders set total_cents=v_total where id=v_id;
 insert into public.integration_jobs(order_id) values(v_id);
 return jsonb_build_object('id',v_id,'status','pending_master','total_cents',v_total);
end $$;
revoke all on function public.create_pending_order(uuid,uuid,text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.create_pending_order(uuid,uuid,text,text,text,jsonb) to service_role;
