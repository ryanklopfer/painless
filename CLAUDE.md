@AGENTS.md

## Claude Code notes

- **Verify** changes with the project skill [.claude/skills/verify/SKILL.md](.claude/skills/verify/SKILL.md): Expo web build + Playwright for the app, a headless agent for Claude config.
- **In cloud sessions, which can't reach `api.expo.dev`,** run the Expo CLI with `CI=1 EXPO_OFFLINE=1` and never run `eas`; on the founder's computer, `eas` is Ask first (see AGENTS.md). Phone testing in Expo Go happens on the founder's computer.
- **Cloud sessions can't change repo settings, rulesets or the default branch** (the GitHub proxy refuses those writes). Write click-by-click steps for the founder instead. Labels, issues and PRs work.
- **One conversation per job.** If a side job comes up, stop, write a short handoff note (what's done, what's decided, what's next) and ask the founder to start a new session for it.
