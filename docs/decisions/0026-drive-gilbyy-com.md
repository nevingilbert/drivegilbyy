# 0026 — The game moves to drive.gilbyy.com

Date: 2026-12-04
Status: Accepted. Moves the game named in `0004-gilbyy-is-just-a-driving-game.md` off the
apex; 0004's point, that the game is just a driving game, stands.

## Context

gilbyy.com has been the game since 2026-10-07. The portfolio, which shows off every app
under gilbyy.com, is being rebuilt as its own site and needs an address. The apex is the
natural one for it: it is the front door to everything else on the domain.

## Decision

- The game is **DriveGilbyy** at **drive.gilbyy.com**, a subdomain like every other app.
  The browser tab, the web app manifest and the icon's label say DriveGilbyy.
- The repo is renamed `gilbyy` → `drivegilbyy`, along with the Vercel project
  (`gilbyy-web` → `drivegilbyy`) and the Supabase project's display name. The Supabase
  project ref does not change.
- gilbyy.com and www.gilbyy.com move to the portfolio's own Vercel project (repo `gilbyy`,
  the old `nevin-portfolio`). Until the portfolio is ready, its `main` branch serves a
  coming-soon page that links to drive.gilbyy.com.
- Old `gilbyy.com/...` paths are not redirected: the game has one page and no known links
  into it.

## Consequences

- Signed-in players sign in with Google once more on drive.gilbyy.com, because a browser
  session belongs to one address. Progress lives in the database, so nothing is lost. The
  world the game last showed (`localStorage`) is forgotten.
- Supabase's Site URL is `https://drive.gilbyy.com`, and `https://drive.gilbyy.com/**` is
  an allowed redirect. The gilbyy.com entries come out when the apex moves.
- GitHub redirects `nevingilbert/gilbyy` to `drivegilbyy` only until a new repo takes the
  name `gilbyy`, which the portfolio will. Old links to the game's repo then open the
  portfolio's.
- The easter-egg buildings that link to the other apps (`0012`) are to be removed in a
  later change; the portfolio is where those links live now. Done the same day in `0027`.
