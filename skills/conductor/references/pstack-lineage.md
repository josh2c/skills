# Lineage

Conductor evolves from pstack. pstack leads, so check these sources when it updates and pull in what still fits. Pinned against pstack-claude 0.9.67, which tracks upstream `cursor/plugins/pstack` at `e43c7ee` (v0.15.9).

| Conductor part | pstack source | What changed |
|---|---|---|
| Role: own the program, never the code | `poteto-mode/playbooks/orchestrate.md` (Roles) | Workers are herdr panes, not Agent-tool subagents. |
| The brief | `orchestrate.md` (The brief) | Adds PARTS, INVESTIGATE, INVARIANTS, STOP WHEN, and a report file path. |
| Standing orders | `orchestrate.md` (Store layout, `preferences.md`) | Each line carries date, status and source. |
| Pilot lane | `orchestrate.md` (Steps 3) | Same rule. Lane `e0`. |
| Queue discipline | `orchestrate.md` (Queue and drain) | Background `herdr agent wait` replaces completion notifications. |
| Verdict ladder | `orchestrate.md` (Verification) | Same levels, kept in `STATUS.md` instead of `ledger.tsv`. |
| Liveness and retry | `orchestrate.md` (Liveness and failure) | Applied to panes. |
| Escalation and gates | `orchestrate.md` (Escalation), `poteto-mode/SKILL.md` (AskUserQuestion trigger) | Gates go in every reply, not `gates.md`. |
| Plan | `playbooks/multi-phase-plan.md` | Sprint lanes, not one PR per box. No ten-lane live swarm. |
| Autonomy and pause list | `poteto-mode/SKILL.md` (Autonomy) | Merges also pause. |
| No is acceptable | `poteto-mode/SKILL.md` (Autonomy) | Same. |
| Fresh agents with consolidated scope | `poteto-mode/SKILL.md` (Subagents) | Applied to lanes and `<lane>-next.md`. |
| Reply style | `poteto-mode/SKILL.md` (Writing the reply) | Adds the implementation table and `YOUR NEXT ACTION:`. |
| Design bakeoff | `skills/arena`, `skills/architect` | Two or three design lanes on the same brief, on setups the owner names. |
| Independent review | `skills/interrogate` | A fresh review lane. Cross-family only when the owner sets it up. |
| Runtime mapping | `poteto-mode/references/pi-tools.md`, `codex-tools.md` | `references/dispatch-herdr.md` is the herdr equivalent. |
| Model per role | `skills/setup-pstack`, `models.json` | Replaced. `roster.toml` holds only the owner's setups. Jev (`jev route-to`) picks among them per brief; the conductor never picks. |

Not from pstack: the implementation table, one outstanding message per lane, sprint-sized lanes, the simplification review, and Nodal units come from the owner's own coordinator practice. The decision map layout comes from Matt Pocock's `wayfinder`. Store isolation from memory comes from OpenClaw's per-agent workspaces.

Left out on purpose: the `orch` CLI, Graphite stacks, ten-lane live swarms, and Cursor-only automations.
