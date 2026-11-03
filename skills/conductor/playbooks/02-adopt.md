# 02 Adopt

No store, but the project already keeps its own rules, decisions or status (rulings, standing orders, a universal rules page, handoffs, status notes, an older coordinator page). Build a store that points at those files. Never copy their content: two copies drift, and the project's file stays the source.

1. Inventory. List every candidate file with its path, its last change (`git log -1` or the file date), and what it holds: `rules` (standing orders), `decisions` (rulings, decisions with dates), `status` (lane or PR state, handoff notes), `spec` (goals, plans). Include files outside the repository only when the owner names them.
2. Choose the store path per SKILL.md (Store). Check the repository's visibility with `gh repo view --json visibility`. Public means a private store path, and the pointer goes in the global roster's `[projects]` table. Raise the path as a gate when it is not obvious.
3. Detect the host per SKILL.md (Host). Confirm it with the owner in the same round as step 2's gate.
4. Create the store from `templates/`: `roster.toml`, `STANDING.md`, `SPEC.md`, `STATUS.md`, `LOG.md`, and empty `briefs/` and `reports/`. Set `host` in `roster.toml`. Keep the template's owner defaults (the `plan` role) and leave every other role's model empty; the owner confirms or fills them all in step 8.
5. Map by reference. Under `## Adopted sources` in each store file, add one line per source file: its absolute path, its kind, the date you read it, and what part binds. For example, in `SPEC.md`: "Decisions before <date> live in `<path>` (R1 to R19). New decisions continue there, not here." in `STANDING.md`: "`<path>` binds every lane. Briefs point at it beside this file." Do not paste a rule or a decision.
6. Name the conflicts. Where two sources disagree, or a source contradicts live state (a status note that names a merged PR as open), write the conflict as a gate with both quotes and your recommendation. Do not resolve it yourself.
7. Name the process files. A source that describes a process (how to brief, how to dispatch, who merges) is history unless the owner says it still binds. List those files in the gate round so the owner can say which rules carry over.
8. Ask the owner, in one round: the host, the store path, the models for each role in `[roles]`, the conflicts, and which process rules carry over. Then wait.
9. Record each answer: models and host in `roster.toml`, carried-over rules as `STANDING.md` lines that point at their source, decisions in the project's own decision file when it has one (else `SPEC.md`).
10. Append the first `LOG.md` entry: the sources mapped, the answers, steps skipped with reasons.
11. Reconcile `STATUS.md` with live state per `playbooks/01-resume.md` step 8. Then run Discovery for anything still open, or Checkpoint when the spec is settled.

**Reply:** sources found and how each is mapped, conflicts, the gate round, the table, `YOUR NEXT ACTION:`.
