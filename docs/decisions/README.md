# Decision records

Short records of decisions that shape the PainLess codebase, so a later person or agent knows what was chosen and why, without digging through chat history.

## Format

One file per decision, numbered in order: `NNNN-short-title.md`. Each has four parts:

- **Status:** Accepted, Superseded by NNNN, or Proposed.
- **Context:** the problem and the forces at play.
- **Decision:** what was chosen, and the options that weren't.
- **Consequences:** what gets easier, what gets harder, and what to revisit.

Don't edit an accepted record's decision. Write a new one that supersedes it.

## Index

| # | Decision | Status |
|---|---|---|
| [0001](0001-single-app-at-root.md) | Single Expo app at the repo root | Accepted |
| [0002](0002-private-repo-github-pro.md) | Private repo on GitHub Pro | Accepted |
| [0003](0003-ci-github-checks-eas-builds.md) | GitHub Actions for checks, EAS Workflows for builds | Accepted |
| [0004](0004-pebble-design-system.md) | Pebble design system; tokens flow from the design system into the repo | Accepted |
| [0005](0005-supabase-database.md) | Supabase with anonymous-first accounts, a local-first phone copy and owner-only access | Proposed |
