# Rulesets

`protect-main.json` is the ruleset that protects `main`:

- A pull request is required, with 0 approvals and all conversations resolved. Merges are squash only.
- The `checks` CI job must pass on a branch that's up to date with `main`.
- History must stay linear. Force pushes and deletion are blocked.
- No one can bypass it.

It targets `~DEFAULT_BRANCH`, so it follows the default branch if that's ever renamed. Why 0 approvals: Claude sessions push as the founder's account, and GitHub never lets an author approve their own pull request. The founder's merge click is the review; the required check is the enforcement.

Claude cloud sessions can't create or edit rulesets (the GitHub proxy refuses those writes), so the founder imports this file by hand.

## When and how to import it

**Import it right after PR 1 is merged, and before PR 2 is merged. Never before PR 1 merges.** The ruleset requires the `checks` job, which arrives with PR 2's `.github/workflows/ci.yml`. A PR that has no CI, like PR 1, would wait forever for a check that never runs. PR 2 runs its own new workflow, so it reports `checks` and can merge.

1. Rename the default branch to `main`: **Settings → General → Default branch → pencil icon**.
2. Merge PR 1.
3. **Settings → Rules → Rulesets → New ruleset ▾ → Import a ruleset**, then choose `protect-main.json`. Check that it shows **Active** and targets the default branch, then save.
4. Check it from a terminal: `gh api repos/ryanklopfer/painless/rules/branches/main --jq '[.[].type] | sort'`. You should see `deletion`, `non_fast_forward`, `pull_request`, `required_linear_history` and `required_status_checks`.

## After import

- **The live ruleset on GitHub is the source of truth.** If you edit it in Settings, export it again (**⋯ → Export ruleset**) and commit the result here, so this file doesn't drift.
- If CI reports its check under a different name than `checks`, edit the ruleset's required check to match. Don't rename the job.
- **Escape hatch:** if a rule ever blocks a merge it shouldn't, the repo admin can set the ruleset's enforcement to **Disabled**, merge, and set it back to **Active**.
