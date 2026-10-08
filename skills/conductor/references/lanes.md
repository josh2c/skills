# Lanes

A lane is one engineer, one isolated home, one branch. Writers always get their own home. Read-only lanes (review, research) work in the home they read, or the project root, and change nothing.

Pick the isolation from `isolation` in the roster. `nodal` falls back to `worktree` when the project has no `nodal.toml` or `nodal` is not on the path.

## Nodal units (`isolation = "nodal"`)

A unit is a branch, a home cloned from the project, and the registry rows for both. `nodal ls` on the project is the lane board. `STATUS.md` mirrors it.

1. From the project root: `nodal new "<objective>" --name <lane> --json`. Read the home path from the JSON. Add `--from <branch>` when the lane builds on unmerged work.
2. Open the lane's tab with `--cwd <home>`.
3. The brief tells the engineer to run every command through `nodal run -- <cmd>`, push, then `nodal done <lane>`. The unit then reads `review` in `nodal ls`.
4. The engineer stops after `nodal done` and leaves no process running in the home. The report includes the verbatim `nodal show <lane>` and the output of `nodal reclaim <lane> --check` from the installed binary.
5. Before you say "reclaim", run the same `--check` yourself. A process the engineer left behind is a report defect.
6. After the owner merges, run `nodal reclaim <lane>`. When a lane is abandoned, leave a `nodal handoff "<what is here and why>" --unit <lane>` first.

When the project is Nodal itself, gates must not touch the live registry. Use the gate form in that project's `STANDING.md`.

## Git worktrees (`isolation = "worktree"`)

1. `herdr worktree create --cwd <project root> --branch <lane branch> --base <base> --label <lane> --no-focus`. It makes the worktree, and also a herdr workspace of its own. Do not use that workspace. Every lane runs as a tab in the conductor's workspace (`$HERDR_WORKSPACE_ID`) so the owner sees all lanes next to the conductor: `herdr tab create --workspace "$HERDR_WORKSPACE_ID" --cwd <worktree path> --label <lane> --no-focus`, then start the agent in that tab's root pane. Close the workspace the worktree command opened (`herdr workspace close <id>`); you created it, so closing it is allowed. (Owner, 2026-10-06: "you should have started the terminal within this workspace".)
2. Without herdr worktrees: `git worktree add ../<repo>-<lane> -b <lane branch> <base>`, then a tab with that cwd.
3. The engineer pushes the branch and opens no PR unless the brief says to. You open PRs with the /pull-request skill.
4. After merge, remove the worktree with `herdr worktree remove --workspace <id>` or `git worktree remove`. Never pass `--force` without the owner.

## Naming

- Lane IDs are short and ordered: `e0` (pilot), `e1`, `e2`, and so on. A follow-up on the same work is `e1b`.
- herdr agent names are `<lane>-<purpose>`, for example `e1-build`, `e1-review`. They must match `[a-z][a-z0-9_-]{0,31}`.
- Branches follow the project's convention from `STANDING.md`.
