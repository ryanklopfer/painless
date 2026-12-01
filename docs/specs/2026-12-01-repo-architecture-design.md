# PainLess — GitHub repository architecture (design)

> Status: approved 2026-12-01 · Owner: the founder · Implemented by: PR 1 (repo plumbing) and PR 2 (app scaffold + CI)

## Context
PainLess (auto-regulating therapeutic strength-training app; Expo SDK 58 + Expo Router already chosen) has no app code yet. Before writing any, the user wants the GitHub repo set up so **one founder plus many parallel Claude sessions** can build safely: every job is obvious, agents don't collide, nothing reaches `main` without passing checks, and code/clinical rules stay private.

Today the repo is public, has no `main` (default branch is the old session branch `claude/nifty-davinci-qzuhnk`), no rules, no CI, and no agent rules file. It holds `docs/research/`, `docs/reference/walkthrough/`, `.claude/settings.json` (Expo plugin from `expo/skills`) and `.claude/skills/verify/SKILL.md`. The StickerSmash tutorial is parked on `sandbox/stickersmash`.

## Goals, non-goals, anti-goals
**Goals**
- A real `main`, protected by a GitHub ruleset.
- One folder layout every agent follows (Expo's default + `src/engine/`).
- One agent rules file (`AGENTS.md`, imported by `CLAUDE.md`) covering commands, testing, structure, style, git, boundaries.
- CI that gates every PR on typecheck, lint, format, tests, expo-doctor and a web bundle smoke test, in under ~5 min.
- Issue → branch → PR → squash-merge flow with templates.

**Non-goals (this job)**: product screens, theme tokens, autoregulation rules, EAS builds/updates/store submission, backend, web site, monorepo.

**Anti-goals**: rules so strict the solo founder can't merge; CI slow or flaky enough that agents learn to ignore it; secrets, signing keys or `.env` files in git.

## Constraints
- Private repo on **GitHub Pro** (user upgrades; rulesets on private repos need Pro). 3,000 Actions min/month.
- Claude sessions push and open PRs **as `ryanklopfer`** (PRs #1, #2), and GitHub never lets an author approve their own PR, so **0 required approvals**. Branch names from the harness are `claude/<words>-<id>`.
- Cloud sessions can't reach `api.expo.dev`: no `eas` commands here; use `EXPO_OFFLINE=1` with the Expo CLI (see `.claude/skills/verify/SKILL.md`).
- Versions from the SDK 58 template: `expo ~58.1.0`, `react-native 0.88.1`, `react 19.3.0`, `typescript ~6.0.3`. Node 22 (container has v22.23.5), npm 10.
- User preferences: ask before adding dependencies or changing CI; never commit secrets; never remove a failing test.

## Approaches (picked by the user)
| Decision | Options weighed | Picked | Why |
|---|---|---|---|
| Layout | single app at root · monorepo (`apps/` + `packages/`) | **Single app at root** | Year one holds only the phone app; a monorepo adds setup and CI cost for nothing |
| Visibility | private + Pro · private free · public | **Private + Pro** | Hides code, research and clinical rules while keeping an enforceable `main` |
| CI | A: GitHub Actions checks + EAS Workflows builds · B: all Actions · C: all EAS | **A** | Fast, free PR gate on GitHub; Expo keeps signing keys and does builds. Only the Actions half is built now |
| Branching | trunk-based + squash · gitflow (`develop`) | **Trunk-based** (my call) | A second long-lived branch only adds conflicts between parallel agents |
| Who merges | only the user · agents merge low-risk · agents merge when green | **Only the user** | Agents stop at a green PR; the user's merge click is the human review, incl. pain/progression rules |
| Going private | user does Pro + visibility · Claude flips via API | **User does both** | Billing and visibility stay in the user's hands |
| Job intake | user starts each session from an issue · agents pick issues | **User starts from an issue** | One conversation per job; no claiming rules needed |

## Design

### 1. Repo layout
```
painless/
├── AGENTS.md                 # the agents' spec (section 6)
├── CLAUDE.md                 # "@AGENTS.md" + Claude-only notes
├── README.md                 # what PainLess is, quickstart, links
├── .nvmrc                    # 22
├── .claude/                  # existing: settings.json, skills/verify
├── .github/
│   ├── workflows/ci.yml
│   ├── pull_request_template.md
│   ├── ISSUE_TEMPLATE/{task.yml,bug.yml,config.yml}
│   └── dependabot.yml
├── assets/                   # icons, splash, mascot, fonts
├── docs/
│   ├── research/  reference/ # existing, unchanged
│   ├── specs/                # PRD + design docs (this doc lands here)
│   └── decisions/            # short ADRs: README + 0001–0003
├── scripts/
├── src/
│   ├── app/                  # Expo Router routes ONLY
│   ├── screens/              # screen bodies routes render
│   ├── components/           # shared UI, kebab-case, one named export each
│   ├── engine/               # autoregulation rules: pure TypeScript, no React/RN imports
│   ├── hooks/  utils/
│   ├── constants.ts
│   └── theme.ts              # design-system tokens (filled when a theme is picked)
├── app.json  eas.json(later)  package.json  tsconfig.json
├── eslint.config.js  .prettierrc
```
`src/engine/` is the one addition to the Expo skeleton: the pain/effort rules are the product's core and safety-relevant, so they stay UI-free, exhaustively unit-tested, and reviewable in one folder. No `src/server/`, no `src/app/api/`.

### 2. Branches, merging, ruleset
- **Rename** `claude/nifty-davinci-qzuhnk` → `main` (`POST repos/ryanklopfer/painless/branches/{branch}/rename`); GitHub keeps history, redirects links, retargets PRs.
- **Repo settings**: squash merge only (title = PR title, body = PR body); delete head branch on merge; merge commits and rebase off.
- **Ruleset `protect-main`** (target: default branch, no bypass actors): require a PR (0 approvals, require conversation resolution); require status check `checks` with branch up to date; require linear history; block force pushes and deletion.
- **Branch names**: `claude/*` (harness-assigned) or `<type>/<short-desc>` for humans (`feat/check-in-flow`).
- **Unit of work**: the user opens each session with an issue link → one branch → one PR (`Closes #N`) → one Claude conversation. If a session starts without an issue, the agent works from the user's message and offers to open an issue for it. No claim labels.
- **Merging**: agents open a ready (non-draft) PR once `npm run check` passes, then stop and report. Only the user merges. Auto-merge stays off.
- **Cleanup**: delete merged `claude/awesome-mccarthy-sm9tgh` (ask first). Keep `sandbox/stickersmash`.

### 3. Commits, PRs, issues
- **Conventional Commits**, as the history already uses: `type(scope): summary`. Types: `feat fix docs chore test refactor ci`. Scopes: `app engine ui docs research claude ci deps`. The squash commit takes the PR title, so PR titles follow it.
- **PR template**: What & why · Linked issue · How it was verified (commands run; screenshot for UI) · Checklist (tests added/updated, `npm run check` passes, no secrets, `clinical-review` label if `src/engine/` or Learn content changed).
- **Issue forms**: *Task* (goal, acceptance criteria, files in scope, out of scope) and *Bug* (steps, expected, actual). Blank issues off.
- **Labels**: `area:engine area:ui area:docs area:infra`, `type:feature type:bug type:chore`, `clinical-review`.
- **No CODEOWNERS yet**: with 0 required approvals and one person it does nothing; add when a collaborator or clinician joins.

### 4. CI — the GitHub Actions half of approach A
`.github/workflows/ci.yml`, job id `checks`:
- Triggers: `pull_request` to `main`, `push` to `main`. `concurrency` per ref, cancel in progress. `permissions: contents: read`.
- `ubuntu-latest`; `actions/setup-node` with `node-version-file: .nvmrc` and npm cache; `npm ci`.
- Steps: `npm run typecheck` → `npm run lint` → `npm run format:check` → `npm test -- --ci` → `npx expo-doctor` → `npx expo export --platform web --output-dir /tmp/web` (bundle smoke test).
- After the first green run, add `checks` to the ruleset's required checks.
- **Dependabot**: weekly version updates for `github-actions` only. npm gets alerts + security updates only, because Expo packages must move together via `npx expo install --fix`.
- **EAS half (later, recorded for shape only)**: `.eas/workflows/preview.yml` (build/update on push to `main`), `.eas/workflows/release.yml` (store build on tag `v*`). Added when v1 needs phone builds; needs the user's Expo account linked to GitHub.

### 5. Minimal app scaffold (so CI has something real to check)
- `npx create-expo-app@latest` (default SDK 58 template) into a temp dir, then move into the repo root (the root isn't empty).
- `app.json`: name `PainLess`, slug `painless`, scheme `painless`. **No** iOS bundle ID / Android package yet (they're hard to change after a store release, so they're set with the EAS half).
- Reduce the template to one placeholder route (`src/app/index.tsx` rendering `@/screens/home`) and empty `src/engine/`, `src/components/`, etc. (`.gitkeep`). No product screens.
- Drop the template's `.claude/settings.json` (it points at `expo@claude-plugins-official`; the repo's `expo@expo-plugins` setting stays). Merge the template's `AGENTS.md` into ours.
- One sample util + colocated test (e.g. `src/utils/clamp.ts`) to prove the test wiring. Not product logic.
- **Scripts**: `typecheck` (`tsc --noEmit`), `lint` (`expo lint`), `format` / `format:check` (Prettier), `test` (`jest`), `check` (all four, in order).
- **New dev dependencies** (this approval covers them): `jest-expo`, `jest`, `@types/jest`, `@testing-library/react-native` (via `npx expo install … -- --save-dev`); `eslint`, `eslint-config-expo`, `prettier`, `eslint-config-prettier`. Install ESLint manually with `EXPO_OFFLINE=1` rather than the first-run `npx expo lint` prompt, which hits a blocked host here.
- **Coverage**: 90% lines/branches on `src/engine/**`, enforced by a `test:coverage` script (`jest --ci --coverage`) that CI runs in place of plain `npm test`. The threshold is switched on in the PR that adds the first engine file (an empty folder makes Jest fail with "coverage data not found"); AGENTS.md says so. No global threshold.
- **Template leftovers**: delete the template's MIT `LICENSE` (private repo); set `web.output` to `"single"` (no server, matches the verify skill's export recipe); `.prettierignore` covers `docs/`.

### 6. AGENTS.md — the agents' spec
Keep the Expo template's sections ("Expo has changed", commands, routing, CNG rules). Add:
1. **Project**: what PainLess is; brand rules ("PainLess" casing, no red, Nunito); links to the design system, theme canvas and `docs/research/`.
2. **Commands**: `npm start`, `npm run check`, `npm test -- path`, `npx expo install <pkg>`, `EXPO_OFFLINE=1` note, verify skill pointer.
3. **Testing**: jest-expo; tests colocated as `*.test.ts(x)`; every `src/engine/` rule has tests incl. edge cases; test behavior, not layout.
4. **Structure**: the folder table from section 1 with "what goes where".
5. **Code style**: one real snippet: kebab-case files, named exports, `@/` imports, colors/spacing from `@/theme` (no hex literals), `StyleSheet.create` at the bottom of the file.
6. **Git workflow**: section 2–3 rules in brief.
7. **Boundaries**
   - *Always*: run `npm run check` before every commit; follow the layout; Conventional Commits; one job per branch/PR; add packages with `npx expo install`.
   - *Ask first*: adding/removing dependencies; changing `.github/`, rulesets, `eas.json`, app identifiers; changing pain/progression thresholds in `src/engine/`; Learn content (clinical); deleting branches; any `eas` command.
   - *Never*: merge a PR, run `gh pr merge` or turn on auto-merge (only the user merges); commit secrets, `.env*`, keys or certificates; push to `main` or force-push shared branches; create or edit `ios/` or `android/` by hand; skip, disable or delete a failing test; edit `node_modules/`; use red in UI; put non-route files in `src/app/`.

`CLAUDE.md`: `@AGENTS.md`, plus the Claude-only notes (verify skill, cloud-session limits, one conversation per job with a handoff note for side jobs).

### 7. Docs
- Commit this design as `docs/specs/2026-12-01-repo-architecture-design.md`.
- `docs/decisions/`: README (ADR format) + `0001-single-app-at-root.md`, `0002-private-repo-github-pro.md`, `0003-ci-github-checks-eas-builds.md`.
- Root `README.md`: one-paragraph product summary, quickstart commands, links to docs.
- `docs/reference/walkthrough/README.md`: mark open question 5 (where the code lives) answered.

### 8. Steps only the user does
1. Check the Claude GitHub App is installed on the repo (claude.ai/connect-github). Without it, new cloud sessions can't clone a private repo.
2. Upgrade the GitHub account to **Pro**, then make the repo **private** (Settings → General → Danger Zone). The ruleset is created while the repo is still public (enforced now) and stays enforced once private on Pro.
3. Merge PR 1 and PR 2.
4. Later, for the EAS half: link the Expo account and GitHub repo.

If GitHub refuses any admin call from the session (rename, settings, ruleset, labels), that step becomes click-by-click instructions for the user, and the rest goes ahead.

## Delivery order
Next step once this design is approved: commit it to `docs/specs/`, then write the step-by-step implementation plan (superpowers:writing-plans) and execute it.
- **Admin (direct API, before PR 1)**: rename to `main`; repo settings (squash only, delete branch on merge); replace default labels; ruleset `protect-main` without the status check.
- **PR 1 — `chore(repo): add agent rules, GitHub templates and decision records`** (no app code): `AGENTS.md`, `CLAUDE.md`, `README.md`, `.github/` templates + Dependabot, docs/specs + docs/decisions, walkthrough README update. Agent stops; **user merges**.
- **PR 2 — `chore(app): scaffold Expo SDK 58 app with CI`**: session branch restarted from the new `main`; scaffold, scripts, Jest/ESLint/Prettier, `ci.yml`. After its first green run, add `checks` to the ruleset's required checks. Agent stops; **user merges**.

## Verification
- `gh api repos/ryanklopfer/painless --jq '.default_branch,.private,.allow_squash_merge,.allow_merge_commit,.delete_branch_on_merge'` → `main`, `true` (once the user has flipped it; otherwise reported as pending), `true`, `false`, `true`.
- `gh api repos/ryanklopfer/painless/rules/branches/main` lists pull_request, required_status_checks (`checks`), required_linear_history, non_fast_forward, deletion.
- Locally: `npm run check` passes (expo-doctor needs a host this container blocks, so it's verified in CI only); web smoke via the verify skill (`CI=1 EXPO_OFFLINE=1 npx expo start --web`, Playwright screenshot, no page errors).
- CI: PR 2 shows `checks` green; one temporary commit with a deliberate type error on the PR branch turns it red and blocks merge, then is reverted.
- Agents: a headless `claude -p` run in the repo (verify skill recipe) shows `CLAUDE.md` pulling in `AGENTS.md`.

## Left to the builder
Exact action versions, Prettier options, label colors, template wording, ADR prose, `.gitkeep` vs README stubs.

## Amendment 1 (2026-12-01): Pebble design layer

The founder picked **Pebble** as the design and approved this amendment the same day. It moves "theme tokens" from the non-goals into PR 2. Building Pebble's 11 components stays a non-goal: each one is a later job.

**Source of truth: the design system, flowing into the repo** (founder's pick; the alternatives were repo → design system via `/design-sync`, or a hand-copied theme file). The claude.ai design system https://claude.ai/artifact/UfP53tWM2X9Fr2wFKrbezp is where tokens are designed. The repo keeps an exact copy and generates code from it:

```
design/
├── tokens.json         # byte-for-byte copy of the design system's project/tokens.json
└── README.md           # source link, synced version, how to resync
scripts/sync-tokens.js  # design/tokens.json → src/theme/tokens.ts (`--check` = fail on drift)
src/theme/
├── tokens.ts           # GENERATED, never edited by hand
└── index.ts            # re-exports tokens + hand-written helpers (painRamp)
```

- **Names:** Pebble's token names in camelCase. The family prefix is dropped for space, radius, shadow and size: `ink-muted` → `colors.inkMuted`, `space-4` → `space[4]`, `radius-pill` → `radius.pill`, `shadow-card` → `shadow.card`, `size-control-lg` → `size.controlLg`. Text styles go under `type` (`type.bodySm`).
- **Conversion for React Native:**
  - Lengths in `px` become numbers, and `letterSpacing` in `em` becomes px.
  - Colour aliases like `{mint-200}` are resolved.
  - Shadows stay CSS strings for React Native's `boxShadow`.
  - Each `fontWeight` maps to its Nunito face (`900` → `Nunito_900Black`).
  - Anything the generator can't convert stops it with an error rather than being dropped.
- **Checks:** `npm run tokens:check` is part of `npm run check` and CI. A test fails if any colour falls in the red hue band.
- **Font:** Nunito, through `@expo-google-fonts/nunito` (weights 500, 600, 700, 800, 900), loaded at runtime in the root layout while the splash screen stays up. That works in Expo Go and on web.
- **Mascot:** both images come from the design system's asset store:
  - The cutout becomes `assets/images/mascot.png`: the splash image on `ground` and the home screen.
  - The original (512×512, on white) becomes the app icon and favicon. Higher-resolution store icons are left for the EAS job.
- **Placeholder home screen:** the mascot, the "PainLess" wordmark in `type.display` and the tagline, on `colors.ground`.
- **Docs:**
  - ADR 0004 records the decision.
  - AGENTS.md: the style example uses Pebble names; UI rules point to the design system README instead of repeating it; Structure lists `design/` and `src/theme/`; Commands lists `tokens:sync` and `tokens:check`; Never adds "edit `src/theme/tokens.ts` or `design/tokens.json` by hand".
  - The walkthrough's question 1 is marked answered (Pebble; its tab bar is Today, Plan, Progress, You).
- **Known limit:** CI catches drift between `design/tokens.json` and the generated theme, but not between the design system and `design/tokens.json`. Resyncing is a deliberate step: a session copies the file and opens a PR.
