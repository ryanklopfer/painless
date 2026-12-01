# 0002: Private repo on GitHub Pro

- **Status:** Accepted, 2026-12-01
- **Spec:** [repo architecture design](../specs/2026-12-01-repo-architecture-design.md)

## Context

The repo started public. Over time it will hold the competitor research, the app code and the pain and progression rules, which are the product's core. On GitHub's free plan, only public repos can enforce branch protection: blocking direct pushes to `main` and requiring tests to pass before a merge.

## Decision

Make the repo **private** and put the account on **GitHub Pro** (about $4/month), so `main` can still be enforced with the `protect-main` ruleset. The founder upgrades and flips the visibility.

Rejected:
- **Private on the free plan:** the rules on `main` would become conventions that nothing enforces.
- **Staying public:** anyone could see and copy the core logic and research.

## Consequences

- Code, research and clinical rules are hidden. `main` stays protected, and Actions gets 3,000 free minutes a month.
- New Claude cloud sessions can clone a private repo only if the Claude GitHub App is installed on it.
- Content that was public before the switch may already have been seen or cached.
