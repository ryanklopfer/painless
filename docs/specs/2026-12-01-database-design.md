# PainLess: database design on Supabase

> Status: **draft, awaiting the founder's approval** · Owner: the founder · Issue: [#5](https://github.com/ryanklopfer/painless/issues/5) · Decision record: [ADR 0005](../decisions/0005-supabase-database.md) (Proposed)
>
> The founder asked for a complete draft with my picks (2026-12-01). Every pick is marked **my pick** so it can be overturned. Facts about Supabase, the app stores and the law were checked against the sources at the end on 2026-12-01. No code, migration or package is added until this is approved.

## Context

PainLess logs strength sessions, pain scores (during a set, after it, and 24 h later) and a daily readiness check-in, then changes the next workout based on effort **and** pain. Walkthrough open question 3 asked: "only on the phone, or a backend with accounts?" On 2026-12-01 the founder picked **Supabase**: hosted Postgres with sign-in (Auth), an automatic REST API and row-level security (RLS).

The data is self-reported pain and health data. The access rules and privacy duties matter as much as the tables.

**Why a backend at all (my assumption; the founder didn't say):**
1. Nothing is lost when a phone is lost or replaced, or the app is reinstalled.
2. One person can use more than one device.
3. It leaves room for a user to share their record with a clinician they choose, later (not in v1).

Not a reason: the founder reading identifiable pain data. v1 has no read path for anyone but the user.

## Goals, non-goals, anti-goals

**Goals**
- Logging a set, a pain score or a check-in always works, with or without signal, and is never lost.
- Each person's rows can be read and written only by that person, and the database enforces it (RLS), not just the app.
- Someone can try PainLess before making an account, and keeps their history when they make one.
- No server code of ours ([ADR 0001](../decisions/0001-single-app-at-root.md)): Postgres tables, RLS policies and Postgres functions only. No Edge Functions.
- Every plan change is stored with its reason and the inputs behind it, so "why did my plan change?" always has an answer and the engine can be audited.
- Account deletion and data export work inside the app, as the app stores and privacy laws require.

**Non-goals (this job):** creating the Supabase project, installing packages, writing migrations or app code, the autoregulation rules and thresholds, subscriptions and payments, clinician sharing, product analytics, outcome questionnaires, Apple Health or Health Connect import.

**Anti-goals** (failures even if everything works)
- An account wall before any value. Your research found JuggernautAI and [P]rehab lose people there ([synthesis §5](../research/competitive-synthesis.md)).
- Health data reaching a third party the app doesn't need to run, such as an ad or analytics SDK or a second sync vendor, without a new decision.
- The secret key anywhere in the app, the repo, EAS or GitHub.
- Any table without RLS.
- The production schema changed by hand in the Supabase dashboard.
- Saying "HIPAA compliant", or medical-device language, anywhere.

## Constraints

- **ADR 0001:** one Expo app at the root, no server code. `supabase/` holds SQL and config only, with no `supabase/functions/`.
- **Expo Go:**
  - The founder tests on a phone in Expo Go. `expo-sqlite`, `expo-secure-store` and `expo-apple-authentication` all work there.
  - **Native Google sign-in doesn't.** `@react-native-google-signin/google-signin` needs a development build. Store builds are EAS builds anyway, so Google gets tested in an EAS preview build.
- **Cloud sessions can't reach Supabase:**
  - `supabase.com`, `api.supabase.com` and `*.supabase.co` are all blocked (checked 2026-12-01).
  - So cloud sessions work against a local Supabase only, or CI, and read Supabase's docs from their GitHub source.
  - The founder applies migrations to the hosted projects from their own computer.
- **Supabase CLI v3** (released 2026-11-02) changed commands and flags. Most tutorials still show v2. Pin the CLI version in CI and in the runbook.
- **Solo founder:** low running cost, few vendors, nothing that needs on-call.
- **AGENTS.md "Ask first":** new dependencies, `.github/` changes and threshold changes. Each follow-up issue states the approvals it needs.
- **Market:** US first, consumer, general wellness. Not sold to clinics or insurers.
- **Pain scale:** 0–10, matching Pebble's 11-step pain ramp.

## Approaches and picks

| # | Question | Options weighed | Pick | Why |
|---|---|---|---|---|
| 1 | Accounts | (a) sign up before using · (b) no accounts, phone only · (c) **start anonymously, attach a sign-in later** | **(c)**, my pick | No account wall, yet every row has an owner from the first tap, so RLS works the same before and after sign-up. Linking keeps the same user id, so nothing has to be migrated |
| 1b | Sign-in methods | Apple · Google · email one-time code · email + password · SMS code | **Apple (iOS), Google (iOS and Android), email 6-digit code.** No passwords, no SMS. My pick | Apple's guideline 4.8 wants a private-email option such as Apple whenever Google is offered on iOS. A code is easier than a magic link on mobile, with no deep-link setup. Passwords mean resets and leaks. SMS costs money per message |
| 2 | Offline | (a) online-only · (b) **phone keeps a local copy in SQLite and syncs through Supabase's API** · (c) PowerSync · (d) Legend-State's Supabase plugin · (e) WatermelonDB, TinyBase, ElectricSQL | **(b)**, my pick | Gyms often have no signal, and pain during a set is the core input. The data is mostly append-only with one writer (one person), so sync stays simple. No second vendor holds health data, and it works in Expo Go. Why the others lose: [§2](#2-offline-and-sync) |
| 3 | Data model | (a) one wide table per screen · (b) **normalised tables, append-only event tables, reference content shipped in the app** | **(b)**, my pick | Pain readings and plan changes become a history that is never overwritten. Exercise and program content is reviewed in PRs, not edited in a dashboard |
| 4 | Access rules | (a) **owner-only** · (b) owner plus clinician shares now | **(a)**, my pick | Nobody else reads the data in v1. Shares get their own ADR when there's a clinician to share with ([§4](#4-access-rules-rls)) |
| 5 | Keys | publishable key in app config · **secret key nowhere we control** | As the issue says | Supabase documents the publishable key as safe to ship in a mobile app, as long as RLS is on for every table. Nothing we build needs the secret key |
| 6 | Migrations | (a) **`supabase/` at the root, CLI migrations, local Postgres in CI, founder deploys** · (b) GitHub Actions deploys on merge · (c) Supabase's GitHub integration deploys | **(a)**, my pick | Keeps production credentials out of GitHub. Move to (b) once schema changes are frequent; Supabase documents it |
| 7 | Privacy | (a) HIPAA setup now (Team plan plus add-on, about $1k+/month) · (b) **no HIPAA, but build to the consumer health-data laws** | **(b)**, my pick ([§7](#7-privacy-retention-and-deletion)) | HIPAA doesn't reach a consumer app that isn't working for a clinic or insurer, but the FTC's rule and state health-data laws do |

## Design

### 1. Accounts and sign-in

```mermaid
flowchart LR
  A["First launch"] --> B["Silent anonymous sign-in<br/>(user id created)"]
  B --> C["Safety screen, consent,<br/>calibration, first session"]
  C --> D{"'Save your progress'<br/>after session 1"}
  D -->|"Apple / Google / email code"| E["Same user id,<br/>now permanent"]
  D -->|"Not now"| F["Stays anonymous;<br/>asked again later"]
```

- **First launch:** the app calls `signInAnonymously()` in the background. If there's no signal, everything is stored locally and sync starts once a session exists. Local data doesn't need a user id.
- **Linking:** after the first completed session, a "Save your progress" sheet offers Sign in with Apple (iOS), Google, or an email code. Linking upgrades the anonymous user in place, so the user id and every row stay the same.
  - Email code: `updateUser({ email })`, then verify the code.
  - Apple or Google: `linkIdentity()`. This needs **Manual Linking** turned on in Supabase Auth.
  - After linking, the app calls `refreshSession()`, so the token stops saying `is_anonymous`.
- **Native sign-in sheets, not web redirects:** `expo-apple-authentication` and `@react-native-google-signin/google-signin`. For a fresh sign-in they pass an ID token to `signInWithIdToken`.
  - Linking with a native ID token is in supabase-js (`linkIdentity({ provider, token })`) but barely documented. Issue 7 proves it works before building the screen. The fallback is Supabase's browser-based linking flow.
- **Apple shares the user's name only on the first sign-in.** The app saves it to `profiles.display_name` then.
- **Anonymous users are told plainly** that deleting the app before saving progress loses their history.
- **Signing in to an existing account on a phone that has anonymous data** (for example a new phone used before signing in). Linking fails here, because the identity already belongs to the other account. The app asks "Keep the workouts on this phone?". If yes, it:
  1. deletes the anonymous account on the server, using the same function as account deletion in §7;
  2. signs in;
  3. changes the owner on the local rows;
  4. pushes them.

  Client-made ids are unique everywhere, so nothing collides.
- **Abuse:** anyone with the app can create anonymous users and write rows into their own account.
  - Supabase "strongly recommends" CAPTCHA for anonymous sign-ins. Its default limit is 30 anonymous sign-ins per hour per IP.
  - **My pick for launch:** keep the IP limit, cap free-text and JSON sizes in the schema (§3), and watch sign-up counts in the dashboard. Add CAPTCHA (Turnstile) if abuse shows up. In a native app it needs a web view, which adds friction at first launch.
- **Email codes need our own email sender (SMTP) in production.** Supabase's built-in sender only reaches the project's team, at about 2 emails an hour.
  - The sign-in email template must include `{{ .Token }}`, so users get a code rather than a link.
  - Picking the provider is part of issue 1. It only ever sees email addresses.
- **Sign-out:** only for linked users. The app wipes the local database after confirming everything is pushed. Anonymous users get no sign-out, because it would lose their data.

### 2. Offline and sync

The phone keeps a working copy in SQLite (`expo-sqlite`). The screens and the engine read and write only the local copy. A sync module moves rows to and from Supabase in the background.

```mermaid
flowchart LR
  UI["Screens"] --> L[("SQLite<br/>on the phone")]
  ENG["src/engine<br/>(pure TS)"] -. plain objects .- L
  L --> O["Outbox"] -->|"push: upsert"| S[("Supabase Postgres<br/>RLS on")]
  S -->|"pull: rows changed since cursor"| L
```

- **Ids:** every row gets a UUID made on the phone, so a row has its final id before it's ever uploaded, and a retry can never make a duplicate.
- **Writes:** each local write and its outbox entry are saved in one SQLite transaction.
- **Push:** batched upserts through the Supabase client, parents before children: profile → programs → sessions → session exercises → sets → check-ins → pain scores → plan adjustments. Append-only tables use insert-or-ignore. Network errors retry with backoff. A row the server rejects (constraint or RLS) is set aside and flagged, so it can't block the queue.
- **Pull:** for each table, select the rows whose `updated_at` is later than the last cursor, minus a few seconds of overlap, in pages. Upsert them locally, except rows still waiting in the outbox (local wins until pushed). `updated_at` is set by the server, so phone clock drift can't hide rows.
- **Conflicts:** last write to reach the server wins. With one person and mostly append-only data, the only real case is editing the same row on two phones while both are offline. That's acceptable.
- **Deletes:** soft deletes (`deleted_at`) that sync like edits. The server hard-deletes them after 30 days ([§7](#7-privacy-retention-and-deletion)). Soft-deleting a parent also soft-deletes its children in the same local transaction. Otherwise the 30-day purge would cascade them away on the server while phones still showed them.
- **When it runs:** on launch, when the app comes to the foreground, after each local write (debounced), and on pull-to-refresh. No background tasks in v1.
- **Local schema:** mirrors the synced server tables. It has its own versioned migrations (`PRAGMA user_version`) in the data layer.
- **The engine stays pure:** `src/engine/` takes plain objects and never imports the data layer or Supabase. It runs on the phone, so plan changes work offline. Each decision records `engine_version`.

**Why not the others** (checked 2026-12-01; Supabase has no official offline product):

| Option | Verdict |
|---|---|
| Online-only supabase-js | Loses or blocks logging with no signal |
| PowerSync | Strong, but its service keeps its own copy of the data (a second vendor holding health data), needs a development build, and its paid tier starts at about $49/month. **The fallback** if our sync proves fragile; the outbox design maps onto it |
| Legend-State + Supabase plugin | Closest in spirit, with no extra vendor. But the version with the plugin (v3) is still in beta |
| WatermelonDB | Needs a development build and a community plugin; releases have slowed (last in July 2025) |
| TinyBase | Its Supabase persister saves the whole store as JSON, not row-level sync |
| ElectricSQL | Read-only sync. Writes need an API of our own (server code) |

### 3. Data model

Postgres schema `public` holds only user data. The exercise library and program templates ship in the app and are referenced by stable slugs (e.g. `goblet-squat`, `knee-strength-3x`), so content is reviewed in PRs and works offline. Where that content lives in `src/` is decided with the engine and content jobs.

**Columns every synced table has**

| Column | Type | Set by | Purpose |
|---|---|---|---|
| `id` | `uuid` primary key | phone | final id from the first write |
| `user_id` | `uuid`, default `auth.uid()`, FK `auth.users` on delete cascade | server | owner; RLS checks it; account deletion cascades from it |
| `recorded_at` | `timestamptz` | phone | when it happened, by the phone's clock |
| `updated_at` | `timestamptz`, default `now()`, trigger on every write | server | sync cursor |
| `deleted_at` | `timestamptz` null | phone | soft delete (not on append-only tables, which are never edited) |

Each table also gets an index on `(user_id, updated_at)` and a `unique (id, user_id)`, so child rows can use **composite foreign keys** `(parent_id, user_id)`. That way a row can only point at a parent owned by the same person. A plain foreign key would skip RLS and let a guessed id link to someone else's row.

**Tables**

| Table | One row per | Key columns (beyond the common ones) | Writes |
|---|---|---|---|
| `profiles` | user (`id` = `user_id`, enforced by a check) | `display_name` null, `units` (`kg`/`lb`), `timezone`, `onboarded_at` | owner edits |
| `consents` | consent given or withdrawn | `kind` (`terms`, `privacy`, `health_data`), `policy_version`, `granted` bool | append-only |
| `safety_screens` | completed red-flag screen | `screen_version`, `answers` jsonb, `outcome` (`clear`, `see_clinician`) | append-only |
| `programs` | program a user follows | `template_slug`, `status` (`active`, `paused`, `completed`, `stopped`), `started_on` date, `days_per_week` | owner edits |
| `sessions` | planned or done workout | `program_id` null (null = ad-hoc "Log workout"), `week`, `day`, `scheduled_on` date, `status` (`planned`, `in_progress`, `completed`, `skipped`), `started_at`, `completed_at` | owner edits |
| `session_exercises` | exercise in a session, with its prescription | `session_id`, `exercise_slug`, `position`, `target_sets`, `target_reps`, `target_load_kg`, `target_rpe`, `target_seconds` (targets null when not used) | owner edits |
| `sets` | performed set | `session_exercise_id`, `set_number`, `reps`, `load_kg numeric(6,2)`, `seconds`, `rpe numeric(3,1)` 0–10 | owner edits |
| `check_ins` | daily readiness check-in | `local_date`, `sleep`, `energy`, `stress`, `soreness` (1–5 each), `readiness_score` 0–100, `engine_version` | owner edits |
| `pain_scores` | one pain reading | `context`, `score` 0–10, `body_region` slug null, `session_id`, `set_id`, `check_in_id` (each null unless it applies), `note` | owner edits (undo matters) |
| `plan_adjustments` | engine or user decision that changes the plan | `program_id`, `session_id` null, `kind` (`progress`, `hold`, `regress`, `deload`, `flare`, `swap`, `skip`), `scope` (`set`, `exercise`, `session`, `week`), `exercise_slug` null, `change` jsonb (before/after, e.g. `{"load_kg":[40,36]}`), `reason_code`, `reason_text` (the one line the user sees), `inputs` jsonb (the readings the engine used, copied), `engine_version`, `decided_by` (`engine`, `user`), `supersedes_id` null | append-only |

```mermaid
erDiagram
  profiles ||--o{ programs : ""
  programs ||--o{ sessions : ""
  sessions ||--o{ session_exercises : ""
  session_exercises ||--o{ sets : ""
  sets ||--o{ pain_scores : "during / after set"
  sessions ||--o{ pain_scores : "after session / next day"
  check_ins ||--o{ pain_scores : "check-in"
  programs ||--o{ plan_adjustments : ""
  plan_adjustments ||--o| plan_adjustments : "supersedes"
  profiles ||--o{ check_ins : ""
  profiles ||--o{ consents : ""
  profiles ||--o{ safety_screens : ""
```

**Rules the schema enforces**
- **Pain context:** `context` is one of `check_in`, `during_set`, `after_set`, `after_session`, `next_day`, `ad_hoc`. `during_set` and `after_set` require `set_id`. `after_session` and `next_day` require `session_id`. `check_in` requires `check_in_id`. The "24 h later" score is a new row with context `next_day`, linked to the session.
- **Ranges are checked** (pain 0–10, RPE 0–10, readiness 0–100, reps, load and seconds ≥ 0). The walkthrough's impossible values, such as an average RPE of −0.3 or readiness out of 120, can't be stored.
- **Size caps** stop abuse and accidents. Free text such as `note` is limited to 500 characters, and each jsonb column to about 8 KB (`pg_column_size`).
- **Load is stored in kg.** `profiles.units` only changes what's displayed.
- **Local dates:** "today" and "next day" depend on the user's calendar, so check-ins and sessions store a `local_date`/`scheduled_on` alongside the timestamps.
- **Plan changes are a history.** `plan_adjustments` rows are never edited. A user overriding the engine adds a new row with `decided_by = 'user'` and `supersedes_id`. `inputs` copies the readings used, so editing a pain score later can't rewrite why a past change happened.
- **Several check-ins on one day** are allowed. The latest one counts. A unique constraint would turn two phones' offline check-ins into a sync error.
- **Enum-like columns** are `text` with `check` constraints, not Postgres enums. Adding a value is a one-line migration (builder's call).
- **Left to the engine job:** reason codes, readiness inputs and how far ahead sessions are planned. This model stores them; it doesn't decide them.
- **Not in v1:** outcome questionnaires, subscriptions, Learn reading progress (kept on the phone only), photos and Supabase Storage. Each is a new migration when needed.

**One table in full, as the pattern for the rest** (`private` is a schema the API doesn't expose):

```sql
create table public.pain_scores (
  id          uuid primary key,                          -- made on the phone
  user_id     uuid not null default auth.uid()
              references auth.users (id) on delete cascade,
  context     text not null check (context in
                ('check_in','during_set','after_set','after_session','next_day','ad_hoc')),
  score       smallint not null check (score between 0 and 10),
  body_region text check (char_length(body_region) <= 40),  -- slug from app constants
  session_id  uuid,
  set_id      uuid,
  check_in_id uuid,
  note        text check (char_length(note) <= 500),
  recorded_at timestamptz not null,                      -- phone clock
  updated_at  timestamptz not null default now(),        -- server clock: sync cursor
  deleted_at  timestamptz,                               -- soft delete
  unique (id, user_id),
  foreign key (session_id, user_id)  references public.sessions (id, user_id)  on delete cascade,
  foreign key (set_id, user_id)      references public.sets (id, user_id)      on delete cascade,
  foreign key (check_in_id, user_id) references public.check_ins (id, user_id) on delete cascade,
  check (context not in ('during_set','after_set')   or set_id is not null),
  check (context not in ('after_session','next_day') or session_id is not null),
  check (context <> 'check_in'                       or check_in_id is not null)
);

create index on public.pain_scores (user_id, updated_at);
create trigger set_updated_at before insert or update on public.pain_scores
  for each row execute function private.set_updated_at();

alter table public.pain_scores enable row level security;
revoke all on public.pain_scores from anon;
revoke delete, truncate, references, trigger on public.pain_scores from authenticated;

create policy "owner reads" on public.pain_scores
  for select to authenticated using (user_id = (select auth.uid()));
create policy "owner adds" on public.pain_scores
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "owner edits" on public.pain_scores
  for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
-- No delete policy: the app soft-deletes. Hard deletes happen only through
-- account deletion or the 30-day purge job.
```

**Tested 2026-12-01 in a throwaway run.** Postgres 16, with stand-ins for Supabase's `auth.users`, `auth.uid()`, roles and default grants. All ten tables built this way, plus `delete_my_account()`, passed 21 checks:
- Range, context and size checks reject bad rows.
- The server sets `updated_at` and ignores the phone's value.
- Owners can't hard-delete rows, edit append-only rows, or hand a row to someone else.
- Another user can't see, update or upsert over the owner's rows, or attach a child row to them.
- Upserts that update are refused on append-only tables, and insert-or-ignore re-pushes succeed.
- `anon` can't read rows or call the function.
- Deletion removes every row of that user and none of anyone else's.
- A deleted user's token can't write.

The run couldn't test Supabase's locked-down `auth` schema, because locally the function runs as a superuser. That's still open risk 1.

### 4. Access rules (RLS)

- **RLS is on for every table in `public`.** A pgTAP test fails CI if any table lacks it, and `supabase db advisors` reports the rest.
- **Owner-only:** select, insert and update policies all check `user_id = (select auth.uid())`. The `(select …)` wrapper is Supabase's recommended form, because Postgres then evaluates it once per query instead of once per row.
- **Append-only tables** (`consents`, `safety_screens`, `plan_adjustments`) have select and insert policies only, and `update` is revoked from `authenticated`.
- **No client deletes on any table.** Supabase grants every privilege on new tables to its API roles by default. We revoke `delete`, `truncate`, `references` and `trigger` from `authenticated`; `truncate` would skip RLS, even though the API can't send it. There are no delete policies. Rows are soft-deleted. Hard deletes happen only through account deletion and the purge job.
- **The `anon` role (no session) gets nothing.** Grants on tables and functions are revoked, not just blocked by RLS. Anonymous sign-ins use the `authenticated` role, and in v1 they get the same rights to their own rows as linked users. The `is_anonymous` claim in their token can tell them apart if that's ever needed.
- **Functions:**
  - Exactly one is callable through the API: `delete_my_account()` ([§7](#7-privacy-retention-and-deletion)). It's `security definer` with `set search_path = ''`, executable by `authenticated` only.
  - Helpers such as `set_updated_at` live in the unexposed `private` schema.
  - Any view is created `with (security_invoker = true)`, so RLS still applies.
- **Off:** Realtime is off for these tables, because sync pulls. No Storage buckets in v1. A user who owns Storage files can't be deleted until the files are removed, so adding Storage later changes the deletion design.
- **Founder access:** only through the Supabase dashboard, which bypasses RLS. MFA is on, the founder is the only org member, and user data is opened only to answer that user's own support request. There's no admin screen in the app.
- **Later, clinician shares:** a `shares` table (owner, clinician, scope, `expires_at`, `revoked_at`) and an extra `or exists (…)` clause on select policies. That needs its own ADR, and probably the HIPAA review in §7.

### 5. Keys and config

Supabase renamed its keys: **publishable** (`sb_publishable_…`) replaces anon, and **secret** (`sb_secret_…`) replaces service_role. Projects created since November 2025 get only the new ones.

| Value | Where it lives | Notes |
|---|---|---|
| `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `.env` locally (gitignored); names only in a committed `.env.example` (the `.gitignore` already allows it); EAS environment variables per build profile | Built into the app bundle, so public by design. Supabase documents it as safe in a mobile app, as long as RLS is on everywhere |
| Secret key | Supabase dashboard only | Never in the app, the repo, EAS or GitHub. Nothing in this design needs it |
| Apple and Google sign-in credentials | Supabase dashboard (Auth → Providers) | The Apple `.p8` key is already gitignored |
| SMTP credentials | Supabase dashboard | |
| Session tokens on the phone | iOS Keychain / Android Keystore, through `expo-secure-store` | The refresh token keeps working after the phone is lost. Supabase's quickstart stores it unencrypted (an `expo-sqlite` localStorage shim). Its "LargeSecureStore" pattern keeps an encryption key in SecureStore, because SecureStore holds only about 2 KB. **My pick:** LargeSecureStore. It needs a small AES library, which is the dependency ask in issue 5. The fallback is the quickstart's default |
| Local SQLite database | App sandbox, protected by the OS's disk encryption | SQLCipher would need a development build. Revisit if a threat model needs it |

**Projects:**
- **`painless-dev`** for development and Expo Go testing, with fake data only. It's on the **Free** plan, which pauses after a week without use and has no usable backups. Fine for a test project.
- **`painless-prod`** for real users. It moves to **Pro** (about $25/month, daily backups kept 7 days) before the first outside user.

The two are fully separate projects with separate keys. Prices were checked on 2026-12-01; re-check at signup.

### 6. Migrations and CI

```
supabase/
├── config.toml        # local stack config (supabase init)
├── migrations/        # timestamped SQL, one file per change, never edited after merge
├── seed.sql           # fake dev data only, never real data
├── tests/             # pgTAP: RLS, constraints, deletion
└── README.md          # runbook: pinned CLI version, link a project, push migrations, check drift
```

- **No `supabase/functions/`** (ADR 0001).
- **Rules for migrations:** create them with `supabase migration new <name>`. Each table's RLS policies, grants and pgTAP tests go in the same PR as the table. Fixes are new migrations, never edits to merged ones.
- **CLI v3 is local by default.** Commands that touch a hosted project need `--remote`, which keeps a slip from hitting production.
- **Generated types:** `supabase gen types typescript` (local) writes to the data layer, proposed as `src/data/database.types.ts`. CI fails if the committed file is stale, following Supabase's own CI example.
- **Proposed layout addition:** `src/data/` holds the Supabase client, the local SQLite schema, sync and the generated types. AGENTS.md's structure table gets a row for it, and one for `supabase/`.
- **CI** (changes `.github/`, so it waits for its own approved issue): a separate `database` job.
  - It installs a **pinned** Supabase CLI and starts local Postgres in Docker (`supabase db start`).
  - It applies every migration, then runs `supabase test db` (pgTAP), `supabase db lint` and `supabase db advisors`.
  - It checks the generated types are current.
  - It becomes a required check after its first green run.
- **Deploys** (my pick): after merging, the founder links each project and pushes the migrations with the CLI's `--remote` push. Dev goes first, then prod. `supabase/README.md` gives the exact commands for the pinned CLI version.
  - A schema diff against production must come back empty, which catches dashboard edits.
  - Automating deploys from GitHub Actions is supported. It needs three GitHub secrets, so it's a later decision.
- **What the pgTAP tests must cover:**
  1. Every `public` table has RLS on.
  2. User A can't select, insert, update or delete user B's rows, in every table.
  3. The `anon` role reads nothing and can't call `delete_my_account()`.
  4. Append-only tables reject update, and no table accepts a client delete.
  5. Check constraints reject out-of-range values (pain 11, RPE −0.3) and oversized text.
  6. Composite foreign keys reject a child pointing at another user's parent.
  7. `delete_my_account()` removes every row of that user and none of anyone else's.

  Supabase's RLS-testing guide and the community test helpers (`tests.create_supabase_user`, `tests.authenticate_as`) cover the setup. Using the helpers is the builder's call.
- **Sync** (in Jest, against a fake remote):
  - offline queueing
  - retry and backoff
  - parent-before-child order
  - idempotent re-push
  - soft deletes
  - the pull cursor overlap
  - changing owner when signing in on a phone with anonymous data

  I propose the same 90% coverage bar as `src/engine/`.

### 7. Privacy, retention and deletion

Not legal advice. A lawyer reviews the privacy policy and the regulatory stance before launch, as [synthesis §8.3](../research/competitive-synthesis.md) already recommends.

**Which rules apply, and what we do about each**
- **HIPAA does not apply now.** It covers health providers, insurers and their business associates, and PainLess is offered straight to consumers.
  - We don't set up Supabase's HIPAA option. It needs a signed BAA, the Team plan and a paid add-on: about $1k+/month in total.
  - We never claim HIPAA compliance.
  - **Revisit** if a clinic or insurer contracts with PainLess, or clinicians use it to treat patients.
- **The FTC Health Breach Notification Rule** (amended 2024) covers health apps outside HIPAA that can draw data from more than one source. A future Apple Health or wearable import would clearly qualify, and a manual-only app is arguable, so **we plan as if it applies**.
  - A breach includes an unauthorized disclosure, such as sending health data to an ad or analytics SDK.
  - Users must be told within 60 days, and the FTC too if 500 or more people are affected.
  - So no third-party SDK receives health data, and a short incident runbook is a follow-up.
- **Washington's My Health My Data Act** (in force 2024, no size threshold, private lawsuits possible) covers consumer health data, and pain scores very likely count. It requires:
  - opt-in consent before collecting, beyond what the requested service strictly needs;
  - separate consent before sharing;
  - a consumer-health privacy policy linked from the homepage;
  - rights to access and delete;
  - signed authorization before any sale.

  Nevada (SB 370) and Connecticut have similar rules. So we have:
  - a consent screen before the first pain entry, recorded in `consents`;
  - a health-data policy on a web page;
  - in-app export;
  - in-app deletion;
  - no sharing and no sale.
- **GDPR (EU/UK):** health data is a special category, which means explicit consent, a DPIA, transfer safeguards or EU hosting, and possibly an EU representative. **My pick: launch in the US App Store and Play Store only.** Revisit before any EU/UK launch.
- **App store privacy labels:** "Health & Fitness" data, linked to the user, not used for tracking.

**Supabase's side:** SOC 2 Type 2, AES-256 encryption at rest, TLS in transit. Sign the DPA in the dashboard. Pick a **US region** closest to the founder; it can't be changed later without moving the data.

**Retention (my picks)**

| Data | Kept | Then |
|---|---|---|
| A linked account's data | until the user deletes the account | cascades away |
| An anonymous account that never syncs again | 12 months after its last change | the account and its rows are deleted by a scheduled job (`pg_cron`). Supabase doesn't clean up anonymous users itself. If the phone comes back online later, the app starts a new anonymous account and re-uploads its local copy |
| Soft-deleted rows | 30 days, so phones that were offline still learn about the delete | hard-deleted by a scheduled job |
| Backups | Pro keeps daily backups for 7 days | deleted data drops out of backups after 7 days, and the privacy policy says so |

**Account deletion, inside the app, with no Edge Function:**
1. The app calls `delete_my_account()`, a `security definer` function that runs `delete from auth.users where id = auth.uid()`. Every table's `user_id` foreign key cascades, which removes all rows, and Supabase removes the user's sessions.
2. The issued access token stays valid until it expires (about an hour by default). The app therefore signs out and wipes its local database at once, then starts fresh with a new anonymous user. A token for a deleted user can't write, because `user_id` must reference an existing `auth.users` row.
3. Google Play also requires a web link where people can ask for deletion. A simple page with an email address is enough at launch. It goes with the privacy-policy pages, outside this app (follow-up).

**Two known gaps in deletion, and my picks for them**
- **Supabase doesn't document the database-function route.** Its official route is an admin call that needs the secret key on a server. The function is widely used, but after Supabase locked down the `auth` schema in April 2025 nobody has confirmed it still works.
  - **My pick:** issue 2 proves it with a pgTAP test against the pinned Supabase version before anything relies on it.
  - If it fails, deletion becomes a one-function Edge Function, and ADR 0001 gets a successor record.
- **Sign in with Apple token revocation.** Apple says apps "should" revoke a user's Apple tokens when the account is deleted. That needs our Apple private key, so it can't be done from the phone.
  - **My pick for launch:** accept the gap. After deletion, the app tells Apple users how to stop using their Apple ID with PainLess in iOS Settings.
  - **Revisit** if App Review objects. The fix is the same one-function Edge Function, doing deletion and revocation together.

**Export:** in the app, from the local copy, as JSON (or CSV) shared through the OS share sheet. No server code.

## Open risks

| Risk | What could go wrong | Caught by |
|---|---|---|
| `security definer` deletion blocked | No in-app deletion without an Edge Function | pgTAP test in issue 2, before any screen depends on it |
| Native ID-token linking | The "Save your progress" sheet has to use a browser flow | Spike at the start of issue 7 |
| Apple token revocation | App Review flags deletion | Review of the first TestFlight submission; fix is one Edge Function plus an ADR |
| Hand-written sync bugs | Lost or duplicated rows | Jest suite, airplane-mode test on a phone; fallback is PowerSync |
| Prices and plan limits drift | Costs differ from this doc | Founder re-checks the pricing page at signup |

## Follow-up implementation issues

In order. Each is one issue, one branch, one PR. **Ask first** marks the approvals each one carries.

| # | Title | What | Ask first |
|---|---|---|---|
| 1 | `chore(infra): create Supabase dev and prod projects` | Founder steps (below). Turn on anonymous sign-ins and Manual Linking; configure Apple, Google and email-code providers and SMTP; sign the DPA; `supabase init` → `supabase/` with `config.toml` and the `README.md` runbook (pinned CLI version); `.env.example` | picks the SMTP provider |
| 2 | `feat(app): add initial schema, RLS and pgTAP tests` | First migration: the tables in §3, policies and grants in §4, `private.set_updated_at`, `delete_my_account()` (proved first), generated types | schema |
| 3 | `ci: add database job` | Pinned CLI, local Postgres, migrations, pgTAP, `db lint`, `db advisors`, types drift check | `.github/` |
| 4 | `docs(claude): add supabase/ and src/data/ to AGENTS.md` | Structure rows; commands; the cloud-session note (Supabase hosts blocked, read docs from GitHub); new boundaries: "Ask first: schema or RLS changes"; "Never: the secret key in the app or repo; never edit a merged migration" | rules |
| 5 | `feat(app): add Supabase client and session storage` | `@supabase/supabase-js`, `expo-secure-store` with the LargeSecureStore adapter, client in `src/data/` | dependencies |
| 6 | `feat(app): add local SQLite store and sync` | `expo-sqlite` schema and migrations, outbox, push and pull, soft deletes, Jest tests | dependencies |
| 7 | `feat(app): add anonymous start and account linking` | Spike native ID-token linking first. Then silent anonymous sign-in, the "Save your progress" sheet (Apple, Google, email code), the existing-account case from §1, sign-out. Google needs an EAS development build | dependencies (`expo-apple-authentication`, `@react-native-google-signin/google-signin`); `eas` for the dev build |
| 8 | `feat(app): add account deletion and data export` | Profile actions, the RPC call, local wipe, Apple-ID instructions, export through the share sheet | |
| 9 | `chore(infra): add scheduled cleanup jobs` | `pg_cron`: purge soft-deleted rows after 30 days, delete anonymous accounts after 12 months without changes | retention values |
| 10 | `docs: privacy policy, health-data policy, consent copy, deletion page` | Plain-language consent screen text, policies, a web page for deletion requests, breach runbook. Needs legal review | legal review |

Issues 2 and 3 can run in parallel after 1. Issues 5 and 6 can run in parallel after 2. The engine job is independent of all of them, because it only sees plain objects.

## Steps only the founder does

1. Create a Supabase organisation with **MFA on**, then two projects in a US region: `painless-dev` (Free) and `painless-prod` (Pro before the first outside user).
2. Sign Supabase's DPA in the dashboard.
3. Apple Developer: a Services ID and key for Sign in with Apple. Google Cloud: OAuth client ids for web, iOS and Android. Paste both into Supabase.
4. Pick an email provider for sign-in codes and paste its SMTP settings into Supabase.
5. After each migration PR merges, push it to dev, check, then push to prod, following `supabase/README.md`.
6. Before launch: a lawyer reviews the policies and the regulatory stance.

## Verifying the design once built

- pgTAP suite green in CI (list in §6).
- Supabase's Security Advisor and Performance Advisor show no warnings for `painless-prod` before launch.
- Manual check on a phone in airplane mode: log a session with pain scores, kill the app, reconnect, and see the rows in the dev project. Then link Apple or Google and see the same user id.
- Delete the account in the app, then check in the dev project that no row with that user id remains.

## Left to the builder

Exact column names beyond those above, index tuning, enum-like value lists the engine job extends, the test-helper choice, batch sizes and backoff timings, the export file format, and where content and slugs live in `src/`.

## Sources (checked 2026-12-01)

Supabase's site is blocked from cloud sessions, so its docs were read from their source on GitHub (`github.com/supabase/supabase`, `apps/docs/content/guides/…`).
- Supabase: anonymous sign-ins (`auth/auth-anonymous.mdx`), Apple and Google sign-in (`auth/social-sign-in/`), passwordless email (`auth/auth-email-passwordless.mdx`), managing user data and deletion (`auth/managing-user-data.mdx`), API keys (`getting-started/api-keys.mdx`), backups (`platform/backups.mdx`), HIPAA (`security/hipaa-compliance.mdx`), Expo quickstart, RLS testing, managing environments; CLI v3 release notes (github.com/supabase/cli/releases/tag/v3.0.0); pricing (supabase.com/pricing, via search excerpts).
- Apple: App Review Guidelines 4.8 and 5.1.1(v) (developer.apple.com/app-store/review/guidelines); offering account deletion and TN3194 on revoking Sign in with Apple tokens.
- Google Play: account deletion requirements (support.google.com/googleplay/android-developer/answer/13327111, via search excerpt).
- FTC: Health Breach Notification Rule changes (ftc.gov, April 2024). Washington AG: My Health My Data Act (atg.wa.gov). HHS: health app developer scenarios (hhs.gov).
- Sync options: PowerSync docs and pricing, Legend-State v3 Supabase plugin, Expo's local-first guide, TinyBase and ElectricSQL docs; npm registry versions.
