# 0005: Supabase with anonymous-first accounts, a local-first phone copy and owner-only access

- **Status:** Accepted, 2026-12-11 (proposed 2026-12-01; the founder approved the spec's one-page summary and six product calls as written)
- **Spec:** [database design](../specs/2026-12-01-database-design.md)

## Context

PainLess stores pain scores, effort, readiness check-ins and the plan changes made from them: self-reported health data. Walkthrough open question 3 asked whether that data lives only on the phone or in a backend with accounts. The founder picked Supabase as the platform. [ADR 0001](0001-single-app-at-root.md) rules out server code of our own.

The design has to handle six forces:

- **Signal:** people log sets in gyms with no signal.
- **Sign-up:** competitors lose users at an account wall before any value.
- **Store rules:** the app stores require in-app account deletion.
- **Health-data law:** US consumer health-data laws (the FTC Health Breach Notification Rule, Washington's My Health My Data Act) apply even though HIPAA doesn't.
- **Cost:** a solo founder needs low cost and few vendors.
- **Expo Go:** the founder tests in Expo Go.

## Decision

- **Platform:** Supabase. It gives us Postgres, Auth, the auto-generated REST API and row-level security. No Edge Functions; `supabase/` holds SQL and config only.
- **Accounts:** every install signs in anonymously at first launch. After the first completed session, the user is asked to save their progress by linking Sign in with Apple (iOS), Google or an email code. Linking keeps the same user id. No passwords, no SMS.
- **Offline:** the phone keeps the working copy in SQLite (`expo-sqlite`) and syncs through the Supabase API:
  - an outbox of client-id upserts going up;
  - pulls by a server-set `(updated_at, id)` cursor coming down;
  - server-stamped soft deletes that spread from parents to children;
  - last write wins.
- **Data model:** normalised user tables in `public`, with append-only history for consents, safety screens and plan adjustments. Each plan adjustment stores its reason and a copy of its inputs, and survives the deletion of the workout it came from. Exercise and program content ships in the app and is referenced by slug.
- **Access:**
  - RLS on every table, owner-only (`user_id = auth.uid()`).
  - Exact grants: no client deletes, nothing for the `anon` role.
  - A database-enforced consent gate on every health table.
  - Composite foreign keys keep child rows on their owner's parents.
- **Keys:** the publishable key goes in app config as `EXPO_PUBLIC_…`. The secret key never leaves the Supabase dashboard.
- **Migrations:** Supabase CLI migrations in `supabase/` at the repo root, tested in CI with pgTAP against local Postgres, and pushed to the hosted projects by the founder.
- **Privacy:**
  - No HIPAA setup now. We build to the FTC rule and the state consumer health-data laws: consent before collecting, no third-party SDK receives health data, and in-app export and deletion.
  - US-only launch.
  - Account deletion is a `security definer` Postgres function, proved by a test before anything relies on it.

Rejected:
- **Account required before use:** an account wall before any value.
- **Phone only, no backend:** data is lost with the phone, and there's no way to use a second device.
- **Online-only:** logging fails with no signal.
- **PowerSync or another sync service:** a second vendor holding health data, a development build, and a monthly fee. It stays the fallback if our sync proves fragile.
- **Legend-State's Supabase plugin:** still in beta.
- **WatermelonDB:** needs a development build, and its releases have slowed.
- **HIPAA setup now:** about $1k+/month for duties that don't apply to a consumer app.

## Consequences

- People can use PainLess offline and before signing up, and nobody but the user can read their rows, enforced by the database.
- We write and test our own sync (outbox, cursor, soft deletes). That's the main engineering cost.
- Two schemas must stay in step: Postgres migrations and the phone's SQLite schema.
- Native Google sign-in needs an EAS development build. Expo Go testing covers Apple and email codes.
- ADR 0001 holds only while account deletion works without an Edge Function. If the `security definer` function is blocked, or Apple requires token revocation at review, one Edge Function is added and a successor to ADR 0001 is written.
- Revisit this record before:
  - clinician sharing;
  - a clinic or insurer partnership (HIPAA);
  - an EU/UK launch (GDPR);
  - adding Supabase Storage (which changes deletion).
