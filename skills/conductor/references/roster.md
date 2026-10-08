# Roster

The roster holds the owner's choices for how lanes run. Model, effort and agent are the owner's decisions. Never choose, upgrade or downgrade one yourself.

- Global file: `~/.config/conductor/roster.toml`. Start from `templates/roster.toml`.
- Project override: `<store>/roster.toml`. A key there replaces the global key for that project.
- When neither file exists, copy the template to the global path and tell the owner.

## Keys

- `defaults.max_lanes`: lanes running at once. Review lanes count.
- `defaults.permission`: how workers handle approvals. `auto` maps per kind in `dispatch-herdr.md`. `manual` adds no flag, so lanes block on every approval and you raise each one as a gate.
- `defaults.isolation`: `nodal` or `worktree`. See `lanes.md`.
- `defaults.store`: where the project's conductor files live. Set an absolute private path for public repositories.
- `defaults.agent`: the agent every lane runs. Empty `model` or `effort` adds no flag, so the agent uses its own defaults.
- `defaults.agent.when`: what Jev reads to describe the default setup.
- `router.kind`: `none` (lanes run the default unless the owner names a setup) or `jev` (Jev picks among setups with a `when` line). `router.mode`: `live` or `shadow`. `router.floor` and `router.margin`: empty means Jev's own defaults. See `routing-jev.md`.
- `setups.<name>`: optional setups the owner writes, with `kind`, `model`, `effort`, `args` and `when`. With the Jev router, a setup with `when` can be picked for a brief. Without `when`, a lane uses it only when the owner names it.

- `helpers.reader.model`: the model for read-only helper subagents that summarise a finished lane's output. No `[helpers]` table means no helpers.

## Rules

- A lane runs the setup the owner named for it. Otherwise it runs the router's pick (`routing-jev.md`), or `defaults.agent` when the router is `none`, fails, or is unsure.
- In every plan, list each lane with the agent, model and effort it will run, so the owner can change them before dispatch.
- When you think a lane needs a different model or effort, say so as a gate with your reason. Do not apply it.
- Do not invent setups. Adding one is a roster edit the owner asks for.


## Owner rulings on models

- 2026-10-06, owner: "you are supposed to be only dispatching in opus model never fable". `defaults.agent.model = "opus"` in the global roster. Never leave `model` empty, because the owner's `~/.claude/settings.json` default is Fable and an empty value inherits it.
