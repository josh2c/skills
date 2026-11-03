# Lineage

Conductor evolves from pstack. pstack leads, so check these sources when it updates and pull in what still fits. Pinned against pstack-claude 0.9.67, which tracks upstream `cursor/plugins/pstack` at `e43c7ee` (v0.15.9).

| Conductor part | pstack source | What changed |
|---|---|---|
| Role: own the program, never the code | `poteto-mode/playbooks/orchestrate.md` (Roles) | Workers are host lanes, not Agent-tool subagents. |
| Setup: resume, adopt, new project | `poteto-mode/playbooks/session-pickup.md` | Adds detection of an existing store, adopting a project's own rule files by reference, and a host per project. |
| Host adapter | `poteto-mode/references/pi-tools.md`, `codex-tools.md` | One `host-<name>.md` per host, each with the same sections. |
| The brief | `orchestrate.md` (The brief) | Adds MODELS, RULES, PARTS, INVESTIGATE, INVARIANTS, STOP WHEN, NOTIFY and a report file path. |
| Lane contract | `orchestrate.md` (Workers) | One shared `lane.md` the brief points at. |
| Standing orders | `orchestrate.md` (Store layout, `preferences.md`) | Each line carries date, status and source; briefs pin it by commit. |
| Pilot lane | `orchestrate.md` (Steps 3) | Same rule. Lane `e0`. |
| Queue discipline | `orchestrate.md` (Queue and drain) | The host's wait replaces completion notifications. |
| Verdict ladder | `orchestrate.md` (Verification) | Same levels, kept in `STATUS.md` instead of `ledger.tsv`. |
| Liveness and retry | `orchestrate.md` (Liveness and failure) | Applied to host lanes. |
| Escalation and gates | `orchestrate.md` (Escalation), `poteto-mode/SKILL.md` (AskUserQuestion trigger) | Gates go in every reply, not `gates.md`. |
| Plan | `poteto-mode/playbooks/multi-phase-plan.md` | Sprint lanes, not one PR per box. |
| Autonomy and pause list | `poteto-mode/SKILL.md` (Autonomy) | Merges also pause. |
| Fresh agents with consolidated scope | `poteto-mode/SKILL.md` (Subagents) | Applied to lanes and `<lane>-next.md`. |
| Reply style | `poteto-mode/SKILL.md` (Writing the reply) | Adds the implementation table and `YOUR NEXT ACTION:`. |
| Design bakeoff | `skills/arena`, `skills/architect` | Two or three `plan` lanes on the same brief. |
| Independent review | `skills/interrogate` | A fresh review lane. |
| Retro and recall | `skills/recall`, `skills/reflect` | Corrections counted in `FRICTION.md`. |
| Model per role | `skills/setup-pstack`, `models.json` | Replaced. The roster names a model and a separate subagent model per role; the conductor never picks. |

Not from pstack: the implementation table, one outstanding message per lane, sprint-sized lanes, the simplification review, and Nodal units come from the owner's own coordinator practice. The decision map layout comes from Matt Pocock's `wayfinder`. Store isolation from memory comes from OpenClaw's per-agent workspaces.

Left out on purpose: the `orch` CLI, Graphite stacks, ten-lane live swarms, and Cursor-only automations.
