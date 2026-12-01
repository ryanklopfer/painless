# 0004: Pebble design system, with tokens flowing from the design system into the repo

- **Status:** Accepted, 2026-12-01
- **Spec:** [repo architecture design, Amendment 1](../specs/2026-12-01-repo-architecture-design.md#amendment-1-2026-12-01-pebble-design-layer)

## Context

Three theme directions were explored on a claude.ai canvas: Pebble, Instrument and Lamplight. The founder picked **Pebble**, and it replaced the earlier PainLess design system. Pebble has:

- One light theme with 24 colour tokens, 12 text styles in Nunito, and spacing, radius, shadow and size scales.
- 11 components, as HTML references.
- The mascot images.
- A README of usage rules: no red, pain shown by size and depth along the sage-to-teal ramp, one primary button per screen.

The app needs those values in code. Tokens kept in two places drift unless one of them is the source of truth.

## Decision

- **Pebble is the source of truth for all PainLess UI.** Screens and components follow its README. Its components are rebuilt natively; nothing is imported from the design system at runtime.
- **Tokens flow from the design system into the repo.** `design/tokens.json` is a byte-exact copy, and `scripts/sync-tokens.js` generates `src/theme/tokens.ts` from it. CI fails on drift (`npm run tokens:check`). Token names keep Pebble's names, in camelCase.
- **Font:** Nunito, through `@expo-google-fonts/nunito`, loaded at runtime while the mascot splash stays up.
- **Mascot:** the cutout for the splash screen and Home, and the original for the icon.

Rejected:
- **Tokens owned by the repo, with the design system regenerated from code (`/design-sync`):** one reviewed truth, but every design tweak becomes a code change, and the design system's own editing turns off.
- **A hand-copied theme file:** simplest, but it drifts silently.

## Consequences

- Design keeps iterating in claude.ai with live previews. The app picks changes up through a deliberate resync PR, as described in `design/README.md`.
- CI guarantees the code matches `design/tokens.json`, but not that `design/tokens.json` matches the design system. A forgotten resync means the app lags the design until someone resyncs.
- Revisit this record once the app's components become the real reference. At that point, flipping the direction (repo → design system) may fit better.
- The store icon is the 512×512 original. A 1024×1024 version is needed before store builds (the EAS job).
