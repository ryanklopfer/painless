# Design tokens (Pebble)

`tokens.json` is a **byte-for-byte copy** of the PainLess design system's `project/tokens.json`. The design system is the source of truth ([ADR 0004](../docs/decisions/0004-pebble-design-system.md)); this file is the copy the app's code is generated from.

|                     |                                                                                                 |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| Source              | https://claude.ai/artifact/UfP53tWM2X9Fr2wFKrbezp (claude.ai design system "PainLess", private) |
| Synced from version | `1796104482-cb47` (tokens `version: 2`), 2026-12-01                                             |
| sha256              | `1fb6b0407bd3f66eda4a51261086ac4ea890375e267780309fa783cbb02f3ba9`                              |

How the tokens flow:

```
design system  ──copy──▶  design/tokens.json  ──npm run tokens:sync──▶  src/theme/tokens.ts  ──▶  @/theme
 (claude.ai)               (this folder)          scripts/sync-tokens.js      (generated)
```

## Resyncing after the design system changes

1. In a Claude session, read `project/tokens.json` from the design system (Artifact `read`, `path: project/tokens.json`).
2. Save it here as `design/tokens.json` **unchanged**: no reformatting. Prettier skips this file on purpose.
3. Run `npm run tokens:sync`, then `npm run check`.
4. Update the version, date and sha256 in the table above (`sha256sum design/tokens.json`).
5. Open a PR titled `chore(ui): resync Pebble tokens`, listing which tokens changed.

Never edit `tokens.json` or `src/theme/tokens.ts` by hand. CI runs `npm run tokens:check`, which fails if the generated theme no longer matches this file. CI can't see the design system itself, so resyncing is a deliberate step.

## What isn't here

- **Rules for using the tokens** (colour roles, the pain ramp, type roles, mascot use): they're in the design system's README. The app's `painRamp` in `src/theme/index.ts` encodes the 0–10 pain ramp.
- **Components:** the design system's 11 components are HTML references, rebuilt natively in `src/components/`.
- **Images:** the mascot is copied to `assets/images/` (`mascot.png` is the cutout; `icon.png` and `favicon.png` are the original on white).
- **Font:** Nunito comes from `@expo-google-fonts/nunito`, loaded in `src/app/_layout.tsx`.
