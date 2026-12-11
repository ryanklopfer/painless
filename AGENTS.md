# PainLess: agent rules

Read this before every task. It is the contract for every agent and contributor working in this repo. "The user" means the founder: the repo owner, and the only person who merges.

## Project

PainLess is an auto-regulating therapeutic strength-training app for iOS and Android: _Therapeutic exercise that adapts to you._ It changes what you lift next based on effort **and** pain.

- **Brand:** always write "PainLess" (capital P and L). Font is Nunito; the palette is sage/teal from the mascot. **No red anywhere in the UI.**
- **Design system (the Pebble theme; build all UI from it):** https://claude.ai/artifact/UfP53tWM2X9Fr2wFKrbezp
- **UI rules live in the design system's README:** colour roles, pain shown by size and depth (never by hue), type roles, spacing, one primary button per screen, mascot use and copy tone. Read it before building any screen, and rebuild its 11 components (Button, PainScale, NarratorCard and the rest) natively with `@/theme` tokens. The tab bar is Today, Plan, Progress and You. See [ADR 0004](docs/decisions/0004-pebble-design-system.md).
- **Theme directions canvas (Pebble picked 2026-12-01; Instrument and Lamplight are unused alternatives):** https://claude.ai/artifact/5i62a5wfq1xsw5HkiXzuUd
- **Research:** [docs/research/](docs/research/README.md). **Feature reference:** [docs/reference/walkthrough/](docs/reference/walkthrough/README.md).
- **Decisions and specs:** [docs/decisions/](docs/decisions/README.md), [docs/specs/](docs/specs/).

### Expo has changed: don't trust your training data

Expo ships breaking changes in every SDK release. APIs you remember are likely renamed, moved or removed. Before writing any code that touches an Expo, EAS or React Native API:

1. Read the major version of the `expo` package in `package.json` (SDK 58 today).
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`.
3. For anything else, fetch https://docs.expo.dev/llms.txt, an index of all Expo docs with corrections to common LLM misconceptions, and follow its links. Never answer from memory.

## Commands

```bash
npm ci                     # install exactly what package-lock.json says
npm start                  # Expo dev server
npm run check              # typecheck + lint + format check + tokens check + tests — run before every commit
npm test -- <path>         # one test file
npm run test:coverage      # tests with coverage (what CI runs)
npm run format             # fix formatting
npm run tokens:sync        # regenerate src/theme/tokens.ts from design/tokens.json
npm run tokens:check       # fail if the generated theme drifted (part of npm run check)
npx expo install <pkg>     # the ONLY way to add a package (-- --save-dev for dev tools)
npx expo install --fix     # fix SDK-incompatible package versions (needs api.expo.dev)
npx expo-doctor            # diagnose dependency and config issues (needs api.expo.dev)
CI=1 EXPO_OFFLINE=1 npx expo start --web --port 8081   # web preview in a cloud session
```

- **Building with EAS** (`eas build`, `eas submit`, `eas update`) happens in Expo's cloud, from the founder's computer or EAS Workflows, never from a Claude cloud session. Run it as `npx eas-cli@latest <command>`; any `eas` command is Ask first (see Boundaries). Docs: https://docs.expo.dev/eas/index.md

- **`EXPO_OFFLINE=1`:** Claude cloud sessions can't reach `api.expo.dev`, so the Expo CLI must run offline there. Never run `eas` from a cloud session.
- **`expo-doctor` and `expo install --fix` need `api.expo.dev`,** so they only run in CI and on the founder's computer, not in a cloud session. If CI's `expo-doctor` fails on code nobody changed, Expo has published newer SDK 58 patches: bump the listed packages to the versions it names in `package.json`, run `npm install`, and open a `chore(deps)` PR.
- **Seeing a change work:** follow [.claude/skills/verify/SKILL.md](.claude/skills/verify/SKILL.md) (web build + Playwright screenshot).
- CI also runs `npx expo-doctor` and a web export. If you touched `src/engine/`, run `npm run test:coverage` before opening the PR.

## Testing

- **Framework:** Jest with the `jest-expo` preset; React Native Testing Library (v14) for components. In v14 `render` is async: write `await render(<Home />)` inside an `async` test.
- **Where:** next to the file under test, as `name.test.ts` or `name.test.tsx`. No `__tests__/` folders.
- **Engine:** every rule in `src/engine/` has tests, including edge cases (pain exactly at a threshold, missing check-ins, first session). Coverage on `src/engine/**` must stay at or above 90% lines and branches. The threshold is switched on in `package.json` by the PR that adds the first engine file.
- **What to test:** behavior a user would notice, not layout or styling.
- Write the failing test first, watch it fail, then make it pass.

## Structure

Single Expo app at the repo root (see [ADR 0001](docs/decisions/0001-single-app-at-root.md)).

| Path                       | What goes there                                                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`                 | Expo Router routes **only**. Every file is a screen; `_layout.tsx` defines navigators                                            |
| `src/screens/`             | Screen bodies that routes render, with their private sub-components                                                              |
| `src/components/`          | Shared UI (button, card, pain meter). Kebab-case files, one named export each                                                    |
| `src/engine/`              | Autoregulation rules (pain, effort, readiness, progression). Plain TypeScript; **no React or React Native imports**              |
| `src/hooks/`, `src/utils/` | Reusable hooks; standalone helpers                                                                                               |
| `src/theme/`               | `tokens.ts` is GENERATED from `design/tokens.json` (never edit it); `index.ts` re-exports it and adds helpers such as `painRamp` |
| `src/constants.ts`         | App constants (name, tagline)                                                                                                    |
| `design/`                  | `tokens.json`, a byte-exact copy of the design system's tokens, and a README on how to resync it                                 |
| `assets/`                  | Icons, splash, mascot, fonts                                                                                                     |
| `scripts/`                 | Repo scripts run with `node scripts/<name>.js`, e.g. `sync-tokens.js` (behind `npm run tokens:sync`)                             |
| `docs/`                    | `research/`, `reference/`, `specs/` (PRD and designs), `decisions/` (ADRs)                                                       |
| `.github/`                 | CI, PR and issue templates, Dependabot, ruleset JSON                                                                             |

### Routing

Use **Expo Router** for all navigation. Import `Link`, `router` and `useLocalSearchParams` from `expo-router`. A route file only reads params and renders its screen from `src/screens/`. Docs: https://docs.expo.dev/router/introduction.md

### Native code

- `ios/` and `android/` don't exist: they are generated (Continuous Native Generation). Configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build.
- Prefer Expo's own modules over third-party libraries. Check your available skills before adding a dependency. Docs: https://docs.expo.dev/versions/latest/index.md

## Code style

TypeScript, strict. Kebab-case file names, named exports, `@/` imports, and `StyleSheet.create` at the bottom of the file. Colours, type, spacing, radii, shadows and sizes come from `@/theme`, never as literals in components. The one exception is a dimension with no token (such as an image's width and height): write it as a literal with a short comment. Token names are Pebble's in camelCase: `ink-muted` → `colors.inkMuted`, `space-4` → `space[4]`, `radius-pill` → `radius.pill`, `body-sm` → `type.bodySm`.

```tsx
// src/components/pain-chip.tsx
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, space, type } from '@/theme';

type PainChipProps = { score: number };

export function PainChip({ score }: PainChipProps) {
  return (
    <View style={styles.chip}>
      <Text style={styles.label}>Pain {score}/10</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: colors.surface,
    padding: space[3],
    borderRadius: radius.pill,
  },
  label: { ...type.label, color: colors.ink },
});
```

Prettier formats everything (`npm run format`); ESLint uses `eslint-config-expo`.

## Git workflow

- **One job = one issue = one branch = one PR = one conversation.** The founder opens each session with an issue link. If there is no issue, work from the founder's message and offer to open one.
- **Branches:** `claude/*` (assigned to Claude sessions) or `<type>/<short-desc>` for humans, e.g. `feat/check-in-flow`. Never commit to `main`.
- **Commits and PR titles:** Conventional Commits, `type(scope): summary`. Types: `feat fix docs chore test refactor ci`. Scopes: `app engine ui docs research claude ci deps`. PRs are squash-merged, so the PR title becomes the commit on `main`.
- **PRs:** fill in the template and put `Closes #N` in the body. Open a ready (not draft) PR once `npm run check` passes, then **stop and report**. Only the founder merges.
- **Labels:** every issue and PR gets one `type:*` (`feature`, `bug`, `chore`) and each `area:*` it touches (`engine`, `ui`, `docs`, `infra`). Add `clinical-review` if you touched `src/engine/` or Learn content.
- `main` is protected: PR required, the `checks` CI job must pass on an up-to-date branch, linear history, no force pushes.

## Boundaries

**Always**

- Run `npm run check` before every commit.
- Follow the layout.
- Use Conventional Commits.
- Keep one job per branch/PR.
- Add packages with `npx expo install`.

**Ask first**

- Adding/removing dependencies.
- Changing `.github/`, rulesets, `eas.json`, app identifiers.
- Changing pain/progression thresholds in `src/engine/`.
- Learn content (clinical).
- Deleting branches.
- Any `eas` command.

**Never**

- Merge a PR, run `gh pr merge` or turn on auto-merge (only the user merges).
- Commit secrets, `.env*`, keys or certificates.
- Push to `main` or force-push shared branches.
- Create or edit `ios/` or `android/` by hand.
- Skip, disable or delete a failing test.
- Edit `node_modules/`.
- Use red in UI.
- Put non-route files in `src/app/`.
- Edit `src/theme/tokens.ts` or `design/tokens.json` by hand. Change tokens in the design system, then resync (see `design/README.md`).
