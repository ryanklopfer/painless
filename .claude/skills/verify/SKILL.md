---
name: verify
description: How to observe changes in this repo at runtime — Claude config (.claude/settings.json) via a headless agent, and Expo apps via the web build + Playwright. Read before verifying anything here.
---

# Verifying changes in PainLess

Two runtime surfaces so far. Docs under `docs/` have none (SKIP).

## Claude config (`.claude/settings.json`, plugins, skills)

Run a fresh headless agent in the repo and read its `system/init` event:

```bash
claude -p "Reply with the single word OK." --output-format stream-json --verbose --max-turns 1 < /dev/null > init.jsonl
```

- In the init event, check `plugins[].source`, `skills`, and `mcp_servers[].status`.
- Put the prompt **before** `--allowedTools` (e.g. `--allowedTools Skill`), or the flag swallows the prompt.
- **Gotcha:** the Expo plugin is also synced from the user's claude.ai account (`source: expo@synced`, an older version), so it loads in every session. The repo's setting asks for `expo@expo-plugins`, from the GitHub marketplace `expo/skills`. For a clean state, set `CLAUDE_CONFIG_DIR=$(mktemp -d)`. Seen on 2026-12-01: with a fresh config, the repo setting did not install the plugin and the synced copy loaded instead. Once `claude plugin marketplace add expo/skills && claude plugin install expo@expo-plugins --scope user` has run, only the GitHub copy loads.
- Expo's server (`plugin:expo:expo`) reports `needs-auth` in headless agents. That means `mcp.expo.dev` is reachable (it's allowed in the "painless" cloud environment) but needs an Expo sign-in.
- To prove a skill works, invoke it: `claude -p "Invoke the expo:expo-router skill, then ..." --allowedTools Skill`, and look for a `Skill` tool_use plus an answer drawn from it.

## Expo apps (StickerSmash on `sandbox/stickersmash`; the PainLess app later)

- Dev server (web): `CI=1 EXPO_OFFLINE=1 npx expo start --web --port 8081`, then wait for `curl -s localhost:8081/status` to return `packager-status:running`. Screenshot with Playwright using `devices['iPhone 13']`, and check for page errors.
  - `EXPO_OFFLINE=1` is needed because `api.expo.dev` is blocked by the network policy.
- A standalone web build to share: `CI=1 EXPO_OFFLINE=1 npx expo export --platform web`. It's only self-contained with `expo.web.output: "single"` and `["expo-router", {"asyncRoutes": false}]`. Set those temporarily, then `git checkout -- app.json`. The bundle uses absolute `/_expo/...` and `/assets/...` paths.
- Expo Go on the user's phone can't reach this container (its IP is private). Phone testing happens on the user's computer.
- The first `npx expo lint` installs ESLint (new dev dependencies) and hits a blocked host, so ask before running it.
- Don't run `eas` commands here. They need an Expo login, `api.expo.dev` is blocked, and `eas go`, `eas build` and `eas submit` act on the user's Expo and Apple accounts.
