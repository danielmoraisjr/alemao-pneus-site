create table public.customer_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 2 and 100),
 created_at timestamptz not null default now()
);
create table public.customer_vehicles (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.customer_profiles(user_id) on delete cascade,
 make text not null check (char_length(make) between 1 and 60), model text not null check(char_length(model) between 1 and 80),
 year integer check(year between 1900 and 2100), tire_size text check(char_length(tire_size)<=25),
 created_at timestamptz not null default now()
);
create table public.customer_services (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.customer_profiles(user_id) on delete cascade,
 title text not null check(char_length(title)<=160), performed_on date, next_review date, master_reference text
);
create table public.site_events (
 id bigint generated always as identity primary key, session_id uuid not null,
 event_type text not null check(event_type in ('visit','heartbeat','measure','catalog','cart','checkout')),
 source text not null default 'direto' check(source in ('direto','google','instagram','facebook','bing','outro')),
 measure text check (measure is null or measure ~ '^[0-9]{3}/[0-9]{2,3} ?R[0-9]{2}$'),
 created_at timestamptz not null default now(),
 bucket bigint not null default floor(extract(epoch from now())/120),
 unique(session_id,event_type,bucket,measure)
);
create unique index site_events_session_bucket_null on public.site_events(session_id,event_type,bucket) where measure is null;
create index site_events_created_idx on public.site_events(created_at);
create index customer_vehicles_user_idx on public.customer_vehicles(user_id);
create index customer_services_user_idx on public.customer_services(user_id);
alter table public.customer_profiles enable row level security;
alter table public.customer_vehicles enable row level security;
alter table public.customer_services enable row level security;
alter table public.site_events enable row level security;
revoke all on public.customer_profiles,public.customer_vehicles,public.customer_services,public.site_events from anon,authenticated;
grant select on public.customer_profiles,public.customer_vehicles,public.customer_services,public.site_events to authenticated;
grant insert(user_id,name),update(name) on public.customer_profiles to authenticated;
grant insert(user_id,make,model,year,tire_size),update(make,model,year,tire_size),delete on public.customer_vehicles to authenticated;
grant insert(session_id,event_type,source,measure) on public.site_events to anon,authenticated;
create policy profiles_read on public.customer_profiles for select to authenticated using ((select auth.uid())=user_id or (select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy profiles_create on public.customer_profiles for insert to authenticated with check ((select auth.uid())=user_id and coalesce((select auth.jwt()->'app_metadata'->>'alemao_role'),'')<>'admin' and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false');
create policy profiles_update on public.customer_profiles for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy vehicles_read on public.customer_vehicles for select to authenticated using ((select auth.uid())=user_id or (select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy vehicles_create on public.customer_vehicles for insert to authenticated with check ((select auth.uid())=user_id);
create policy vehicles_update on public.customer_vehicles for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy vehicles_delete on public.customer_vehicles for delete to authenticated using ((select auth.uid())=user_id);
create policy services_read on public.customer_services for select to authenticated using ((select auth.uid())=user_id or (select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy events_write on public.site_events for insert to anon,authenticated with check ((event_type='measure' and measure is not null) or (event_type<>'measure' and measure is null));
create policy events_admin on public.site_events for select to authenticated using ((select auth.jwt()->'app_metadata'->>'alemao_role')='admin');
create policy orders_customer_read on public.orders for select to authenticated using ((select auth.uid())=created_by and coalesce((select auth.jwt()->'app_metadata'->>'alemao_role'),'')<>'admin');
create or replace function public.dashboard_metrics() returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object(
 'visitors', (select count(distinct session_id) from public.site_events where created_at>=now()-interval '1 day'),
 'online', (select count(distinct session_id) from public.site_events where created_at>=now()-interval '5 minutes'),
 'customers',(select count(*) from public.customer_profiles),
 'orders',(select count(*) from public.orders),
 'sales',(select count(*) from public.orders where status='completed'),
 'revenue',(select coalesce(sum(total_cents),0) from public.orders where status='completed'),
 'sources',(select coalesce(jsonb_agg(x),'[]'::jsonb) from (select source,count(distinct session_id) as total from public.site_events where event_type='visit' and created_at>=now()-interval '7 days' group by source order by total desc) x),
 'measures',(select coalesce(jsonb_agg(x),'[]'::jsonb) from (select measure,count(*) as total from public.site_events where event_type='measure' and created_at>=now()-interval '7 days' group by measure order by total desc limit 10) x),
 'daily',(select coalesce(jsonb_agg(x order by event_day),'[]'::jsonb) from (select (created_at at time zone 'America/Sao_Paulo')::date as event_day,count(distinct session_id) as total from public.site_events where created_at>=now()-interval '7 days' group by 1) x),
 'cart_sessions',(select count(distinct session_id) from public.site_events where event_type='cart' and created_at>=now()-interval '7 days'),
 'checkout_sessions',(select count(distinct session_id) from public.site_events where event_type='checkout' and created_at>=now()-interval '7 days')
 ) where (select auth.jwt()->'app_metadata'->>'alemao_role')='admin';
$$;
revoke all on function public.dashboard_metrics() from public,anon;
grant execute on function public.dashboard_metrics() to authenticated;