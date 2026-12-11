# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Claude Code notes

- **Verify** changes with the project skill [.claude/skills/verify/SKILL.md](.claude/skills/verify/SKILL.md): Expo web build + Playwright for the app, a headless agent for Claude config.
- **One conversation per job.** If a side job comes up, stop, write a short handoff note (what's done, what's decided, what's next) and ask the founder to start a new session for it.

## Cloud sessions

- **Expo:** `api.expo.dev` is blocked, so run the Expo CLI with `CI=1 EXPO_OFFLINE=1` and never run `eas`. On the founder's computer, `eas` is Ask first (see AGENTS.md). Phone testing in Expo Go happens on the founder's computer.
- **Expo docs:** `docs.expo.dev` is blocked too. Use the Expo MCP tools: `search_documentation` finds pages, `read_documentation` reads one. Versioned URLs work (`https://docs.expo.dev/versions/v<major>.0.0/...`); `llms.txt` does not. They go through `mcp.expo.dev`, which the "painless" cloud environment allows; the Default environment allows no outside hosts.
- **Supabase:** `supabase.com`, `api.supabase.com` and every `*.supabase.co` project are blocked (checked 2026-12-11). Read Supabase's docs from their source on GitHub (`raw.githubusercontent.com/supabase/supabase/master/apps/docs/content/guides/…`). Work against local Postgres or CI; the founder pushes migrations to the hosted projects.
- **Testing SQL here:** there's no Docker daemon, so `supabase start` and `supabase test db` can't run (checked 2026-12-11). Postgres 16 is installed at `/usr/lib/postgresql/16/bin`. It refuses to run as root and can't reach the root-only scratchpad, so run `initdb` and `pg_ctl` as the `postgres` user, with the data directory and socket under `/var/lib/postgresql` and a spare port. Delete the cluster afterwards. Stub `auth.users`, `auth.uid()` and the `anon`/`authenticated` roles to exercise RLS.
- **GitHub:** the GitHub proxy refuses changes to repo settings, rulesets and the default branch. Write click-by-click steps for the founder instead. Labels, issues and PRs work.
