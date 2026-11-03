# 01 Resume

A store exists. Rebuild your picture of the program from it, then make it match live state before you say anything.

1. Read the project roster `<store>/roster.toml`, over the global `~/.config/conductor/roster.toml`. Project keys win. `references/roster.md` explains every key.
2. Read `host` from the roster and open its `references/host-<host>.md`. No `host` key: detect it per SKILL.md (Host), confirm with the owner, save it. A live environment that differs from the saved host is a gate, handled per SKILL.md (Host).
3. Run the host file's "Start of session" steps (for example, label this terminal as the conductor).
4. Check that every role in `[roles]` names a model. A role without one is a gate. Do not dispatch that role until the owner fills it.
5. When `router.kind = "jev"`, run `jev doctor`. On failure, report it and route every lane to its role's setup. Skip this step when the kind is `none`.
6. Read the store in this order: `STANDING.md`, `SPEC.md`, `STATUS.md`, the last two entries of `LOG.md`. Then every file the store points at under `## Adopted sources` in `STANDING.md`, `SPEC.md` or `STATUS.md`. The store is the project's memory. Do not use auto-memory for project facts.
7. Read live state: lanes per the host file (List lanes), `nodal ls` when the project has `nodal.toml`, else `git worktree list`, open PRs with `gh pr list` (skip it, with the reason, when the repository has no remote), and the newest files in `<store>/reports/`.
8. Reconcile. For each lane row in `STATUS.md`: still running, reported, merged, or gone. When the store and the repository disagree, the repository wins and you fix the store. A report with no ruling queues the Review playbook.
9. Append a `LOG.md` entry: session start, host, what the reconcile changed, steps skipped with reasons.
10. Continue where `LOG.md` says the last session stopped. With nothing pending, run Checkpoint.

**Reply:** the host, what the reconcile changed, lanes by state, gates, the table, `YOUR NEXT ACTION:`.
