# Follow-ups (not started)

Parked on 2026-12-02 while the portfolio moves to the record-player design. The portfolio no
longer has driving in it, so gilbyy stays **just a driving game** (ADR 0004 holds) and keeps
its current look: no post-processing pass and no per-world themes are needed after all.

The web app is in `apps/web/src/app/`. Read `CLAUDE.md` and `apps/web/AGENTS.md` first.
Don't run autonomous agents that call the API without asking.

## 1. Take out the buildings that link to the other sites

The four easter-egg buildings each open a card linking to another app. The portfolio is
where those apps live now, so the game shouldn't point at them.

| Building | App | Link |
|---|---|---|
| Bank | Deal or No Deal | deal.gilbyy.com |
| Church | Salem | salem.gilbyy.com |
| Schoolhouse | Times Tables | times.gilbyy.com |
| Casino | Friendly Bets | bets.gilbyy.com |

- Data and placement: `landmarks.ts` (`LANDMARKS`, `landmarkUrl`, `chooseLandmarks`), models
  in `landmark-models.ts`, placed from `world.ts:165`.
- The card with the link: `Panels.tsx` (around line 135, "Open {host} ↗").
- Also referenced from `Game.tsx`, `dev.ts`, `scene.ts`, and tests (`landmarks.test.ts`,
  `sweep.test.ts`, `places.test.ts`, …).
- Needs a new ADR superseding **0012 (easter-egg buildings)**.
- To decide: remove the buildings entirely, or keep them as scenery with no card or link.
- Not the same thing: `city-landmarks.ts` is San Francisco's landmarks, which don't link
  anywhere.

## 2. Make every map smaller

All the worlds feel too big. Shrink them, but less drastically than the old portfolio-world
idea did. Known costs, from reading the code:

- **One global grid.** `WORLD.size/segments/wallStart/limit` in `terrain.ts:9`. `CELL`,
  `HALF` and `ROW` come from it and are used by every world, the fog grid and the terrain
  mesh. One world can't shrink on its own unless this becomes per-world.
- **Terrain chunks:** `CHUNK = 50` cells (`terrain-mesh.ts:195`).
- **View distance:** `FAR = 2600`, or `CITY_FAR = 3800` for the city, Vegas and Japan
  (`scene.ts:55-68`). The sky dome scales with it, and the fog density is tuned to it.
- **Placement:** valley content is placed by rules measured from the wall; Vegas and Japan
  are hand-placed.
- **Database:** course `min_seconds` and the routes live in Supabase migrations
  (`public.routes` / `public.worlds`, which must match `ROUTES` in `worlds.ts:24`; checked by
  `flight.test.ts`). Resizing needs new migrations and test updates.
- **Saved fog of war** is a per-world cell grid (`fog.ts`, ADR 0013), so a resize
  invalidates players' saved fog. Decide whether to reset it or rescale it.

## 3. Other optimizations

These were discussed earlier but not written down in detail. Check the earlier session
before starting.

## Done

- Moving the game off gilbyy.com to drive.gilbyy.com (2026-12-04, ADR 0026).
