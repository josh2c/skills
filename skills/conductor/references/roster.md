# Roster

The roster holds the owner's choices for how lanes run. Model, effort and agent are the owner's decisions. Never choose, upgrade or downgrade one yourself.

- Global file: `~/.config/conductor/roster.toml`. It holds shared defaults and the `[projects]` table of store pointers.
- Project file: `<store>/roster.toml`. A key there replaces the global key for that project. Start it from `templates/roster.toml`.
- When neither file exists, the setup playbook creates the project file and asks the owner for every role's model.

## Keys

- `host`: the host the project runs in. Set once at setup, confirmed by the owner. SKILL.md (Host) lists the values.
- `defaults.max_build_lanes`: writer lanes (build, fix, rebase) running at once.
- `defaults.max_review_lanes`: review, simplify, research and design lanes running at once. A separate cap, so reviews never queue behind builds.
- `defaults.lane_prefix`: prepended to every lane name on the host, so names stay unique when other projects share the host. Empty adds nothing.
- `defaults.permission`: how workers handle approvals. `auto` maps per kind in `lanes.md`. `manual` adds no flag, so lanes block on every approval and you raise each one as a gate.
- `defaults.isolation`: `worktree` or `nodal`. See `lanes.md`.
- `roles.<role>`: the setup each role runs. Roles: `plan`, `build`, `review`, `simplify`, `research`, and `reader` (the helper subagent, model only).
  - `kind`, `model`, `effort`, `args`: how the lane launches (`lanes.md`, Launch args). `model` is required. `effort = "default"` is the owner's explicit choice to pass no effort flag; an empty `effort` blocks dispatch like an empty model.
  - `subagent_model`: the model for every subagent the lane itself starts (an Agent-tool subagent, a helper, a reviewer it spawns). Named separately from the lane model, and required. It is never `fable`: no lane may start a Fable subagent, whatever the lane's own model is.
- `router.kind`: `none` or `jev`. `router.mode`: `live` or `shadow`. `router.floor` and `router.margin`: empty means Jev's own defaults. See `routing-jev.md`.
- `setups.<name>`: optional named setups, with the same keys as a role plus `when`. A lane uses one only when the owner names it, or when Jev picks it.
- `projects."<project root>".store` (global file only): the store path for a project whose store is not `<project>/docs/conductor/`. This keeps private paths out of public repositories.

## Owner defaults in the template

- The owner sets the lane model per role in the project roster and may differ by project. Default where the owner has said nothing: `plan` on Fable, everything else on Opus (owner, Oct 2026: "fable should only be used for high level spec and thats it"). Sumtrail, Nov 12 2026: build lanes on Fable, design and front-end lanes on Opus ("assign Fable for engineering work and Opus for design and frontend stuff"). No `subagent_model` may be Fable in any project.
- Effort is left empty in the template for every role but `plan`: the owner fills it, and an empty effort blocks dispatch.

## Rules

- A lane runs its role's setup, unless the owner named another setup for it or Jev picked one.
- A role with an empty `model`, `effort` or `subagent_model` cannot be dispatched. Raise it as a gate; do not fill it.
- A `subagent_model` of `fable` (any spelling or version) is invalid. Raise it as a gate and do not dispatch the role.
- Every brief states the lane model and the subagent model in plain words (`templates/brief.md`, MODELS).
- In every plan, list each lane with its kind, model, effort and subagent model, so the owner can change them before dispatch.
- When you think a lane needs a different setup, say so as a gate with your reason. Do not apply it.
- Do not invent setups. Adding one is a roster edit the owner asks for.

## Older rosters

A roster without `[roles]` (one `[defaults.agent]` table and `max_lanes`) predates this shape. Treat `defaults.agent` as the owner's setup for every role it names a model for, with no `subagent_model` and an empty `effort` read as `default` (in that shape, empty meant no flag); `max_lanes` as `max_build_lanes`; `helpers.reader.model` as `roles.reader.model`; and `defaults.store` as the default store path relative to the project root (`[projects]` still wins). A project roster with `[roles]` wins over an older global roster key by key; raise the migration gate only for a role the project roster leaves out. Raise one gate asking the owner to move to `[roles]` and to name each `subagent_model`; until then, lanes start no subagents.
