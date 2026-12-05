-- The easter eggs are gone. See docs/decisions/0027-no-links-out.md.
--
-- The bank, the church, the schoolhouse and the casino linked to the owner's other
-- projects (ADR 0012) and were counted once looked inside (ADR 0016). The portfolio at
-- gilbyy.com is where those projects are shown now, so the buildings are out of the game,
-- and with them the four places and the leaderboard's count of them.
--
-- discover() refuses a key that isn't a place, so the eggs can't be found any more. Keys
-- a player already found are left in their `discovered`: they name no place, so nothing
-- counts them, and nothing else reads them.

delete from public.places where kind = 'egg';

alter table public.places drop constraint places_kind_check;
alter table public.places add constraint places_kind_check check (kind in ('garage', 'cafe', 'airport', 'station', 'dock', 'helipad'));

-- The leaderboard as before (ADR 0016, 0024), without the easter eggs: one world, the one
-- asked for or the one the caller is in; you and your friends only; in order of miles;
-- finding pays nothing.
drop function public.leaderboard(text);
create function public.leaderboard(p_world text default null)
  returns table (id uuid, name text, lifetime numeric, is_me boolean, garages int, cafes int, airports int, stations int, docks int, helipads int, goals text[])
language sql security definer set search_path = '' stable as $$
  with w as (
    select coalesce(p_world, (select me.world from public.profiles me where me.id = (select auth.uid()))) as world
  )
  select p.id, coalesce(p.name, 'Driver'), p.lifetime, p.id = (select auth.uid()),
    (select count(*)::int from public.places pl, w where pl.world = w.world and pl.kind = 'garage' and pl.key = any (p.discovered)),
    (select count(*)::int from public.places pl, w where pl.world = w.world and pl.kind = 'cafe' and pl.key = any (p.discovered)),
    (select count(*)::int from public.places pl, w where pl.world = w.world and pl.kind = 'airport' and pl.key = any (p.discovered)),
    (select count(*)::int from public.places pl, w where pl.world = w.world and pl.kind = 'station' and pl.key = any (p.discovered)),
    (select count(*)::int from public.places pl, w where pl.world = w.world and pl.kind = 'dock' and pl.key = any (p.discovered)),
    (select count(*)::int from public.places pl, w where pl.world = w.world and pl.kind = 'helipad' and pl.key = any (p.discovered)),
    p.goals
  from public.profiles p
  where p.id = (select auth.uid())
     or exists (
       select 1 from public.friendships f
       where (f.a = (select auth.uid()) and f.b = p.id) or (f.b = (select auth.uid()) and f.a = p.id)
     )
  order by p.lifetime desc;
$$;

revoke all on function public.leaderboard(text) from public, anon;
grant execute on function public.leaderboard(text) to authenticated;
