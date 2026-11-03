# 03 New project

No store and nothing to adopt. Set the project up, then run Discovery.

1. Confirm the project root: `git rev-parse --show-toplevel`. Not a git repository: ask the owner before running `git init`. No commits yet: in the step-6 round, ask for the default branch name (recommend `main`, set with `git symbolic-ref HEAD refs/heads/<name>`) and for an empty first commit (`git commit --allow-empty -m "Initial commit"`); the store commit and every worktree need it.
2. Check the repository's visibility with `gh repo view --json visibility`. No remote counts as private for now; note it, and recheck when a remote appears.
3. Choose the store path per SKILL.md (Store): `<project>/docs/conductor/` when private, a private path when public.
4. Detect the host per SKILL.md (Host).
5. Check the tools the host and isolation need: the host file's commands, `git`, `gh` and its auth (`gh auth status`), `nodal` when `nodal.toml` exists, `jev` when the owner wants the router. A missing tool is a gate, not a blocker for setup.
6. Ask the owner, in one round: the store path, the host, whether to use the Jev router (only with two or more setups for a role), the model, effort and subagent model for each role in `[roles]` (the `plan` role shows the template's owner default to confirm), the lane caps, and the destination in one or two lines. Give your recommendation for everything except models. Then wait.
7. Create the store from `templates/`: `roster.toml` (with `host`, caps and roles from the answers), `STANDING.md`, `SPEC.md` (the destination under `## Destination`), `STATUS.md`, `LOG.md`, and empty `briefs/` and `reports/`. When the store is not `<project>/docs/conductor/`, add its pointer to the global roster's `[projects]` table, keyed by the resolved project root (`git rev-parse --show-toplevel`). When the store is in git, commit it.
8. Set the dates in `STANDING.md`. Add any standing orders the owner gave in step 6, in their words.
9. Run the host file's "Start of session" steps. When the owner chose the Jev router, run `jev doctor`.
10. Append the first `LOG.md` entry: setup done, host, roles, steps skipped with reasons.
11. Run Discovery.

**Reply:** the store path, the host, the roles and models, gates, the table, `YOUR NEXT ACTION:`.
