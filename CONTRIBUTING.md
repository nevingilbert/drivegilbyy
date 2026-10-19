# Contributing

Thanks for wanting to help. Gilbyy is a small hobby project with a clear idea of what it
is, so a little reading first saves everyone time.

## What the game is

A calm driving game, and only that. Before proposing a feature, read
[docs/vision.md](./docs/vision.md) and [docs/art-direction.md](./docs/art-direction.md).
The "Don't" list in [CLAUDE.md](./CLAUDE.md) is the project's rules, and the reasons
behind them are in [docs/decisions/](./docs/decisions). In short:

- No pressure. Courses are optional and never fail beyond giving up; nothing ranks
  anyone beyond you and your friends; winning pays nothing extra.
- Single player with no account must keep working.
- Not a launcher: no menus or links out, beyond the four hidden easter eggs.
- Free to run: no paid services, and the free tiers' limits are respected
  ([docs/architecture.md](./docs/architecture.md)).

For anything bigger than a fix, open an issue first so we can talk it through.

## Getting set up

```sh
pnpm install
pnpm dev
```

The game runs single player at <http://localhost:3000> with no keys or accounts. In
`pnpm dev`, the backtick key opens the dev panel ([docs/dev-panel.md](./docs/dev-panel.md)):
jump anywhere, fit any rig, set the clock, see colliders, sweep a world for problems, and
open a second tab as a second driver (`?net=local`) to test anything multiplayer.

## Before you open a pull request

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

CI runs the same four on every pull request. If you changed something you can see, look
at it in the browser too: the dev panel gets you to the spot.

## How the code is written

- Conventional commits: `feat(game): …`, `fix(world): …`, `docs: …`. Branches named
  `feat/…` and `fix/…`.
- Pure logic (terrain, physics, courses, convoys, the tide…) stays free of three.js and
  is unit-tested. The physics is our own pure function; no physics or game engine.
- Colours live in `apps/web/src/app/palette.ts`; no hex literals in render code.
- No new runtime dependencies beyond React, three.js and `@supabase/supabase-js`
  without a decision record. Add a dependency to the package that needs it.
- A choice someone would later ask "why?" about gets a short record in `docs/decisions/`,
  numbered after the last one.
- Match the code around you: its naming, its comments, its tone.

## The database

The migrations in `supabase/migrations/` are the whole backend. The browser holds only
the publishable key, so:

- Every table has row-level security, and every change to a player's progress goes
  through a checked `security definer` function. Never let the client write progress.
- Prices, payouts and fares live in both the TypeScript and the SQL; the tests fail if
  they drift apart (`shop.test.ts`, `flight.test.ts`).
- A new migration gets checks in `supabase/tests/game.test.sql`
  ([how to run them](./supabase/tests/README.md)).
- Migrations are applied to the live game by the maintainer, after a dry run; merging
  doesn't apply them.

Test against your own Supabase project or with `?net=local`, never with scripts against
gilbyy.com.

## Privacy

The repository is public, and so is everything in its history. Don't put players' names,
ids or anything else personal in code, tests, docs or commit messages, and never commit a
secret: `.env.local` is ignored for that reason.

## Licence

By contributing, you agree that your contribution is licensed under the
[MIT licence](./LICENSE), like the rest of the project.
