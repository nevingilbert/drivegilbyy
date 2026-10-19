# Security

## Reporting a problem

Please report it privately: on the repository's **Security** tab, choose **Report a
vulnerability**. Don't open a public issue for it. This is a hobby project, so replies
are best effort, but every report is read, usually within a week.

What helps: what you found, how to reproduce it, and what someone could do with it.

## Please don't

- Run scripts, load tests or exploits against gilbyy.com or its database, or against
  other players' accounts. Test against a Supabase project of your own, or locally with
  `?net=local`; [CONTRIBUTING.md](./CONTRIBUTING.md) has how.
- Read or change other players' data beyond the least needed to show the problem.

## How the game is meant to be secure

The code being public changes nothing here, because none of it relies on the code being
secret:

- The browser holds only Supabase's publishable key. There is no server of our own.
- Every table has row-level security. Players can read the game's own tables (prices,
  courses, fares), their own profile and their friends', and nothing else of anyone's.
- Every change to a player's progress (miles, purchases, friends, trips, payouts) goes
  through a `security definer` function in `supabase/migrations/` that checks it.

Some limits are known and accepted, so they aren't vulnerabilities:

- The server can't tell a player from a script making the same calls. Miles are paid no
  faster than a truck could drive them, and a course only for a run that banked enough
  miles to have driven it ([0017](./docs/decisions/0017-courses-pay.md),
  [0018](./docs/decisions/0018-honest-crews.md)), but within those limits a script earns
  what a perfect driver would. That only ever affects the scripter's own miles.
- Where your truck is, as other players see it, is your own page's word
  ([0025](./docs/decisions/0025-convoy-messages-through-the-server.md) says what that
  allows).

Anything that lets one player change another's progress, read data that isn't theirs,
or get past those caps is a real problem, and worth reporting.
