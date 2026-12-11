# PainLess

_Therapeutic exercise that adapts to you._

PainLess is an auto-regulating therapeutic strength-training app for iOS and Android. It adjusts what you lift next from how hard the last sets felt **and** how much they hurt, using a pain-monitoring rule as the gate for progression. It's built with Expo (SDK 58) and Expo Router.

## Quickstart

```bash
npm ci
npm start
npm run check
```

`npm start` opens the Expo dev server; scan the QR code with Expo Go on your phone. `npm run check` runs the type check, lint, format check, design-token drift check and tests. CI runs those on every pull request, plus test coverage, `expo-doctor` and a web export.

## Working in this repo

- [AGENTS.md](AGENTS.md): commands, testing, structure, code style, git workflow and boundaries. Read it first.
- [docs/specs/](docs/specs/): product and design specs.
- [docs/decisions/](docs/decisions/README.md): short records of big decisions.
- [docs/research/](docs/research/README.md): competitor teardown and SWOT.
- [docs/reference/walkthrough/](docs/reference/walkthrough/README.md): the prototype walkthrough this app improves on.
