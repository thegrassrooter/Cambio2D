# CAMBIO — grassrooter Studios

A React + TypeScript browser card game, built for desktop and mobile and deployed as a static site on GitHub Pages. The frontend uses the supplied card images in `public/cards/`.

## Local setup

1. Install Node.js 22+ and run `npm ci`.
2. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Configure Supabase using `supabase/migrations/` and deploy `supabase/functions/game-action`.
4. Enable anonymous sign-in in Supabase Auth.
5. Run `npm run dev`.

The menu and rules are available without service credentials. Online room controls stay disabled until the public Supabase URL and anon key are configured. The anon key is intended for browser use; never put a service role key in this project.

## Pages deployment

The included Actions workflow builds with `/Cambio2D/` as Vite's base path. Configure the repository Pages source to **GitHub Actions**, add repository variable `VITE_SUPABASE_URL` and Actions secret `VITE_SUPABASE_ANON_KEY`, then push to `main`.

## Rules

Rule code is kept in `src/game/engine.ts`. Cambio calls use a configurable final-turn count of one turn for each other connected player. Tied lowest totals are shared winners. These choices follow the supplied specification's “appropriate final turns” and “handle ties consistently” wording; they can be changed independently in the engine.

## Security and multiplayer

Room rows contain the authoritative deck and every hand. Direct `anon`/`authenticated` table access is revoked; clients call the JWT-verified `game-action` Edge Function, which validates the caller and action, then writes using a version compare-and-swap. Responses contain only the requesting player's hand and private peeks, plus public counts and the public discard. Realtime broadcasts only an invalidation signal; clients fetch their own filtered snapshot. The service-role key must exist only in Supabase's Edge Function environment.

Refreshing or closing a playing tab sends a keepalive leave action and removes that player's seat; the server advances the turn or closes a match with fewer than two participants. Room subscriptions deliver live updates. Room codes use five uppercase letters/numbers with easily confused characters excluded, expire after four hours of inactivity, and expired rows are cleaned up on a room request.

## Supabase project setup

- Create a Supabase project and enable **Anonymous sign-ins** under Authentication providers.
- Apply `supabase/migrations/202612040001_cambio.sql` in the SQL editor.
- Deploy `supabase/functions/game-action` with JWT verification enabled.
- Set the Edge Function secrets `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` from the project settings. Supabase normally supplies the first two; verify before adding them.
- Use the project's URL and anon/publishable key as the local `.env` values, and configure the matching GitHub Actions variable/secret for Pages builds.

No service-role or database password belongs in GitHub Actions or the browser. Edge Functions receive the service-role key from Supabase's managed environment.

## Explicit rule choices / still unresolved

The supplied rules do not define cumulative points between rounds, what to do if the draw pile is exhausted, or a tie-breaking procedure beyond asking for consistent ties. Current code treats every tied lowest hand as a shared winner and provides one final turn to each other connected seat in turn order after Cambio. The final-turn sequence is isolated in `src/game/engine.ts`; no reshuffle or cumulative scoring rule is invented. Current multi-round restart preserves access to the next round, but cumulative-score semantics still need a source rule.

## Verification status

`npm test` exercises deck construction, deal sizes, inspection order, turn validation, card abilities, blind swaps, and Cambio end-of-round ties. The production build and local browser render were verified. Live room creation/actions require a configured Supabase project and were not testable without its project credentials; no online play is claimed before that setup and separate-browser verification.
