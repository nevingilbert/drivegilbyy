# 0027 — No links out: the easter-egg buildings are gone

Date: 2026-12-04
Status: Accepted. Supersedes `0012-easter-egg-buildings.md`, and the part of
`0016-the-islands-second-pass.md` that counts the easter eggs. Restores `0004`'s rule in
full: the game has no links to the owner's other apps.

## Context

`0012` put four buildings in the valley, a bank, a church, a schoolhouse and a casino. Each
had a card that linked to one of the owner's other projects (Deal or No Deal, Salem, Times
Tables, Friendly Bets). `0016` counted them as "easter eggs found" once you'd looked
inside, in the line of found places and on the leaderboard.

Since `0026` the game is at drive.gilbyy.com, and gilbyy.com is a portfolio that shows off
every app on the domain. That is where those links belong now. The game goes back to being
just a driving game (`0004`).

The owner was asked whether to keep the buildings as scenery with no card, or take them out
entirely, and chose to take them out.

## Decision

- **The four buildings are gone:** their models, the prompt at the door, the card and its
  link. The game links nowhere.
- **The easter eggs are no longer counted.** The valley's line of found places is garages,
  café, airport and station. The four `egg:*` rows are deleted from `public.places`, so
  `discover()` refuses them. `leaderboard()` loses its `eggs` column
  (`20261204120000_no_easter_eggs.sql`).
- **Keys already found stay in each player's `discovered`.** They name no place, so nothing
  counts them. Deleting them would have rewritten every player's profile for no gain.
- **Their four spots are still chosen**, invisibly (`eggSites()` in `egg-sites.ts`). The
  airstrip and the seven newer valley courses were laid out to keep clear of them. Dropping
  the spots would move all of that, and with it every course limit on the server. Nothing
  stands there now. The yards that were levelled for the buildings aren't levelled any more,
  and trees and rocks grow back where they were cleared.
- `city-landmarks.ts` is untouched. San Francisco's landmarks are scenery and never linked
  anywhere (`0022`).

## Consequences

- `CLAUDE.md`'s "four easter-egg cards are the only links out" becomes "no links out".
  Adding a link to another app needs a new ADR superseding this one.
- A player who found some easter eggs no longer sees them counted, in the valley or on the
  leaderboard. They were never worth miles, so nobody loses anything.
- A page loaded before this deploy still has the buildings and the "easter eggs" count
  until it reloads. Once the migration is on, looking inside from that page counts the egg
  for that visit only. The server refuses to record it, and the page ignores the refusal.
- `courses.test.ts` still pins the four spots, so nothing planned round them moves.
