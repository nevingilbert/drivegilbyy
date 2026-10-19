# Gilbyy

A calm driving game in the browser, at [gilbyy.com](https://gilbyy.com). You load the
page and drive a 4x4 round a low-poly valley: rivers and a railway, snow country, day and
night, garages that sell rigs and parts for the miles you drive, optional courses, and a
map you uncover as you go. Find the hidden airstrip, the station, the dock and the
helipad, and the truck travels with you by plane, train, ferry and helicopter to an
island, San Francisco, Las Vegas and the Grand Canyon, and Japan.

It is a lightweight take on the indie game _Over the Hill_: a few saturated colours, warm
haze, a low sun, and almost no HUD. Nothing times you out or ranks you. With no account
it is single player and nothing is saved; signed in, your progress is kept and the
valley is shared, so you can meet friends at the café, drive a convoy or race.

## Run it

You need Node 20.9 or newer and pnpm 9 (`corepack enable` gets you the right one).

```sh
pnpm install
pnpm dev
```

Then open <http://localhost:3000>. That's the whole game, single player, with no keys
or accounts needed.

In `pnpm dev` the backtick key opens a **dev panel**: go to any world and anywhere in
it, fit any rig, set the hour and the tide, see what the truck runs into, and open a
second tab as a second driver to try friends, chat, convoys, races, the winch and the
tow without signing in. See [docs/dev-panel.md](./docs/dev-panel.md).

Before a pull request, the same four checks CI runs:

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

### Online play on your own Supabase project

Sign-in, saved progress and the shared world come from a free Supabase project used
straight from the browser. To run that part yourself, apply the migrations in
`supabase/migrations/` to a project of your own, set up Google sign-in and Realtime as
[docs/architecture.md](./docs/architecture.md#online-setup) describes, and copy
`apps/web/.env.example` to `apps/web/.env.local` with your project's URL and
publishable key. The database's own tests are in [supabase/tests](./supabase/tests/README.md).

## How it's built

- One static Next.js page drawing a three.js canvas. No game engine, no physics engine:
  the physics is a pure, tested function (`apps/web/src/app/physics.ts`).
- The worlds are generated in code. San Francisco is built from public map data.
- Supabase (Postgres, auth, Realtime) is the only backend. The browser holds only the
  publishable key; every table has row-level security, and every change to a player's
  progress goes through a database function that checks it.
- Pure logic is unit-tested with Vitest, about 500 tests, including a sweep that drives
  every course in every world.

Where to read more:

- [docs/vision.md](./docs/vision.md): what the game is, and isn't
- [docs/art-direction.md](./docs/art-direction.md): the look
- [docs/architecture.md](./docs/architecture.md): the stack, the database and the free-tier limits it lives within
- [docs/decisions/](./docs/decisions): why things are the way they are, one decision at a time
- [docs/sessions/](./docs/sessions): working notes from each session
- [CLAUDE.md](./CLAUDE.md): a map of the code. Much of the game was written with Claude
  Code, and this is its orientation; it's a good overview for anyone.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md)
first, and follow the [code of conduct](./CODE_OF_CONDUCT.md). Found a security problem?
See [SECURITY.md](./SECURITY.md) and report it privately.

## Credits

- San Francisco's streets and water are from the US Census Bureau's TIGER/Line files
  (2024), and its ground from the USGS 3D Elevation Program. Both are in the public
  domain.
- Inspired by _Over the Hill_; not affiliated with it.
- Built on [three.js](https://threejs.org), [Next.js](https://nextjs.org),
  [React](https://react.dev) and [Supabase](https://supabase.com).

## Licence

The code is under the [MIT licence](./LICENSE). The Gilbyy name and gilbyy.com aren't
part of that: if you host a copy, please give it a name of its own.
