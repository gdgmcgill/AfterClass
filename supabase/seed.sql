insert into public.venues (id, name, category, address, latitude, longitude)
values (
  '5f45f7be-0f0b-4bb1-83f2-56e67bf48231',
  'McGill University',
  'campus',
  '845 Sherbrooke St W, Montreal, QC',
  45.5048,
  -73.5772
)
on conflict (id) do nothing;

insert into public.venues
  (id, name, category, address, latitude, longitude,
   price_min, price_max, source_url, last_confirmed_date)
values
  ('a0000000-0000-4000-8000-000000000001', 'Coffee Café', 'Café',
   '123 Mango Road, Montreal', 45.5040, -73.5760,
   4, 8, 'https://example.com/coffee-cafe', '2026-11-10'),
  ('a0000000-0000-4000-8000-000000000002', 'Blues Pub', 'Bar',
   '456 Apple Avenue, Montreal', 45.5085, -73.5700,
   0, 0, null, '2026-10-10'),
  ('a0000000-0000-4000-8000-000000000003', 'Gurts Café', 'Café',
   '789 Cherry Street, Montreal', 45.5150, -73.5800,
   12, 20, 'https://example.com/gurts-cafe', '2026-11-11'),
  ('a0000000-0000-4000-8000-000000000004', 'Laser Zone', 'Laser Tag',
   '321 Banana Boulevard, Montreal', 45.4800, -73.6000,
   25, null, 'https://example.com/laser-zone', '2026-11-09'),
  ('a0000000-0000-4000-8000-000000000005', 'Night Pulse', 'Club',
   '654 Peach Street, Montreal', 45.5130, -73.5600,
   15, 40, 'https://example.com/night-pulse', '2026-08-20'),
  ('a0000000-0000-4000-8000-000000000006',
   'Brush and Canvas Painting Studio for Beginners and Curious Minds', 'Painting Studio',
   '987 Plum Avenue, Montreal', 45.5200, -73.5900,
   35, 35, 'https://example.com/brush-and-canvas', '2026-11-12'),
  ('a0000000-0000-4000-8000-000000000007', 'Dragon Kung Fu Studio', 'Kung Fu Studio',
   '147 Kiwi Road, Montreal', 45.4950, -73.5650,
   null, null, null, null)
on conflict (id) do nothing;

insert into public.venue_hours (venue_id, weekday, opens_at, closes_at)
select v.venue_id::uuid, d.weekday, v.opens_at::time, v.closes_at::time
from (values
  ('a0000000-0000-4000-8000-000000000001', 1, 5, '07:00', '19:00'),
  ('a0000000-0000-4000-8000-000000000001', 6, 7, '09:00', '17:00'),
  ('a0000000-0000-4000-8000-000000000002', 5, 5, '16:00', '23:00'),
  ('a0000000-0000-4000-8000-000000000003', 2, 7, '11:00', '14:00'),
  ('a0000000-0000-4000-8000-000000000003', 2, 7, '17:00', '22:00'),
  ('a0000000-0000-4000-8000-000000000005', 4, 6, '22:00', '24:00'),
  ('a0000000-0000-4000-8000-000000000005', 5, 7, '00:00', '03:00'),
  ('a0000000-0000-4000-8000-000000000006', 2, 4, '18:00', '21:00'),
  ('a0000000-0000-4000-8000-000000000006', 6, 6, '10:00', '16:00')
) as v (venue_id, first_day, last_day, opens_at, closes_at)
cross join lateral generate_series(v.first_day, v.last_day) as d (weekday)
on conflict (venue_id, weekday, opens_at) do nothing;
