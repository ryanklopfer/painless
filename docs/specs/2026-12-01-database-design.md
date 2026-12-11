# PainLess: database design on Supabase

> Status: **Accepted 2026-12-11** · Owner: the founder · Issue: [#5](https://github.com/ryanklopfer/painless/issues/5) · Decision record: [ADR 0005](../decisions/0005-supabase-database.md) (Accepted)
>
> The founder asked for a complete draft with my picks (2026-12-01), then approved the one-page summary below and the six product calls as written (2026-12-11). Picks are still marked **my pick** to show where each came from. Facts about Supabase, the app stores and the law were checked against the sources at the end on 2026-12-01.

## One-page summary

Approved by the founder as written on 2026-12-11. Later that day, with the founder's approval, rows 3 and 7 were reworded to match §3 and §7. The sections after it hold the detail.

**What this decides:** how PainLess stores workout and pain data. Building happens in follow-ups F1–F10 ([list](#follow-up-implementation-issues)).

| # | Question | Decision |
|---|---|---|
| 1 | Accounts | No sign-up wall: the app starts anonymously on first launch. After the first session, "Save your progress" adds Apple, Google or a 6-digit email code. The user id stays the same, so no data has to move. No passwords, no SMS ([§1](#1-accounts-and-sign-in)) |
| 2 | Offline | The phone keeps its own copy and syncs in the background, so logging works in a gym with no signal. No second company holds the health data ([§2](#2-offline-and-sync)) |
| 3 | Data model | 10 tables: profile, consents, safety screen, programs, sessions, exercises, sets, readiness check-ins, pain scores and plan changes with their reasons. Pain scores can be taken at a check-in, during a set, after a set, after a session, the next day or any time. The owner can correct a pain score. Plan changes are never overwritten, and each keeps a copy of the pain scores and readings behind it ([§3](#3-data-model)) |
| 4 | Who can see what | Only the owner can read or write their data, and the database enforces it. The database refuses health data until the user has consented. The founder sees user data only in the Supabase dashboard, to answer that user's support request ([§4](#4-access-rules-rls)) |
| 5 | Keys | The public key ships in the app. The secret key never leaves the Supabase dashboard, and nothing we build needs it ([§5](#5-keys-and-config)) |
| 6 | Database changes | SQL files in `supabase/` at the repo root, tested in CI on a local database. The founder pushes them from their own computer, to dev first and then to prod ([§6](#6-migrations-and-ci)) |
| 7 | Privacy | No HIPAA: it doesn't cover a consumer app, and setting it up costs about $1k+/month. Instead it's built for the FTC's health-breach rule and Washington's health-data law: consent first, export and deletion inside the app, and no third-party tool or SDK besides Supabase ever receives health data. US launch only ([§7](#7-privacy-retention-and-deletion)) |

**Six product calls** that the issue didn't ask about, approved as written:
1. Deleting a workout deletes its sets and pain scores. The plan changes it caused stay in the history.
2. Signing in on a phone that already has workouts merges the two histories. Choosing "Don't keep" discards the phone's workouts.
3. Consent is the first onboarding screen. Withdrawing it stops new recording, and existing data stays until the account is deleted.
4. Deleting an account takes one confirmation, with an offer to export first. It happens immediately, with no grace period.
5. The phone's copy is included in iCloud and Google backups, so a restored phone gets its history back.
6. Why a backend: data survives a lost phone, and sharing with a clinician can come later. This was my guess at the founder's reason.

**Cost and the founder's part:**
- **Cost:** two projects. `painless-dev` is free; `painless-prod` moves to Pro (about $25/month) before the first outside user.
- **Setup:** the founder creates the projects, sets up Apple and Google sign-in, picks an email sender and signs Supabase's data processing agreement.
- **Ongoing:** the founder pushes database changes, and a lawyer reviews the privacy policy before launch.

**Known risks** ([detail](#open-risks)):
- Deleting an account from inside the app relies on a method Supabase doesn't document. F3 tests it before anything depends on it.
- Apple asks apps to revoke Apple sign-in when an account is deleted, and the phone can't do that. App Review will decide whether it matters.

Either one could need one small Supabase server function, which would reopen ADR 0001 (no server code of ours).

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
  - Cloud sessions also have no Docker, so no local Supabase stack. They work against plain local Postgres, or CI, and read Supabase's docs from their GitHub source.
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
| 3 | Data model | (a) one wide table per screen · (b) **normalised tables, append-only event tables, reference content shipped in the app** | **(b)**, my pick | Plan changes become a history that is never overwritten. Each keeps a copy of the readings behind it, so correcting a pain score later can't rewrite why the plan changed. Exercise and program content is reviewed in PRs, not edited in a dashboard |
| 4 | Access rules | (a) **owner-only** · (b) owner plus clinician shares now | **(a)**, my pick | Nobody else reads the data in v1. Shares get their own ADR when there's a clinician to share with ([§4](#4-access-rules-rls)) |
| 5 | Keys | publishable key in app config · **secret key nowhere we control** | As the issue says | Supabase documents the publishable key as safe to ship in a mobile app, as long as RLS is on for every table. Nothing we build needs the secret key |
| 6 | Migrations | (a) **`supabase/` at the root, CLI migrations, local Postgres in CI, founder deploys** · (b) GitHub Actions deploys on merge · (c) Supabase's GitHub integration deploys | **(a)**, my pick | Keeps production credentials out of GitHub. Move to (b) once schema changes are frequent; Supabase documents it |
| 7 | Privacy | (a) HIPAA setup now (Team plan plus add-on, about $1k+/month) · (b) **no HIPAA, but build to the consumer health-data laws** | **(b)**, my pick ([§7](#7-privacy-retention-and-deletion)) | HIPAA doesn't reach a consumer app that isn't working for a clinic or insurer, but the FTC's rule and state health-data laws do |

**Product calls I made that the issue didn't ask about** (approved as written on 2026-12-11):

1. **Deleting a workout** deletes its exercises, sets and pain scores. The plan changes made from it stay in the plan history ([§3](#3-data-model)).
2. **Signing in to an existing account on a phone that already has workouts** merges the two histories:
   - The account's profile wins.
   - If both sides have an active program, the most recently used one stays active and the other is paused.
   - Choosing "Don't keep" discards the phone's workouts and its anonymous account ([§1](#1-accounts-and-sign-in)).
3. **Consent comes first in onboarding.** Nothing but the consent and the profile uploads until health-data consent is given, and the database itself refuses health rows without it.
   - Withdrawing consent stops new health data from being recorded, and offers export and account deletion.
   - Existing data stays until the user deletes their account. The lawyer confirms this ([§7](#7-privacy-retention-and-deletion)).
4. **Account deletion** is one confirmation sheet. It says what will be lost and offers an export first. Deletion is then immediate, with no grace period ([§7](#7-privacy-retention-and-deletion)).
5. **The phone's database is included in iCloud and Google backups.** A restored backup re-uploads its data under a new account ([§1](#1-accounts-and-sign-in)).
6. **The two reasons for a backend** given in Context (keep data across phones; share with a clinician later) are my assumption.

## Design

### 1. Accounts and sign-in

```mermaid
flowchart LR
  A["First launch"] --> B["Silent anonymous sign-in<br/>(user id created)"]
  B --> C["Consent, safety screen,<br/>calibration, first session"]
  C --> D{"'Save your progress'<br/>after session 1"}
  D -->|"Apple / Google / email code"| E["Same user id,<br/>now permanent"]
  D -->|"Not now"| F["Stays anonymous;<br/>asked again later"]
```

- **First launch:** the app calls `signInAnonymously()` in the background. If there's no signal, everything is stored locally and sync starts once a session exists. Local data doesn't need a user id.
- **Linking:** after the first completed session, a "Save your progress" sheet offers Sign in with Apple (iOS), Google, or an email code. Linking upgrades the anonymous user in place, so the user id and every row stay the same.
  - Email code: `updateUser({ email })`, then verify the code. For an anonymous user this most likely sends the "Change email address" email (verified as `type: 'email_change'`), not the sign-in email. So **both** templates include `{{ .Token }}`, and follow-up F7 tests both.
  - Apple or Google: `linkIdentity()`. This needs **Manual Linking** turned on in Supabase Auth.
  - After linking, the app calls `refreshSession()`, so the token stops saying `is_anonymous`.
- **Native sign-in sheets, not web redirects:** `expo-apple-authentication` and `@react-native-google-signin/google-signin`. For a fresh sign-in they pass an ID token to `signInWithIdToken`.
  - Linking with a native ID token is in supabase-js (`linkIdentity({ provider, token })`) but barely documented. Follow-up F7 proves it works before building the screen. The fallback is Supabase's browser-based linking flow.
- **Apple shares the user's name only on the first sign-in.** The app saves it to `profiles.display_name` then.
- **Anonymous users are told plainly** that deleting the app before saving progress loses their history.
- **The phone never sends `user_id`, or the profile's `id`.** The server fills both from the token (column defaults, checked by RLS). So moving local rows to a different user is simply re-queuing every local row and pushing again. The two cases below use this.
- **Signing in to an existing account on a phone that has anonymous data** (for example a new phone used before signing in). Linking fails here, because the identity already belongs to the other account. The app asks "Keep the workouts on this phone?".
  - **Keep:**
    1. The app saves the anonymous access token.
    2. It signs in to the existing account. If that fails or is cancelled, nothing has changed.
    3. It calls `delete_my_account()` with the saved anonymous token, through a one-off client.
    4. It re-queues **every** local row, not just the outbox, and pushes. Client-made ids are unique everywhere, so nothing collides.
  - **Merging:** the account's profile wins over the phone's. If both sides have an active program, the most recently used one stays active and the other is set to `paused`.
  - **Don't keep:** the app deletes the anonymous account (same steps 1–3), wipes the local database and pulls the account's data.
- **A lost anonymous session.** Anonymous users can't sign back in, so a lost session needs one recovery path. A session can be lost three ways:
  - the 12-month cleanup in §7;
  - the refresh token being revoked after a crash during a refresh;
  - an iCloud or Google backup restoring the local database onto a phone without the session.

  If a refresh fails for an anonymous user, the app signs in anonymously again, re-queues every local row and pushes. The old anonymous account, if it still exists, is cleaned up by the §7 job. **My pick:** the local database is included in OS backups, because restoring someone's history is worth more than the orphaned server copy this leaves behind.
- **Abuse:** anyone with the app can create anonymous users and write rows into their own account.
  - Supabase "strongly recommends" CAPTCHA for anonymous sign-ins. Its default limit is 30 anonymous sign-ins per hour per IP. Size caps (§3) limit each row, not the number of rows.
  - **My pick for launch:**
    - keep the IP limit;
    - keep Supabase's spend cap on (the Pro default), so abuse hits a quota instead of a bill;
    - set an alert on database size;
    - have a nightly job list users who added more than a set number of rows that day.
  - **If abuse shows up:** add CAPTCHA (Turnstile) and a per-user daily insert limit enforced by a trigger. CAPTCHA in a native app needs a web view, which adds friction at first launch.
- **Email codes need our own email sender (SMTP) in production.** Supabase's built-in sender only reaches the project's team, at about 2 emails an hour.
  - The sign-in and change-email templates both include `{{ .Token }}`, so users get a code rather than a link.
  - Picking the provider is part of follow-up F2. It only ever sees email addresses.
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
- **Push:** batched upserts through the Supabase client, parents before children: consents → profile → safety screens → programs → sessions → session exercises → sets → check-ins → pain scores → plan adjustments.
  - Until a granted health-data consent exists, only consents and the profile are pushed. The database refuses the rest anyway (§4).
  - Append-only tables use insert-or-ignore. Their re-pushes then succeed, while a normal upsert (insert-or-update) would be refused.
  - A batch is all-or-nothing, and the error doesn't say which row failed. On a non-network error, the batch is split down to single rows. A row that fails with a constraint error (`23xxx`) or an RLS error (`42501`) is set aside and flagged, so it can't block the queue.
  - Network and server errors retry with backoff.
- **Pull:** for each table, page through rows in `(updated_at, id)` order, after the last cursor.
  - **The cursor is the `(updated_at, id)` of the last row received**, never the phone clock. Paging on both columns matters, because every row in one bulk upsert shares the same `updated_at`.
  - **Each pull starts 60 seconds before the cursor.** That must be longer than the API role's statement timeout, so rows committed by a slow transaction with an earlier `updated_at` are still picked up. The builder confirms the timeout and keeps the overlap above it. Rows already held are upserted again, which is harmless.
  - **Local wins until pushed:** rows still waiting in the outbox aren't overwritten.
  - **After more than 30 days without a pull** (the purge window), the app does a full resync. It pulls everything and drops local synced rows the server no longer has, so deletes it missed can't come back.
- **Conflicts:** last write to reach the server wins. With one person and mostly append-only data, the only real case is editing the same row on two phones while both are offline. That's acceptable.
- **Deletes:** soft deletes (`deleted_at`) that sync like edits. The server hard-deletes them after 30 days ([§7](#7-privacy-retention-and-deletion)).
  - **The server stamps `deleted_at`** with its own clock, so a wrong phone clock can't speed up or block the purge.
  - **Deleting a parent soft-deletes its children**, both locally and through a server trigger, so every phone hears about the children too:
    - program → its sessions;
    - session → its exercises and pain scores;
    - exercise → its sets;
    - set → its pain scores;
    - check-in → its pain scores.
  - **Plan history is never deleted this way.** When the purge removes a session or program, the `plan_adjustments` rows that pointed at it keep their place, with that link set to null.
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
| `user_id` | `uuid`, default `auth.uid()`, FK `auth.users` on delete cascade | server (the phone never sends it) | owner; RLS checks it; account deletion cascades from it |
| `recorded_at` | `timestamptz` | phone | when it happened, by the phone's clock |
| `updated_at` | `timestamptz`, trigger on every write | server | sync cursor |
| `deleted_at` | `timestamptz` null | phone asks, server stamps the time | soft delete (not on append-only tables, which are never edited) |

Each table also gets:
- an index on `(user_id, updated_at, id)` for the pull cursor;
- a `unique (id, user_id)`, so child rows can use **composite foreign keys** `(parent_id, user_id)`. A row can then only point at a parent owned by the same person. A plain foreign key would skip RLS and let a guessed id link to someone else's row;
- an index on every composite foreign key's columns, so deletes and cascades don't scan whole tables. Supabase's Performance Advisor flags missing ones.

**Tables**

| Table | One row per | Key columns (beyond the common ones) | Writes |
|---|---|---|---|
| `profiles` | user. Created on the phone at first launch; the server fills `id` and `user_id` from the token, with `check (id = user_id)` | `display_name` null, `units` (`kg`/`lb`), `timezone`, `onboarded_at` | owner edits |
| `consents` | consent given or withdrawn | `kind` (`terms`, `privacy`, `health_data`), `policy_version`, `granted` bool | append-only |
| `safety_screens` | completed red-flag screen | `screen_version`, `answers` jsonb, `outcome` (`clear`, `see_clinician`) | append-only |
| `programs` | program a user follows | `template_slug`, `status` (`active`, `paused`, `completed`, `stopped`), `started_on` date, `days_per_week` | owner edits |
| `sessions` | planned or done workout | `program_id` null (null = ad-hoc "Log workout"), `week`, `day`, `scheduled_on` date, `status` (`planned`, `in_progress`, `completed`, `skipped`), `started_at`, `completed_at` | owner edits |
| `session_exercises` | exercise in a session, with its prescription | `session_id`, `exercise_slug`, `position`, `target_sets`, `target_reps`, `target_load_kg`, `target_rpe`, `target_seconds` (targets null when not used) | owner edits |
| `sets` | performed set | `session_exercise_id`, `set_number`, `reps`, `load_kg numeric(6,2)`, `seconds`, `rpe numeric(3,1)` 0–10 | owner edits |
| `check_ins` | daily readiness check-in | `local_date`, `sleep`, `energy`, `stress`, `soreness` (1–5 each), `readiness_score` 0–100, `engine_version` | owner edits |
| `pain_scores` | one pain reading | `context`, `score` 0–10, `body_region` slug null, `session_id`, `set_id`, `check_in_id` (each null unless it applies), `note` | owner edits (undo matters) |
| `plan_adjustments` | engine or user decision that changes the plan | `program_id` null (ad-hoc sessions have none), `session_id` null, `kind` (`progress`, `hold`, `regress`, `deload`, `flare`, `swap`, `skip`), `scope` (`exercise`, `session`, `week`, `program`), `exercise_slug` (required when scope is `exercise`), `change` jsonb (before/after, e.g. `{"load_kg":[40,36]}`), `reason_code`, `reason_text` (the one line the user sees), `inputs` jsonb (the readings the engine used, copied), `engine_version`, `decided_by` (`engine`, `user`), `supersedes_id` null (composite self-reference) | append-only |

```mermaid
erDiagram
  auth_users ||--|| profiles : ""
  auth_users ||--o{ programs : ""
  programs ||--o{ sessions : ""
  sessions ||--o{ session_exercises : ""
  session_exercises ||--o{ sets : ""
  sets ||--o{ pain_scores : "during / after set"
  sessions ||--o{ pain_scores : "after session / next day"
  check_ins ||--o{ pain_scores : "check-in"
  programs ||--o{ plan_adjustments : ""
  sessions ||--o{ plan_adjustments : ""
  plan_adjustments ||--o| plan_adjustments : "supersedes"
  auth_users ||--o{ check_ins : ""
  auth_users ||--o{ consents : ""
  auth_users ||--o{ safety_screens : ""
```

Every table also has `user_id` pointing at `auth.users`, so account deletion cascades to everything.

**Rules the schema enforces**
- **Pain context:** `context` is one of `check_in`, `during_set`, `after_set`, `after_session`, `next_day`, `ad_hoc`.
  - It decides exactly which link is set: `set_id` for the two set contexts, `session_id` for `after_session` and `next_day`, and `check_in_id` for `check_in`. The other two links must be null, so a row can't name a set from one session and a different session.
  - `ad_hoc` may name a session, for a flare during a workout.
  - The "24 h later" score is a new row with context `next_day`, linked to the session.
- **Plan changes are self-describing:** scope `exercise` requires `exercise_slug`.
- **Deleting a workout** removes its exercises, sets and pain scores (my pick), through the soft-delete spread in §2. Plan changes made from it stay in the history.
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
  check (case context  -- exactly the link the context needs
    when 'during_set'    then set_id is not null and session_id is null and check_in_id is null
    when 'after_set'     then set_id is not null and session_id is null and check_in_id is null
    when 'after_session' then session_id is not null and set_id is null and check_in_id is null
    when 'next_day'      then session_id is not null and set_id is null and check_in_id is null
    when 'check_in'      then check_in_id is not null and set_id is null and session_id is null
    when 'ad_hoc'        then set_id is null and check_in_id is null   -- may name a session
  end)
);

create index on public.pain_scores (user_id, updated_at, id);   -- pull cursor
create index on public.pain_scores (session_id, user_id);        -- one per composite FK
create index on public.pain_scores (set_id, user_id);
create index on public.pain_scores (check_in_id, user_id);
-- private.stamp_row(): sets updated_at = now(), and deleted_at = now() when it goes from null to set
create trigger stamp_row before insert or update on public.pain_scores
  for each row execute function private.stamp_row();

alter table public.pain_scores enable row level security;
revoke all on public.pain_scores from anon, authenticated;     -- undo Supabase's default grants
grant select, insert, update on public.pain_scores to authenticated;

create policy "owner reads" on public.pain_scores
  for select to authenticated using (user_id = (select auth.uid()));
create policy "owner adds after consent" on public.pain_scores
  for insert to authenticated
  with check (user_id = (select auth.uid()) and (select private.has_health_consent()));
create policy "owner edits" on public.pain_scores
  for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
-- No delete policy: the app soft-deletes. Hard deletes happen only through
-- account deletion or the 30-day purge job.
```

**Tested 2026-12-01 in a throwaway run.** Postgres 16, with stand-ins for Supabase's `auth.users`, `auth.uid()`, roles and default grants. All ten tables were built this way, together with:
- the consent gate;
- the soft-delete spread;
- the set-null links on `plan_adjustments`;
- `delete_my_account()`.

They passed 30 checks:
- **Bad rows:** range, context, link and size checks reject them.
- **Server clock:** the server sets `updated_at` and `deleted_at` and ignores the phone's values.
- **Owners:** can't hard-delete rows, edit append-only rows, or hand a row to someone else.
- **Other users:** can't see the owner's rows, update or upsert over them, or attach a child row to them.
- **Consent gate:** no health rows before consent or after it's withdrawn.
- **Deletes spread:** deleting a session soft-deletes its exercises, sets and pain scores.
- **Purge:** removes those and keeps plan history with the link set to null.
- **Append-only tables:** refuse updates; insert-or-ignore re-pushes succeed.
- **`anon`:** can't read rows or call the function.
- **Account deletion:** removes every row of that user and none of anyone else's, and the deleted user's token can't write afterwards.

The run couldn't test Supabase's locked-down `auth` schema, because locally the function runs as a superuser. That's still open risk 1.

### 4. Access rules (RLS)

- **RLS is on for every table in `public`.** A pgTAP test fails CI if any table lacks it, and `supabase db advisors` reports the rest.
- **Owner-only:** select, insert and update policies all check `user_id = (select auth.uid())`. The `(select …)` wrapper is Supabase's recommended form, because Postgres then evaluates it once per query instead of once per row.
- **Exact grants.** Supabase grants every privilege on new tables to its API roles by default, including `truncate`, which skips RLS. So each table starts with `revoke all … from anon, authenticated`, then grants `authenticated` exactly what it needs:
  - `select, insert, update` on editable tables;
  - `select, insert` on the append-only ones (`consents`, `safety_screens`, `plan_adjustments`).
- **No client deletes on any table,** and no delete policies. Rows are soft-deleted. Hard deletes happen only through account deletion and the purge job.
- **Consent gate:** the insert policy on every table except `profiles` and `consents` also requires `private.has_health_consent()`. That's a `security definer` function returning whether the user's latest `health_data` consent row is granted. Before consent, or after withdrawing it, the database refuses new health rows, whatever the app does.
- **The `anon` role (no session) gets nothing,** on tables or functions. Anonymous sign-ins use the `authenticated` role, and in v1 they get the same rights to their own rows as linked users. The `is_anonymous` claim in their token can tell them apart if that's ever needed.
- **Functions:**
  - Exactly one is callable through the API: `delete_my_account()` ([§7](#7-privacy-retention-and-deletion)). It's `security definer` with `set search_path = ''`. Postgres grants execute on new functions to `public`, and Supabase also grants it to `anon`, so we `revoke execute … from public, anon` and grant it to `authenticated` only.
  - Helpers live in the unexposed `private` schema: `stamp_row`, the soft-delete spread trigger and `has_health_consent`. `authenticated` gets usage on `private` and execute on `has_health_consent` only, because the policies call it as that role. The API doesn't expose the schema.
  - Any view is created `with (security_invoker = true)`, so RLS still applies.
- **Off:** Realtime is off for these tables, because sync pulls. No Storage buckets in v1. A user who owns Storage files can't be deleted until the files are removed, so adding Storage later changes the deletion design.
- **Founder access:** only through the Supabase dashboard, which bypasses RLS. MFA is on, the founder is the only org member, and user data is opened only to answer that user's own support request. There's no admin screen in the app.
- **Later, clinician shares:** a `shares` table (owner, clinician, scope, `expires_at`, `revoked_at`) and an extra `or exists (…)` clause on select policies. That needs its own ADR, and probably the HIPAA review in §7.

### 5. Keys and config

Supabase renamed its keys: **publishable** (`sb_publishable_…`) replaces anon, and **secret** (`sb_secret_…`) replaces service_role. Projects created since November 2025 get only the new ones.

| Value | Where it lives | Notes |
|---|---|---|
| `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `.env` locally (gitignored); names only in a committed `.env.example`; EAS environment variables per build profile. The `.gitignore` ignores `.env` and `.env.*` but allows `.env.example` | Built into the app bundle, so public by design. Supabase documents it as safe in a mobile app, as long as RLS is on everywhere |
| Secret key | Supabase dashboard only | Never in the app, the repo, EAS or GitHub. Nothing in this design needs it |
| Apple and Google sign-in credentials | Supabase dashboard (Auth → Providers) | The `.gitignore` also ignores `*.p8` key files |
| SMTP credentials | Supabase dashboard | |
| Session tokens on the phone | iOS Keychain / Android Keystore, through `expo-secure-store` | The refresh token keeps working after the phone is lost. Supabase's quickstart stores it unencrypted (an `expo-sqlite` localStorage shim). Its "LargeSecureStore" pattern keeps an encryption key in SecureStore, because SecureStore holds only about 2 KB. **My pick:** LargeSecureStore. It needs a small AES library, which is the dependency ask in F5. The fallback is the quickstart's default |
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
- **Generated types:** `supabase gen types typescript` (local) writes to the data layer, as `src/data/database.types.ts`. CI fails if the committed file is stale, following Supabase's own CI example.
- **Layout addition:** `src/data/` holds the Supabase client, the local SQLite schema, sync and the generated types. F1 adds a row for it to AGENTS.md's structure table, and one for `supabase/`.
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
  5. Check constraints reject out-of-range values (pain 11, RPE −0.3), mismatched pain links and oversized text.
  6. Composite foreign keys reject a child pointing at another user's parent.
  7. No health row is accepted before consent or after withdrawal.
  8. The server stamps `updated_at` and `deleted_at`, and a soft delete spreads to children.
  9. The purge keeps `plan_adjustments` with the link set to null.
  10. `delete_my_account()` removes every row of that user and none of anyone else's.

  The throwaway run under §3 exercised each of the ten, on some tables rather than every one. Follow-up F3 turns them into the real suite, covering every table.

  Supabase's RLS-testing guide and the community test helpers (`tests.create_supabase_user`, `tests.authenticate_as`) cover the setup. Using the helpers is the builder's call.
- **Sync** (in Jest, against a fake remote):
  - offline queueing
  - retry and backoff
  - splitting a failed batch down to single rows
  - parent-before-child order
  - no health rows pushed before consent
  - idempotent re-push
  - soft deletes, including the spread to children
  - paging when a page boundary falls inside a batch with the same `updated_at`
  - the 60-second overlap
  - full resync after 30 days offline
  - the existing-account merge and the lost-anonymous-session path

  Sync gets the same 90% coverage bar as `src/engine/`.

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
  - a consent screen first in onboarding, recorded in `consents` and enforced by the database (§4);
  - a health-data policy on a web page;
  - in-app export;
  - in-app deletion;
  - no sharing and no sale.

  **Withdrawing consent (my pick):** the app stops recording health data, and the database refuses new rows. The app explains that PainLess can't adapt without that data, and offers export and account deletion. Existing data stays until the user deletes their account. The lawyer confirms this is enough.
- **GDPR (EU/UK):** health data is a special category, which means explicit consent, a DPIA, transfer safeguards or EU hosting, and possibly an EU representative. **My pick: launch in the US App Store and Play Store only.** Revisit before any EU/UK launch.
- **App store privacy labels:** "Health & Fitness" data, linked to the user, not used for tracking.

**Supabase's side:** SOC 2 Type 2, AES-256 encryption at rest, TLS in transit. Sign the DPA in the dashboard. Pick a **US region** closest to the founder; it can't be changed later without moving the data.

**Retention (my picks)**

| Data | Kept | Then |
|---|---|---|
| A linked account's data | until the user deletes the account | cascades away |
| An anonymous account that never syncs again | 12 months after the latest `updated_at` across its rows. An anonymous account with no rows at all: 30 days after it was created | the account and its rows are deleted by a scheduled job (`pg_cron`). Supabase doesn't clean up anonymous users itself. If the phone comes back online later, the lost-session path in §1 starts a new anonymous account and re-uploads the local copy |
| Soft-deleted rows | 30 days, so phones that were offline still learn about the delete | hard-deleted by a scheduled job |
| Backups | Pro keeps daily backups for 7 days | deleted data drops out of backups after 7 days, and the privacy policy says so |

**Account deletion, inside the app, with no Edge Function.** One confirmation sheet says what will be lost and offers an export first. Deletion is then immediate, with no grace period (my pick):
1. The app calls `delete_my_account()`, a `security definer` function that runs `delete from auth.users where id = auth.uid()`. Every table's `user_id` foreign key cascades, which removes all rows, and Supabase removes the user's sessions.
2. The issued access token stays valid until it expires (about an hour by default). The app therefore signs out and wipes its local database at once, then starts fresh with a new anonymous user. A token for a deleted user can't write, because `user_id` must reference an existing `auth.users` row.
3. Google Play also requires a web link where people can ask for deletion. A simple page with an email address is enough at launch. It goes with the privacy-policy pages, outside this app (follow-up).

**Two known gaps in deletion, and my picks for them**
- **Supabase doesn't document the database-function route.** Its official route is an admin call that needs the secret key on a server. The function is widely used, but after Supabase locked down the `auth` schema in April 2025 nobody has confirmed it still works.
  - **My pick:** follow-up F3 proves it with a pgTAP test against the pinned Supabase version before anything relies on it.
  - If it fails, deletion becomes a one-function Edge Function, and ADR 0001 gets a successor record.
- **Sign in with Apple token revocation.** Apple says apps "should" revoke a user's Apple tokens when the account is deleted. That needs our Apple private key, so it can't be done from the phone.
  - **My pick for launch:** accept the gap. After deletion, the app tells Apple users how to stop using their Apple ID with PainLess in iOS Settings.
  - **Revisit** if App Review objects. The fix is the same one-function Edge Function, doing deletion and revocation together.

**Export:** in the app, from the local copy, as JSON (or CSV) shared through the OS share sheet. No server code.

## Open risks

| Risk | What could go wrong | Caught by |
|---|---|---|
| `security definer` deletion blocked | No in-app deletion without an Edge Function | pgTAP test in F3, before any screen depends on it |
| Native ID-token linking | The "Save your progress" sheet has to use a browser flow | Spike at the start of F7 |
| Apple token revocation | App Review flags deletion | Review of the first TestFlight submission; fix is one Edge Function plus an ADR |
| Hand-written sync bugs | Lost or duplicated rows | Jest suite, airplane-mode test on a phone; fallback is PowerSync |
| Prices and plan limits drift | Costs differ from this doc | Founder re-checks the pricing page at signup |

## Follow-up implementation issues

Numbered F1–F10 here so they aren't confused with GitHub issue numbers. Each is a GitHub issue (opened 2026-12-11, linked below) and becomes one branch and one PR. **Ask first** marks the approvals each one carries.
- **Nothing on `main` blocks them any more:** PR #4 (merged 2026-12-01) added `package.json`, the CI workflow and the `.gitignore`. The order below still applies.
- **F1 adds a `db` commit scope** to AGENTS.md, so the later titles follow the rules.
- **The cloud-session notes** (Supabase hosts blocked, testing SQL with the sandbox's Postgres) go in `CLAUDE.md` through [PR #8](https://github.com/ryanklopfer/painless/pull/8), not through F1.

| # | Title | What | Ask first |
|---|---|---|---|
| F1 ([#12](https://github.com/ryanklopfer/painless/issues/12)) | `docs(claude): add supabase/, src/data/ and the db scope to AGENTS.md` | Structure rows; commands; new boundaries: "Ask first: schema or RLS changes"; "Never: the secret key in the app or repo; never edit a merged migration" | rules |
| F2 ([#13](https://github.com/ryanklopfer/painless/issues/13)) | `chore(db): create Supabase dev and prod projects` | Founder steps (below). Turn on anonymous sign-ins and Manual Linking; configure Apple, Google and email-code providers, SMTP and both email templates; sign the DPA; spend cap and a database-size alert; `supabase init` → `supabase/` with `config.toml` and the `README.md` runbook (pinned CLI version); `.env.example` | picks the SMTP provider |
| F3 ([#14](https://github.com/ryanklopfer/painless/issues/14)) | `feat(db): add initial schema, RLS and pgTAP tests` | First migration: the tables in §3, policies and grants in §4, the `private` helpers (`stamp_row`, soft-delete spread, `has_health_consent`), `delete_my_account()` (proved first), generated types, the §6 pgTAP list | schema |
| F4 ([#15](https://github.com/ryanklopfer/painless/issues/15)) | `ci(db): add database job` | Pinned CLI, local Postgres, migrations, pgTAP, `db lint`, `db advisors`, types drift check | `.github/` |
| F5 ([#16](https://github.com/ryanklopfer/painless/issues/16)) | `feat(app): add Supabase client and session storage` | `@supabase/supabase-js`, `expo-secure-store` with the LargeSecureStore adapter, client in `src/data/` | dependencies |
| F6 ([#17](https://github.com/ryanklopfer/painless/issues/17)) | `feat(app): add local SQLite store and sync` | `expo-sqlite` schema and migrations, outbox, push (batch splitting, consent gating) and pull (`(updated_at, id)` cursor, overlap, 30-day full resync), soft deletes, Jest tests | dependencies |
| F7 ([#18](https://github.com/ryanklopfer/painless/issues/18)) | `feat(app): add anonymous start and account linking` | Spike native ID-token linking first. Then silent anonymous sign-in, the consent screen first in onboarding (writes the `consents` row; placeholder copy until F10's text lands), the "Save your progress" sheet (Apple, Google, email code, with both email templates tested), the existing-account merge, the lost-session path, sign-out. Google needs an EAS development build | dependencies (`expo-apple-authentication`, `@react-native-google-signin/google-signin`); `eas` for the dev build |
| F8 ([#19](https://github.com/ryanklopfer/painless/issues/19)) | `feat(app): add account deletion and data export` | Confirmation sheet, the RPC call, local wipe, Apple-ID instructions, export through the share sheet; withdrawing consent (stops recording, offers export and deletion) | |
| F9 ([#20](https://github.com/ryanklopfer/painless/issues/20)) | `chore(db): add scheduled cleanup jobs` | `pg_cron`: purge soft-deleted rows after 30 days; delete anonymous accounts 12 months after their latest row change (30 days if they have no rows); nightly report of unusually busy users | retention values |
| F10 ([#21](https://github.com/ryanklopfer/painless/issues/21)) | `docs(docs): add privacy policy, health-data policy, consent copy and deletion page` | Plain-language consent screen text, policies, a web page for deletion requests, breach runbook. Needs legal review | legal review |

F1 and F2 can run in parallel. F4 comes after F2, and F3 after F4: cloud sessions have no Docker, so F3's Supabase-specific checks (proving `delete_my_account()`, `db lint`, `db advisors`, the generated types) run in F4's CI job or on the founder's computer. F5 and F6 can run in parallel after F3. F7 comes after F5 and F6, and F8 after F7, because deletion starts a fresh anonymous user. F9 comes after F3. F10 can start any time and must be done before launch. The engine job is independent of all of them, because it only sees plain objects.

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
