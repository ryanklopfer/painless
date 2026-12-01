# PainLess repo architecture: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the PainLess repo into a protected, private-ready single-app Expo repo with agent rules, GitHub templates and a CI gate, without writing product code.

**Architecture:** First, admin calls through `gh api` set up `main`, the merge settings, the labels and a ruleset. PR 1 adds the docs and templates only (agent rules, issue and PR templates, decision records). PR 2 scaffolds the SDK 58 app at the repo root, adds Jest, ESLint and Prettier, and adds a GitHub Actions `checks` job. That job then becomes a required status check.

**Tech Stack:** Expo SDK 58 / Expo Router, TypeScript ~6.0.3, npm, jest-expo, ESLint (eslint-config-expo), Prettier, GitHub Actions, GitHub rulesets.

**Spec:** `docs/specs/2026-12-01-repo-architecture-design.md`

## Global Constraints

- Versions: `expo ~58.1.0`, `react-native 0.88.1`, `react 19.3.0`, `typescript ~6.0.3`; Node `22` (`.nvmrc`), npm 10.
- Add packages only with `npx expo install <pkg>` (`-- --save-dev` for dev). The only new dev dependencies allowed: `jest-expo`, `jest`, `@types/jest`, `@testing-library/react-native`, `eslint`, `eslint-config-expo`, `prettier`, `eslint-config-prettier`. The only new runtime dependency: `@expo-google-fonts/nunito` (Amendment 1).
- Expo CLI here runs with `EXPO_OFFLINE=1` (and `CI=1` for non-interactive). Never run `eas`.
- The brand is written "PainLess". Never use red in the UI.
- Commits follow Conventional Commits, `type(scope): summary` (types `feat fix docs chore test refactor ci`; scopes `app engine ui docs research claude ci deps`), and end with the session's attribution lines.
- Push only to `claude/busy-hypatia-yx59o0`. Never push to `main`. **Never merge a PR** or run `gh pr merge`, and never turn on auto-merge: only the user merges.
- Never commit secrets, `.env*`, keys or certificates. Never skip, disable or delete a failing test.
- Run the project's verify skill (`.claude/skills/verify/SKILL.md`) before committing code. Docs-only commits skip it.

## Review Focus

1. **A session pushes straight to `main`.** It must be refused. Pinned in Task 1, Step 6 (the rules API lists `pull_request` + `non_fast_forward`).
2. **A PR with a failing check.** It must be unmergeable. Pinned in Task 7, Step 6 (a deliberate type-error commit turns `checks` red and the PR shows it blocked).
3. **A PR branch that is behind `main`.** It must be blocked until it's updated. Pinned in Task 7, Step 8 (`strict_required_status_checks_policy: true`).
4. **A fresh clone.** `npm ci` on Node 22 must install and pass `npm run check` with no leftover state. Pinned in Task 6, Step 7 (`rm -rf node_modules && npm ci && npm run check`).
5. **Generated or unrelated files** (`dist/`, `.expo/`, `docs/`, `package-lock.json`) must never fail `format:check` or lint. Pinned in Task 6, Step 8 (export the web build first, then run `npm run check`).

---

## Phase A: admin (no PR)

### Task 1: Set up `main`, merge settings, labels and the ruleset through the API

**Files:** none (GitHub settings only).

**Interfaces:**
- Produces: default branch `main`; ruleset `protect-main` (its id is read back in Task 7, Step 8); the labels used by the templates in Task 3.

- [ ] **Step 1: Record the starting state.**
  Run: `gh api repos/ryanklopfer/painless --jq '{default_branch,private,allow_squash_merge,allow_merge_commit,allow_rebase_merge,delete_branch_on_merge}'`
  Expected: `default_branch` is `claude/nifty-davinci-qzuhnk`.
- [ ] **Step 2: Rename the default branch to `main`.**
  Run: `gh api -X POST repos/ryanklopfer/painless/branches/claude%2Fnifty-davinci-qzuhnk/rename -f new_name=main`
  Then: `git fetch origin main && git remote set-head origin -a`
  Expected: `.name == "main"`. On 403/404, write the click-by-click steps (Settings → Branches → rename) into the final report and continue.
- [ ] **Step 3: Set the merge settings.**
  Run: `gh api -X PATCH repos/ryanklopfer/painless -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false -F delete_branch_on_merge=true -F allow_auto_merge=false -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY`
  Expected: the response shows exactly those values.
- [ ] **Step 4: Replace the labels.**
  Delete each default label (`bug documentation duplicate enhancement "good first issue" "help wanted" invalid question wontfix`) with `gh api -X DELETE repos/ryanklopfer/painless/labels/<url-encoded name>`. Then create `area:engine area:ui area:docs area:infra type:feature type:bug type:chore clinical-review` with `gh api repos/ryanklopfer/painless/labels -f name=… -f color=… -f description=…`. Colors are the implementer's call, but none of them may be red.
  Expected: `gh api repos/ryanklopfer/painless/labels --jq '.[].name' | sort` prints exactly those 8 names.
- [ ] **Step 5: Create the ruleset without the status check.**
  POST to `repos/ryanklopfer/painless/rulesets` with `--input` JSON:
  `name: protect-main`, `target: branch`, `enforcement: active`, `bypass_actors: []`, `conditions.ref_name.include: ["~DEFAULT_BRANCH"]`, and these rules:
  - `deletion`
  - `non_fast_forward`
  - `required_linear_history`
  - `pull_request` with `required_approving_review_count: 0`, `required_review_thread_resolution: true`, `dismiss_stale_reviews_on_push: false`, `require_code_owner_review: false`, `require_last_push_approval: false`, `allowed_merge_methods: ["squash"]`

  If the API rejects `allowed_merge_methods`, drop that key and retry once.
- [ ] **Step 6: Verify (Review Focus 1).**
  Run: `gh api repos/ryanklopfer/painless/rules/branches/main --jq '[.[].type] | sort'`
  Expected: `["deletion","non_fast_forward","pull_request","required_linear_history"]`.

## Phase B: PR 1, repo plumbing (docs and config only)

### Task 2: Agent rules and the README

**Files:**
- Create: `AGENTS.md`, `CLAUDE.md`, `README.md`

**Interfaces:**
- Produces: the `AGENTS.md` headings that Task 5 merges the Expo template sections into, namely `## Project`, `## Commands`, `## Testing`, `## Structure`, `## Code style`, `## Git workflow`, `## Boundaries`.

- [ ] **Step 1: Write `AGENTS.md`** with the seven headings above, filled from spec §6 points 1–7.
  - **Boundaries:** copy the Always, Ask first and Never lists word for word from the spec.
  - **Commands:** give the full commands (`npm start`, `npm run check`, `npm test -- <path>`, `npm run test:coverage`, `npx expo install <pkg>`, `CI=1 EXPO_OFFLINE=1 npx expo start --web --port 8081`).
  - **Code style:** one real TSX snippet (kebab-case file, named export, `@/` imports, colors from `@/theme`, `StyleSheet.create` at the bottom).
  - **Git workflow:** say that the user opens each session from an issue, that the agent opens a ready PR with `Closes #N` once `npm run check` passes, then stops, and that coverage on `src/engine/**` (90% lines and branches) switches on with the first engine file.
- [ ] **Step 2: Write `CLAUDE.md`.** Its first line is `@AGENTS.md`. Then add Claude-only notes:
  - use `.claude/skills/verify/SKILL.md` to verify;
  - cloud sessions can't reach `api.expo.dev`;
  - one conversation per job, and a side job gets a handoff note (done / decided / next) and a new session.
- [ ] **Step 3: Write `README.md`.**
  - One paragraph: PainLess, "Therapeutic exercise that adapts to you.", an auto-regulating therapeutic strength-training app.
  - A quickstart (`npm ci`, `npm start`, `npm run check`).
  - Links to `AGENTS.md`, `docs/specs/`, `docs/decisions/`, `docs/research/` and `docs/reference/walkthrough/`.
- [ ] **Step 4: Verify.**
  Run: `for h in Project Commands Testing Structure "Code style" "Git workflow" Boundaries; do grep -q "^## $h" AGENTS.md || echo "missing $h"; done; head -1 CLAUDE.md`
  Expected: no "missing" lines, then `@AGENTS.md`.
- [ ] **Step 5: Commit.** `docs(claude): add AGENTS.md, CLAUDE.md and README`

### Task 3: GitHub templates and Dependabot

**Files:**
- Create: `.github/pull_request_template.md`, `.github/ISSUE_TEMPLATE/task.yml`, `.github/ISSUE_TEMPLATE/bug.yml`, `.github/ISSUE_TEMPLATE/config.yml`, `.github/dependabot.yml`

**Interfaces:**
- Consumes: the label names from Task 1, Step 4.

- [ ] **Step 1: Write the PR template** with the sections `## What & why`, `## Linked issue` (`Closes #`), `## How it was verified`, `## Checklist`. The checklist items are the four from spec §3.
- [ ] **Step 2: Write the issue forms.**
  - `task.yml`: required fields goal, acceptance criteria, files in scope, out of scope; default label `type:feature`.
  - `bug.yml`: required fields steps, expected, actual; default label `type:bug`.
  - `config.yml`: `blank_issues_enabled: false`.
- [ ] **Step 3: Write `dependabot.yml`.** `version: 2`, one entry: `package-ecosystem: github-actions`, `directory: /`, `schedule.interval: weekly`. Add no npm entry. Security updates are a repo setting, so turn them on with `gh api -X PUT repos/ryanklopfer/painless/automated-security-fixes` and `gh api -X PUT repos/ryanklopfer/painless/vulnerability-alerts`.
- [ ] **Step 4: Verify.**
  Run: `for f in .github/ISSUE_TEMPLATE/*.yml .github/dependabot.yml; do python3 -c 'import sys,yaml; yaml.safe_load(open(sys.argv[1]))' "$f" && echo "ok $f"; done; gh api repos/ryanklopfer/painless/vulnerability-alerts -i | head -1`
  Expected: four `ok` lines, then `HTTP/2.0 204`.
- [ ] **Step 5: Commit.** `chore(ci): add PR and issue templates and Dependabot`

### Task 4: Decision records and the walkthrough update, then open PR 1

**Files:**
- Create: `docs/decisions/README.md`, `docs/decisions/0001-single-app-at-root.md`, `docs/decisions/0002-private-repo-github-pro.md`, `docs/decisions/0003-ci-github-checks-eas-builds.md`
- Modify: `docs/reference/walkthrough/README.md` (open question 5)

- [ ] **Step 1: Write the ADRs.** The README explains the format: Status / Context / Decision / Consequences, with numbered files. Each ADR takes the matching row of the spec's Approaches table, plus a link to the spec.
- [ ] **Step 2: Answer question 5 in the walkthrough README.** Mark it answered: the app lives at the repo root, routes in `src/app/`, see ADR 0001. Leave questions 1–4 and 6 as they are.
- [ ] **Step 3: Verify that the relative links resolve.**
  Run: `grep -ohE '\]\(([^)#]+\.md)' AGENTS.md README.md docs/decisions/*.md | sed 's/](//' | sort -u` and check each path with `test -e` (resolve paths from the linking file's folder).
  Expected: every path exists.
- [ ] **Step 4: Commit.** `docs(docs): add decision records and answer walkthrough question 5`
- [ ] **Step 5: Push and open PR 1.**
  - Run `git push -u origin claude/busy-hypatia-yx59o0`.
  - Open the PR with `gh api repos/ryanklopfer/painless/pulls -f base=main -f head=claude/busy-hypatia-yx59o0 -f title='chore(repo): add agent rules, GitHub templates and decision records' -f body=…`. The body follows the new PR template and ends with the attribution lines.
  - Expected: a PR URL.
- [ ] **Step 6: Stop.** Report the PR link and the user-only steps (spec §8). **Wait for the user to merge.**

## Phase C: PR 2, app scaffold and CI

Before Task 5: confirm PR 1 is merged (`gh api repos/ryanklopfer/painless/pulls/<n> --jq .merged` is `true`). Then restart the branch with `git fetch origin main && git checkout -B claude/busy-hypatia-yx59o0 origin/main`.

### Task 5: Scaffold the SDK 58 app at the root

**Files:**
- Create: `package.json`, `package-lock.json`, `app.json`, `tsconfig.json`, `.gitignore`, `assets/**`, `src/app/_layout.tsx`, `src/app/index.tsx`, `src/screens/home.tsx`, `src/constants.ts`, and `.gitkeep` in `src/components/`, `src/engine/`, `src/hooks/`
- Modify: `AGENTS.md` (merge in the template sections)
- Delete (from the template copy): `LICENSE`, `.claude/settings.json`, `scripts/reset-project.js` and its `reset-project` script, `.vscode/` (keep it only if it holds nothing personal)

**Interfaces:**
- Produces: `src/screens/home.tsx` exporting `Home(): JSX.Element` (a plain-text placeholder that Task 6b styles), rendered by `src/app/index.tsx`; the `@/*` → `./src/*` path alias. There's no theme file here; Task 6b creates `src/theme/` (Amendment 1).

- [ ] **Step 1: Generate the template outside the repo.**
  Run: `cd <scratchpad> && CI=1 npx create-expo-app@latest painless --template default --no-install`
  Expected: `<scratchpad>/painless/package.json` has `"expo": "~58.1.0"`. If the minor version differs, stop and report.
- [ ] **Step 2: Copy it into the repo root.** Copy everything except `.git/`, `node_modules/`, `README.md`, `AGENTS.md`, `CLAUDE.md` (if present) and the items under "Delete". PR 1's README and AGENTS.md must not be overwritten; read the template's AGENTS.md from the scratchpad copy in Step 4. Merge `.gitignore` (keep all template lines, and add `coverage/`).
- [ ] **Step 3: Rename and trim.**
  - In `app.json`: `name: "PainLess"`, `slug: "painless"`, `scheme: "painless"`, `web.output: "single"`. Add no `ios.bundleIdentifier` and no `android.package`.
  - In `package.json`: `"name": "painless"`.
  - Replace the demo routes with one stack layout and `index.tsx` rendering `<Home />` (the screen shows the wordmark "PainLess" and the tagline).
- [ ] **Step 4: Merge the template `AGENTS.md` into ours.** Move its "Expo has changed" text, commands, routing and CNG rules under our matching headings. Keep our Boundaries list unchanged.
- [ ] **Step 5: Install and verify.**
  Run: `npm install && npx tsc --noEmit && CI=1 EXPO_OFFLINE=1 npx expo export --platform web --output-dir /tmp/web && ls /tmp/web/index.html`
  Expected: no type errors, the export succeeds, and `index.html` exists.
- [ ] **Step 6: Commit** after the verify skill's web smoke test (Playwright screenshot of `/` at iPhone 13 size, no page errors). Message: `chore(app): scaffold Expo SDK 58 app at repo root`

### Task 6: Tests, lint, format and the `check` script

**Files:**
- Create: `src/utils/clamp.ts`, `src/utils/clamp.test.ts`, `eslint.config.js`, `.prettierrc`, `.prettierignore`
- Modify: `package.json` (devDependencies, `jest` key, scripts)

**Interfaces:**
- Consumes: the scaffold from Task 5.
- Produces: `clamp(value: number, min: number, max: number): number`. Also the scripts `typecheck`, `lint`, `format`, `format:check`, `test`, `test:coverage` and `check`, which CI calls by those names in Task 7.

- [ ] **Step 1: Install the dev dependencies.**
  Run: `EXPO_OFFLINE=1 npx expo install jest-expo jest @types/jest @testing-library/react-native eslint eslint-config-expo prettier eslint-config-prettier -- --save-dev`
  Then add `"jest": { "preset": "jest-expo" }` to `package.json`.
- [ ] **Step 2: Write the failing test** in `src/utils/clamp.test.ts`:
  ```ts
  import { clamp } from '@/utils/clamp';
  test('returns value inside range', () => expect(clamp(5, 0, 10)).toBe(5));
  test('raises to min', () => expect(clamp(-3, 0, 10)).toBe(0));
  test('lowers to max', () => expect(clamp(14, 0, 10)).toBe(10));
  test('keeps the bounds themselves', () => { expect(clamp(0, 0, 10)).toBe(0); expect(clamp(10, 0, 10)).toBe(10); });
  test('throws RangeError when min > max', () => expect(() => clamp(1, 10, 0)).toThrow(RangeError));
  ```
- [ ] **Step 3: Run `npx jest src/utils/clamp.test.ts`.** Expected: FAIL, because the module isn't found.
- [ ] **Step 4: Implement `clamp`** in `src/utils/clamp.ts` as a named export. It throws `RangeError` when `min > max`.
- [ ] **Step 5: Run `npx jest src/utils/clamp.test.ts`.** Expected: 5 passed.
- [ ] **Step 6: Configure the tooling.**
  - Scripts:
    - `typecheck`: `tsc --noEmit`
    - `lint`: `expo lint`
    - `format`: `prettier --write .`
    - `format:check`: `prettier --check .`
    - `test`: `jest`
    - `test:coverage`: `jest --ci --coverage`
    - `check`: `npm run typecheck && npm run lint && npm run format:check && npm test`
  - `eslint.config.js`: flat config, `eslint-config-expo/flat` plus `eslint-config-prettier`, ignoring `dist/*`, `docs/*` and `coverage/*`.
  - `.prettierrc`: `{ "singleQuote": true }`.
  - `.prettierignore`: `docs/`, `dist/`, `.expo/`, `coverage/`, `package-lock.json`.
  - Run `npm run format` once.
- [ ] **Step 7: Fresh-clone check (Review Focus 4).**
  Run: `rm -rf node_modules && npm ci && npm run check`
  Expected: exit 0.
- [ ] **Step 8: Generated-files check (Review Focus 5).**
  Run: `CI=1 EXPO_OFFLINE=1 npx expo export --platform web && npm run check && rm -rf dist`
  Expected: exit 0, with nothing reported from `dist/` or `docs/`.
- [ ] **Step 9: Commit** after the verify skill. Message: `chore(app): add Jest, ESLint, Prettier and check script`

### Task 6b: Pebble design layer (Amendment 1)

**Files:**
- Create: `design/tokens.json`, `design/README.md`, `scripts/sync-tokens.js`, `scripts/sync-tokens.test.js`, `src/theme/tokens.ts` (generated), `src/theme/index.ts`, `src/theme/index.test.ts`, `src/screens/home.test.tsx`, `assets/images/mascot.png`, `docs/decisions/0004-pebble-design-system.md`
- Modify: `package.json` (scripts `tokens:sync`, `tokens:check`; `check` gains `tokens:check`), `app.json` (icon, splash, favicon), `src/app/_layout.tsx` (fonts), `src/screens/home.tsx`, `AGENTS.md`, `docs/decisions/README.md`, `docs/reference/walkthrough/README.md`
- Replace: `assets/images/icon.png` and `favicon.png` with the mascot original

**Interfaces:**
- Consumes: Jest from Task 6; `Home()` from Task 5.
- Produces:
  - `scripts/sync-tokens.js`, CommonJS: `buildThemeSource(tokens: object): string` (pure and deterministic) and `toCamel(name: string): string`. CLI: no flag writes `src/theme/tokens.ts`; `--check` exits 1 and prints "src/theme/tokens.ts is out of date: run npm run tokens:sync" on any difference.
  - `src/theme/tokens.ts`, every export `as const`:
    - `colors` (Pebble's colour names in camelCase, aliases resolved)
    - `space` (keys 1, 2, 3, 4, 5, 6, 8, 10 → numbers)
    - `radius` (sm, md, lg, xl, pill)
    - `shadow` (card, button, sheet → CSS strings)
    - `size` (target, control, controlLg, chip, tabbar)
    - `type` (each style is `{ fontFamily, fontSize, lineHeight, letterSpacing? }`)
    - `fontFaces` (weight → face name: 500 `Nunito_500Medium`, 600 `Nunito_600SemiBold`, 700 `Nunito_700Bold`, 800 `Nunito_800ExtraBold`, 900 `Nunito_900Black`)
  - `src/theme/index.ts`: `export * from './tokens'` and `painRamp: readonly string[]`, which is `[mint50, mint100, mint200, sage250, sage300, sage350, sage400, sage450, teal500, teal600, teal700]` from `colors`.

- [ ] **Step 1: Copy the tokens.** Read `project/tokens.json` from https://claude.ai/artifact/UfP53tWM2X9Fr2wFKrbezp and save it unchanged as `design/tokens.json`.
  Run: `sha256sum design/tokens.json`. Expected: `1fb6b0407bd3f66eda4a51261086ac4ea890375e267780309fa783cbb02f3ba9` (artifact version 1796104482-cb47).
- [ ] **Step 2: Write the failing generator tests** in `scripts/sync-tokens.test.js`:
  - `toCamel('ink-muted') === 'inkMuted'` and `toCamel('size-control-lg') === 'sizeControlLg'`.
  - The output contains `line: '#C5E4C6'`, because the `{mint-200}` alias is resolved.
  - It contains `5: 20` under `space` (from `'20px'`).
  - The `display` style has `letterSpacing: -1.12` (−0.02em × 56) and `fontFamily: 'Nunito_900Black'`.
  - It contains `card: '0 10px 28px -18px rgba(42, 101, 112, 0.45)'`.
  - It throws `/unknown alias \{nope\}/` for a colour value of `{nope}`, and `/no Nunito face for weight 300/` for `fontWeight: 300`.
  - Two calls on the same input return identical strings.
- [ ] **Step 3: Run `npx jest scripts/sync-tokens.test.js`.** Expected: FAIL (cannot find module).
- [ ] **Step 4: Implement `scripts/sync-tokens.js`** to the interface above. The generated file starts with `// Generated by scripts/sync-tokens.js from design/tokens.json. Do not edit.`
- [ ] **Step 5: Run the test again.** Expected: PASS. Then run `npm run tokens:sync && npm run tokens:check`. Expected: exit 0.
- [ ] **Step 6: Write the failing theme and screen tests:**
  - `src/theme/index.test.ts`: `painRamp` has length 11, `painRamp[0] === colors.mint50` and `painRamp[10] === colors.teal700`. The **no-red guard**: for every colour, the HSL hue is not in [350°, 360°] ∪ [0°, 10°] when saturation > 0.35 (coral-400 at about 14° passes).
  - `src/screens/home.test.tsx`: renders `Home`, finds the text "PainLess" and the text "Therapeutic exercise that adapts to you.", and finds an image with the accessibility label "PainLess mascot".
- [ ] **Step 7: Run both tests.** Expected: FAIL. `painRamp` isn't exported yet, and Home has no mascot.
- [ ] **Step 8: Implement.**
  - Write `src/theme/index.ts`.
  - Run `npx expo install @expo-google-fonts/nunito`.
  - In `_layout.tsx`, load the five faces with `useFonts`, hold the splash (`SplashScreen.preventAutoHideAsync`) until they load, and render a header-less `Stack`.
  - Restyle `Home`: `colors.ground` background, the mascot (`expo-image`, 120px tall, `accessibilityLabel="PainLess mascot"`), the wordmark in `type.display` with `colors.ink`, and the tagline in `type.body` with `colors.inkMuted`.
  - Download both mascot images from the design system's asset store (asset ids `a1ab8d98958feaa9cc2217e21a192f84` cutout → `assets/images/mascot.png`; `fe57400aabe0d6ec1c4b50c64d090f2b` original → `icon.png` and `favicon.png`).
  - In `app.json`: set `icon` to `./assets/images/icon.png`; remove `ios.icon` (`expo.icon`) and the Android adaptive-icon images, keeping `adaptiveIcon.backgroundColor` `#F3F6F1` with the foreground set to `./assets/images/mascot.png`; give the splash plugin `image` `./assets/images/mascot.png`, `backgroundColor` `#F3F6F1` and `imageWidth` 120. Delete the template's unused images.
- [ ] **Step 9: Run `npm run check`.** Expected: exit 0. Then the verify skill's web screenshot: the mascot, wordmark and tagline on a pale-green ground, with no page errors.
- [ ] **Step 10: Write the docs.**
  - `design/README.md`: source URL, synced version, sha256, and how to resync (read `project/tokens.json`, save it unchanged, `npm run tokens:sync`, PR).
  - ADR 0004, plus its row in the decisions README index.
  - AGENTS.md changes from Amendment 1. The style example becomes `import { colors, radius, space } from '@/theme'` with `colors.surface`, `colors.ink`, `space[3]` and `radius.md`.
  - Walkthrough question 1 marked answered.
- [ ] **Step 11: Commit** after the verify skill. Message: `feat(ui): add Pebble design tokens, Nunito and mascot`

### Task 7: CI workflow, PR 2, and making `checks` required

**Files:**
- Create: `.github/workflows/ci.yml`, `.nvmrc`

**Interfaces:**
- Consumes: the script names from Task 6, and the ruleset `protect-main` from Task 1.
- Produces: the status check context `checks`.

- [ ] **Step 1: Write `.nvmrc`** (`22`) and `ci.yml`, as specified in spec §4:
  - Job id `checks` with no `name:` key, so the context stays `checks`.
  - `on.pull_request.branches: [main]` and `on.push.branches: [main]`.
  - `concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }` and `permissions: { contents: read }`.
  - `actions/checkout@v4`, then `actions/setup-node@v4` with `node-version-file: .nvmrc` and `cache: npm`.
  - Steps: `npm ci`, `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run tokens:check`, `npm run test:coverage`, `npx expo-doctor`, `npx expo export --platform web --output-dir /tmp/web`.
  - Job-level `env: { CI: 1 }`.
- [ ] **Step 2: Check the YAML parses.** Run `python3 -c 'import yaml; yaml.safe_load(open(".github/workflows/ci.yml"))'`. Expected: no output.
- [ ] **Step 3: Commit** (`ci(ci): add checks workflow on pull requests and main`). Push, then open PR 2 against `main`, titled `chore(app): scaffold Expo SDK 58 app with CI`, with a body that follows the template.
- [ ] **Step 4: Watch the first run.** Subscribe to PR activity and wait for the `checks` result. Don't poll. Expected: success. If `expo-doctor` fails on something real, fix it with `npx expo install --fix` on the branch.
- [ ] **Step 5: Add the required check.** Read the ruleset id with `gh api repos/ryanklopfer/painless/rulesets --jq '.[] | select(.name=="protect-main") | .id'`. Then PUT the full rules list again, adding `{"type":"required_status_checks","parameters":{"strict_required_status_checks_policy":true,"required_status_checks":[{"context":"checks"}]}}`.
- [ ] **Step 6: Gate test (Review Focus 2).** Push a commit that adds `const x: number = 'gate test';` to `src/utils/clamp.ts`. Expected: `checks` fails, and `gh api repos/ryanklopfer/painless/pulls/<n> --jq .mergeable_state` returns `blocked`. Then push a revert commit and wait for green again.
- [ ] **Step 7: Agent-rules check.** Run `claude -p "Quote the first rule under Never in your project instructions." --output-format text --max-turns 1 < /dev/null`. Expected: the reply quotes the merge rule from `AGENTS.md`.
- [ ] **Step 8: Final verification (Review Focus 3, and the spec's checks).**
  Run: `gh api repos/ryanklopfer/painless/rules/branches/main --jq '.[] | select(.type=="required_status_checks") | .parameters.strict_required_status_checks_policy'` and the spec's settings query.
  Expected: `true`; default branch `main`; squash only; delete-on-merge `true`. Report `private` as is (it's the user's step).
- [ ] **Step 9: Stop.** Report the PR 2 link, what passed, and what's pending for the user (merge, Pro, private). **Wait for the user to merge.** Ask before deleting `claude/awesome-mccarthy-sm9tgh`.

## Deviations

Recorded during execution, 2026-12-01. They follow spec §8 ("if GitHub refuses any admin call from the session, that step becomes click-by-click instructions for the user").

- **Task 1, Steps 2, 3, 5 and 6:** the GitHub proxy refuses default-branch rename, repo settings and ruleset writes (HTTP 403). The founder renames the branch and sets the merge settings in Settings. Labels worked through the API; the existing non-default `accessibility` label is kept.
- **Ruleset:** instead of creating it over the API and adding `checks` later (Task 1 Step 5, Task 7 Step 5), the final ruleset, including the required `checks`, is committed as `.github/rulesets/protect-main.json`. The founder imports it **right after PR 1 merges, before PR 2 merges**; `.github/rulesets/README.md` has the steps. Task 7 Step 5 becomes "confirm the founder's import with the rules API", and Task 1 Step 6 moves to Task 7 Step 8.
- **Task 3, Step 3:** Dependabot alerts and security updates can't be turned on over the API (403). The founder enables them in Settings → Advanced Security.
- **PR titles** use the allowed scopes. PR 1 is `chore(claude): add agent rules, GitHub templates and decision records`, because `repo` isn't an allowed scope.
- **Amendment 1 (Pebble):** Task 6b was added between Tasks 6 and 7. Task 5 no longer creates a placeholder `src/theme.ts`. Task 7's CI runs `npm run tokens:check`. `@expo-google-fonts/nunito` is the one new runtime dependency.
