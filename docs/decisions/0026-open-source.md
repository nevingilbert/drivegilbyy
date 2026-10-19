# 0026 — Open source, under the MIT licence

Date: 2026-10-18
Status: Accepted. Completes `0001`, which made the repository public for CI quotas and to
show it off, but gave it no licence, so the code could be read and not reused.

## Context

The owner wants Gilbyy to be open source: anyone free to read, run, change and host it,
and to send changes back. Being public isn't the same thing; with no licence, copyright
law keeps every right with the author.

Before opening it up, the repository's history was checked for what shouldn't be in a
project people are invited into:

- No secrets, in any version of any file or any commit message: no keys, tokens,
  passwords or env files. The browser only ever needed the publishable key, and the
  Vercel project holds only that and the project's URL.
- Personal data, found in three places: two real players' names and handles in the first
  version of a session note (`sessions/2026-10-10-anticheat-honest-crews.md`), the owner's
  own meal plan (a `.docx` committed and deleted the same day in May), and the owner's
  email and meal targets in the old Meals design doc (`docs/levels/meals.md`, from before
  the levels became their own apps, `0003`). The CLI state of the old, deleted Supabase
  project (`supabase/.temp/`) was in there too, without secrets.

## Decision

- **MIT.** It's the simplest licence and asks only that the notice be kept. What makes
  Gilbyy is the shared world at gilbyy.com, not the code being scarce. AGPL would make
  anyone hosting a changed copy publish it, but here that would mostly put people off
  for little gain. Contributions come in under the same licence.
- **Not the name.** The licence covers the code. The Gilbyy name and gilbyy.com aren't
  licensed; a copy someone hosts should be called something else (the README asks).
- **History rewritten on 2026-10-18,** so none of the above was ever committed: the
  session note's first version replaced with its cleaned one, and the meal plan, the
  Meals doc and `supabase/.temp/` removed from every commit. Every commit has a new id;
  dates, authors and messages are as they were. The one commit that only cleaned the
  note now did nothing, and was dropped. Old branches, all merged or abandoned, were
  deleted rather than rewritten. GitHub was asked to purge the old commits from its
  caches and from pull requests 1 to 31.
- **Security doesn't change.** Nothing ever relied on the code being secret: row-level
  security on every table, every write through a checked function, only the publishable
  key in the browser. `SECURITY.md` says how to report a problem privately, through
  GitHub's private vulnerability reporting, and which limits are known (`0017`, `0025`).
- **The repository guards itself:** `main` takes no force-pushes and changes by pull
  request with CI green; secret scanning with push protection; Dependabot alerts.
  CI runs with read-only permissions and no secrets, so a fork's pull request can't do
  anything with it, and Vercel already asks before deploying a fork's pull request.
- **For contributors:** `README.md`, `CONTRIBUTING.md`, a code of conduct, issue and
  pull request templates, and `apps/web/.env.example`. Everything runs single player with
  no keys, and `?net=local` stands in for a second player.

## Consequences

- Anyone can host a copy with a Supabase project of their own; the migrations are the
  whole backend. Players' data stays where it was, behind row-level security.
- Clones and forks made before 2026-10-18 still have the old history. That can't be
  helped; there were none on GitHub.
- Everything in the repository is public, history included: docs, session notes, tests
  and commit messages must never carry players' names, ids or anything else personal
  (`CLAUDE.md` says so in its "Don't" list).
