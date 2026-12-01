# 0003: GitHub Actions for checks, EAS Workflows for builds

- **Status:** Accepted, 2026-12-01
- **Spec:** [repo architecture design](../specs/2026-12-01-repo-architecture-design.md)

## Context

Every pull request needs a fast, reliable gate. Native builds and store releases need signing credentials and Expo's build machines. Claude cloud sessions can't reach `api.expo.dev`, so builds can't start from a session.

## Decision

- **GitHub Actions** runs one `checks` job on every pull request to `main` and on every push to `main`: type check, lint, format check, tests with coverage, `expo-doctor` and a web bundle export. `checks` is a required status check in the `protect-main` ruleset.
- **EAS Workflows** (`.eas/workflows/`) will build and release the app: preview builds on pushes to `main`, store builds on `v*` tags. This half is added when v1 needs phone builds, and needs the founder's Expo account linked to GitHub.

Rejected:
- **Everything on GitHub:** it means storing an Expo token in GitHub and writing the release logic ourselves.
- **Everything on EAS:** slower feedback on pull requests, and every lint or test run spends Expo plan usage.

## Consequences

- Fast, free feedback on pull requests. Expo holds the signing keys.
- There are two dashboards: GitHub for checks, Expo for builds.
- Dependabot opens version-update PRs for GitHub Actions only. npm gets security alerts, because Expo packages must be upgraded together with `npx expo install --fix`.
