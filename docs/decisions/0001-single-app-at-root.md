# 0001: Single Expo app at the repo root

- **Status:** Accepted, 2026-12-01
- **Spec:** [repo architecture design](../specs/2026-12-01-repo-architecture-design.md)

## Context

Before writing app code we had to choose where it lives. A monorepo (`apps/` + `packages/`) suits a repo that holds several apps, such as a backend, a marketing site or a clinician dashboard. The founder expects year one to hold **only the phone app**.

## Decision

One Expo app at the repo root, following Expo's recommended layout: routes only in `src/app/`, with `src/screens/`, `src/components/`, `src/hooks/` and `src/utils/` beside it. We add one folder to that layout, `src/engine/`, for the autoregulation rules as plain TypeScript with no UI imports. There is no `src/server/` and no `src/app/api/`.

Rejected: a monorepo. It adds workspace tooling and per-package CI for apps that don't exist.

## Consequences

- Simplest possible setup: one `package.json`, one CI job, and commands work from the root.
- The pain and effort rules stay testable in isolation and reviewable in one folder.
- If a backend or web app arrives later, moving to a monorepo means moving files. Write a new record when that happens.
