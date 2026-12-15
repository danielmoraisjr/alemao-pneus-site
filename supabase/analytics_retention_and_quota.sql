create schema if not exists analytics_private;
revoke all on schema analytics_private from public,anon,authenticated;
create table analytics_private.daily_quota (utc_day date primary key, events integer not null check(events between 0 and 10000));
create function analytics_private.limit_site_event() returns trigger language plpgsql security definer set search_path='' as $$
declare n integer;
begin
 insert into analytics_private.daily_quota(utc_day,events) values ((now() at time zone 'UTC')::date,1)
 on conflict (utc_day) do update set events=analytics_private.daily_quota.events+1 where analytics_private.daily_quota.events<10000 returning events into n;
 if n is null then return null; end if;
 return new;
end; $$;
revoke all on function analytics_private.limit_site_event() from public,anon,authenticated;
create trigger site_event_quota before insert on public.site_events for each row execute function analytics_private.limit_site_event();
create extension if not exists pg_cron;
select cron.schedule('alemao-analytics-retention','23 5 * * *', $job$delete from public.site_events where created_at<now()-interval '30 days'; delete from analytics_private.daily_quota where utc_day < (now() at time zone 'UTC')::date-30;$job$);