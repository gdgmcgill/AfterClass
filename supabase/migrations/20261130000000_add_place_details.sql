alter table public.venues
  add column price_min numeric(8, 2),
  add column price_max numeric(8, 2),
  add column source_url text,
  add column last_confirmed_date date,
  add constraint venues_price_min_not_negative
    check (price_min is null or price_min >= 0),
  add constraint venues_price_max_valid
    check (price_max is null or (price_min is not null and price_max >= price_min)),
  add constraint venues_source_url_is_http
    check (source_url is null or source_url ~* '^https?://');

create table public.venue_hours (
  venue_id uuid not null references public.venues (id) on delete cascade,
  weekday smallint not null check (weekday between 1 and 7),
  opens_at time not null check (opens_at < time '24:00'),
  closes_at time not null,
  primary key (venue_id, weekday, opens_at),
  constraint venue_hours_closes_after_opens check (closes_at > opens_at)
);

create index venue_hours_weekday_idx on public.venue_hours (weekday, opens_at, closes_at);

alter table public.venue_hours enable row level security;

create policy "Venue hours are publicly readable"
on public.venue_hours for select to anon, authenticated
using (true);

grant select on public.venue_hours to anon, authenticated;
revoke insert, update, delete on public.venue_hours from anon, authenticated;
