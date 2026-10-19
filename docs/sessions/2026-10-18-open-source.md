# 2026-10-18 — The play list as two local drivers, and going open source

## Topic

Three things, in this order: the signed-in play list from `2026-10-18-loose-ends.md`,
played as two drivers in two tabs (`?net=local`), since only the owner can sign in; the
history cleaned of what shouldn't be public; and the repository made ready to be open
source (ADR 0026). Nothing was pushed: the owner reviews it all first.

## Decisions made

- **An autopilot in the dev panel** (`createPilot` in `dev.ts`, the sweep's bot made a
  step at a time): once a course, convoy or race has started, it drives. Two tabs can't
  both hold a key down, so this is how a race between two tabs gets driven. On the
  branch `feat/dev-autopilot`.
- **A finisher who goes quiet keeps their place** (`convoy.ts`). A tab out of sight
  draws no frames, so a racer through the finish who hid theirs while waiting was taken
  for gone after 15 s: the next one home was shown first, and the results lost their
  time. Their pay was never affected. Found by the race below; same branch.
- **MIT**, and reports go through GitHub only: private vulnerability reporting for
  security, Report content for conduct (the owner's calls). ADR 0026.
- **The history is rewritten, every commit,** so these were never committed: two
  players' names and handles in the first version of the anticheat note (replaced by its
  cleaned version), the owner's meal plan (`weekly_meal_plan_apr26.docx`, committed and
  deleted the same day in May), the old Meals design doc (the owner's email and meal
  targets) and the old Supabase project's CLI state (`supabase/.temp/`). Dates, authors
  and messages are kept; the commit that only cleaned the note now did nothing and was
  dropped. `main` ends on exactly the files it did. Every old branch was merged or
  abandoned, so they're deleted rather than rewritten, which also spares Vercel 42
  preview builds.
- **Checked before opening up:** no secret in any version of any file or message; no
  personal data in the current files; nothing new from Supabase's security advisor (its
  warnings are the design: checked `security definer` functions, private tables with no
  client policies, password-leak checks that don't apply to a Google-only sign-in);
  Vercel holds only the URL and the publishable key, with fork protection on; CI now runs
  read-only.

## The play list, as two local drivers

1. Two drivers, names, tents, friends at the café, chat: all worked.
2. A convoy (Trackside) and a race (Flat Out), gathered, set off and driven to the end:
   both paid both drivers. The race showed the finisher bug above.
3. Hung up on a boulder at 25 mph; the friend's winch pulled the truck off. Hung up
   again, BBB came: the film of it leaving the garage, the distance counting down, the
   tow truck driving in and hooking on, "BBB pulled you off the rock", 5 mi taken.
   Nothing else went see-through while it faded in.
4. At night, the tow truck's beams lit the yard in its film, and the friend's truck lit
   the snow in front of it.
5. The trips: the train to San Francisco and back, the plane to the island, the ferry to
   Las Vegas, the helicopter to Japan, each 150 mi.
6. Paddy Dykes driven through by the autopilot: "Paddy Dykes in 2:39. +25 mi". Round the
   Lake (40 flags) and Red Rock Race (64 flags) driven by the bot in the page, on the
   worlds as built, with the player's own rig. A 47-degree slope taken at 15 m/s: up 2 m
   on momentum, then back to its foot, throttle held, and no further.

Not checked this way: the leaderboard being friends only. In `?net=local` it lists only
yourself; `game.test.sql` checks the rule on the server. And all of it is still unplayed
signed in from two Google accounts.

## Files changed

| Branch | Files | What |
| --- | --- | --- |
| `feat/dev-autopilot` | `dev.ts`, `Game.tsx`, `DevPanel.tsx`, `docs/dev-panel.md`, `CLAUDE.md` | The autopilot |
| `feat/dev-autopilot` | `convoy.ts`, `convoy.test.ts`, `docs/decisions/0010-convoys.md` | A finisher keeps their place |
| `docs/open-source` | `LICENSE`, `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` | The project's front door |
| `docs/open-source` | `docs/decisions/0026-open-source.md`, `0001-public-repo.md`, `docs/architecture.md`, `CLAUDE.md` | The decision, and never anything personal in the repo |
| `docs/open-source` | `.github/ISSUE_TEMPLATE/*`, `.github/pull_request_template.md`, `.github/workflows/ci.yml` | Templates; CI read-only |
| `docs/open-source` | `apps/web/.env.example`, `apps/web/.gitignore`, `package.json`, `apps/web/README.md`, `apps/web/public/` | The env example, the right description, starter SVGs gone |

## Open questions

- GitHub keeps the old commits behind pull requests 1 to 31 until GitHub Support purges
  them. The request is drafted for the owner to send.
- Optional: the owner's two personal email addresses are on their commits as author.
  While every commit is being rewritten anyway, they could become the GitHub noreply
  address at no extra cost. Not done.
- Clones made before the rewrite keep the old history. There are no forks.

## Next step

The owner reviews, then in order: the history push (atomic, every branch leased), the two
branches and their pull requests, the repository settings, the request to GitHub Support,
and every local checkout brought onto the new history, with the old branches deleted so
none can be pushed again.
