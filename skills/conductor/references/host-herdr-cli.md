# Host: herdr CLI

The older terminal multiplexer (`herdr`, not the Herdr app's `hc`). Every lane is an agent session in a herdr pane. The installed binary is the authority on syntax: run `herdr <group>` with no subcommand to print a group's commands. Most commands return JSON. Read IDs from the responses; never predict them.

## Preconditions

- `test "${HERDR_ENV:-}" = 1`. If it fails, you are not inside herdr: use `host-terminal.md`.
- `herdr status` shows the server running. Do not rely on a feature newer than the server version.
- Never run `herdr server stop`. Never close a workspace, tab or pane you did not create.

## Start of session

Nothing to label. Note `$HERDR_WORKSPACE_ID` and `$HERDR_PANE_ID` (your own pane) in `LOG.md`.

## Start a lane

1. Make the home (`lanes.md`). For a worktree, herdr has its own command: `herdr worktree create --cwd <project root> --branch <lane branch> --base <base> --label <lane> --no-focus`. It also opens a workspace of its own. Do not use it: close it with `herdr workspace close <id>` (you created it), and run the lane as a tab in your workspace.
2. `herdr tab create --workspace "$HERDR_WORKSPACE_ID" --cwd <lane home> --label <lane name> --no-focus`. Read `.result.root_pane.pane_id`.
3. `herdr agent start <lane name> --kind <kind> --pane <pane> -- <launch args>`, with launch args from `lanes.md` (Launch args), always carrying the model. For `claude`, set the subagent model through the args, for example `-- env CLAUDE_CODE_SUBAGENT_MODEL=<subagent_model> ...` if your herdr version runs args as a command; otherwise state it in the brief only and say so in the plan.
4. `herdr agent prompt <lane name> "<task line>"`, with the task line from `lanes.md`.
5. Arm the watcher (Wait, below) once for all lanes, not once per lane.

## Check the banner

`herdr agent read <lane name> --source recent-unwrapped --lines 40`. Confirm the model. Wrong model: stop the lane and start again.

New folders show Claude Code's trust dialog; herdr reports it as `agent_not_ready` or `blocked`. Never answer it. Before a batch, list every new lane home in one gate. When a lane still blocks, tell the owner the pane at once. After the owner answers, check `herdr agent get <name>` again before prompting; proceed when it reads `idle`.

## Send

`herdr agent prompt <name> "<one line>"`. One outstanding message per lane; steering goes into `<lane>-next.md`.

## Read

The report file. Do not trust `agent read` for the result: Claude Code renders on the alternate screen, so its scrollback is incomplete. Use `herdr agent read <name> --source recent-unwrapped --lines 120` only to diagnose a stuck lane.

## Wait

The watcher is a script, not a model. It costs nothing while it waits.

- After the first lane starts, arm it once with Claude Code's Monitor tool: command `python3 <skill>/scripts/watch-lanes.py --reports <store>/reports --workspace "$HERDR_WORKSPACE_ID"`, `timeout_ms` 1800000, description `conductor lanes`.
- It prints one line when a lane becomes idle, done, blocked or unknown, appears, disappears, or writes a report, and when herdr cannot be reached. Every line wakes you.
- Re-arm it when it expires while any lane runs. Never leave lanes running with no watcher armed.

## Label

The tab label and the agent name carry the lane name. Nothing more to run.

## List lanes

`herdr agent list`, plus `nodal ls` or `git worktree list`.

## Close

Stop a lane: `herdr agent send-keys <name> ctrl+c`. Close its tab with `herdr tab close <tab>` only after the report is in and the lane is ruled.

## Lifecycle

`herdr agent get <name>` reports `idle`, `working`, `blocked`, `done` or `unknown`.

- `done` or `idle` with a report file: run Review.
- `done` or `idle` with no report: read the pane, send one prompt asking for the report at its path. A second miss is a lane failure.
- `blocked`: read the pane. A permission or approval dialog belongs to the owner: raise it as a gate and name the pane. A question the brief, `SPEC.md` or `STANDING.md` already answers gets that answer through `agent prompt`. Any other question is a gate.
- `unknown`: not proof of completion. Read the pane before deciding.
- Startup fails (`agent_not_ready`): read the pane, fix the launch args, retry once.
- A lane dies or stalls: a postmortem line in `LOG.md`, then a fresh lane with consolidated scope. Two failures on one lane: stop it and replan. A context or size limit gets a smaller scope; a tool error gets a gate for a different setup; unknown gets one retry.
