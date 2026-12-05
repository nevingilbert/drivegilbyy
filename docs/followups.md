# Follow-ups (not started)

Parked on 2026-12-02 while the portfolio moves to the record-player design. The portfolio no
longer has driving in it, so the game stays **just a driving game** (ADR 0004 holds) and keeps
its current look: no post-processing pass and no per-world themes are needed after all.

The web app is in `apps/web/src/app/`. Read `CLAUDE.md` and `apps/web/AGENTS.md` first.
Don't run autonomous agents that call the API without asking.

## Make every map smaller (deferred)

All the worlds feel too big. Shrink them, but less drastically than the old portfolio-world
idea did. On 2026-12-04 the owner chose **not to do this yet**. Decided so far:

- **Saved fog is rescaled, not reset.** If every world shrinks by one factor and the fog
  grid stays `FOG_SIDE = 128` across `WORLD.size`, each saved cell lands in the same place
  on the smaller map. That needs no database change (`fog.ts`, ADR 0013).

The proposal put to the owner, for when this is picked up:

- **Every world shrinks by one factor**: distances, hills, the island, San Francisco, Vegas
  and Japan. Trucks, buildings and trees keep their size. Offered: **25% smaller**
  (recommended: 6 km to 4.5 km across, the valley's drivable radius 2.9 km to 2.2 km, about
  56% of the area), 15% (about 72% of the area) or 35% (about 42%, cramped round the camp,
  the lakes and the railway).
- **Terrain keeps its 10 m cells** (`WORLD.segments` 600 to 450 at 25%), so the terrain
  costs about 44% less to draw. Hills scale with the distances, so slopes stay as steep as
  they are and the 40-degree climb limit doesn't shut more ground.
- **San Francisco is resampled from `city-data.ts`**, its 601 × 601 baked grids, so nothing
  needs downloading again: it goes from 1:2.5 to 1:3.3 at 25%. Its ~30,000 buildings may
  need thinning to fit.
- **Payouts stay the same.** Course `min_seconds` and `min_miles` scale in one migration.

Known costs, from reading the code:

- **One global grid.** `WORLD.size/segments/wallStart/limit` in `terrain.ts:9`. `CELL`,
  `HALF` and `ROW` come from it and are used by every world, the fog grid and the terrain
  mesh. One world can't shrink on its own unless this becomes per-world; a uniform shrink
  avoids that.
- **Terrain chunks:** `CHUNK = 50` cells (`terrain-mesh.ts:195`).
- **View distance:** `FAR = 2600`, or `CITY_FAR = 3800` for the city, Vegas and Japan
  (`scene.ts:55-68`). The sky dome scales with it, and the fog density is tuned to it.
- **Placement:** valley content is placed by rules measured from the wall, but `LAKES`,
  `CAMP`, `CAFE` and the snowline are coordinates, and Vegas and Japan are hand-placed
  (about 40 literal positions between them).
- **Database:** course `min_seconds` and `min_miles` live in Supabase migrations, checked
  against `missions.ts` by `shop.test.ts`. `courses.test.ts` pins where the courses, the
  easter eggs' spots and the airstrip are.

## Done

- Moving the game off gilbyy.com to drive.gilbyy.com (2026-12-04, ADR 0026).
- Taking out the four buildings that linked to the other sites (bank, church, schoolhouse,
  casino) and their "easter eggs found" count (2026-12-04, ADR 0027,
  `20261204120000_no_easter_eggs.sql`). The owner chose to remove them entirely rather than
  keep them as scenery.
- "Other optimizations": the earlier transcripts were searched on 2026-12-04 and had no list
  of them. The game work discussed alongside that remark was the two items above. The owner
  confirmed there's nothing else. Real-device frame rate is still unmeasured (`?fps`,
  `roadmap.md`).
