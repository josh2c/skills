# Dispatch through herdr

Every worker is a real agent session in a herdr pane. The owner can watch it, attach to it, or stop it. This file maps each action pstack performs with the Agent tool to herdr commands. The installed binary is the authority on syntax: run `herdr <group>` with no subcommand to print a group's commands. Most commands return JSON. Read IDs from the responses, never predict them.

## Preconditions

- `test "${HERDR_ENV:-}" = 1`. If it fails, you are not inside herdr. Use manual mode (SKILL.md, Non-negotiables) and stop here.
- `herdr status` shows the server running. Do not rely on a feature newer than the server version.
- Never run `herdr server stop`. Never close a workspace, tab or pane you did not create.

## Action map

| pstack / Claude action | herdr equivalent |
|---|---|
| Spawn a subagent | Make the lane home (`references/lanes.md`), then `herdr tab create --workspace "$HERDR_WORKSPACE_ID" --cwd <lane home> --label <lane> --no-focus`. Read `.result.root_pane.pane_id`. Then `herdr agent start <lane>-<purpose> --kind <kind> --pane <pane> -- <launch args>`. Always a tab in the conductor's own workspace, never a new workspace, whatever the home-creation command opened (owner rule, 2026-10-06). |
| Choose the model | Never yours. Launch args come from the lane's setup in the roster (`defaults.agent`, or the setup the owner named). See Launch args below. |
| Send the task | `herdr agent prompt <name> "Read <brief path> and carry it out. Write your report to <report path>. Stop when the report is written."` The brief lives in a file, so the prompt stays one line. |
| Run in background, get notified | Arm the lane watcher with the Monitor tool (see Watching lanes below). Each lane change arrives as a notification. Do not poll by hand. |
| Read the result | Read `<report path>`. Do not trust `agent read` for the result: Claude Code renders on the alternate screen, so its scrollback is incomplete. Use `herdr agent read <name> --source recent-unwrapped --lines 120` only to diagnose a stuck lane. |
| Steer a running lane | Fold the change into `<lane>-next.md`, then one `agent prompt` that points at it. One outstanding message per lane. |
| List lanes | `herdr agent list`, plus `nodal ls` or `git worktree list`. |
| Stop a lane | `herdr agent send-keys <name> ctrl+c`. Close its tab with `herdr tab close <tab>` only after the report is in and the lane is ruled. |
| Parallel fan-out | One tab per lane in the same turn, up to `max_lanes`. A rolling window: refill as lanes finish. |

## Launch args

Build them from the lane's setup: `kind`, `model`, `effort`, `args`, plus `defaults.permission`. An empty value adds no flag. Extra `args` are appended last.

| kind | model | effort | permission `auto` |
|---|---|---|---|
| `claude` | `--model <model>` | `--effort <effort>` | `--permission-mode auto` |
| `codex` | `-m <model>` | `-c model_reasoning_effort=<effort>` | `-s workspace-write -a on-request` |
| `pi` | `--model <model>` | `--thinking <effort>` | none. Pi has no approval prompts. |
| `gemini` | `-m <model>` | none | `--approval-mode auto_edit` |
| other kinds | put flags in `args` | put flags in `args` | put flags in `args` |

`permission = "manual"` adds no permission flag. Any other value in `permission` is passed through to `claude --permission-mode`, and needs explicit `args` for other kinds. Check a kind's flags with `<cli> --help` before its first use and record a correction in the roster, not here.

## Watching lanes

The watcher is a script, not a model. It costs nothing while it waits.

- After the first lane starts, arm it once with the Monitor tool: command `python3 <skill>/scripts/watch-lanes.py --reports <store>/reports --workspace "$HERDR_WORKSPACE_ID"`, `timeout_ms` 1800000, description `conductor lanes`.
- It prints one line when a lane becomes idle, done, blocked or unknown, appears, disappears, or writes a report, and when herdr cannot be reached. Every line is a notification that wakes you.
- The Monitor expires after 30 minutes. Re-arm it while any lane is running. Never leave lanes running with no watcher armed.
- On a notification, finish the critical section you are in, then handle the lane per Lifecycle states. Use a helper to read its output when the roster sets one (Helpers below).

## Helpers

Helpers are the only in-process subagents allowed. They read and report. They never write code, answer a lane, or decide. Their model comes from `[helpers]` in the roster. Never choose it yourself.

- **reader**: when a lane finishes, spawn one Agent-tool subagent with `model` from `helpers.reader.model` and `run_in_background: true`. Give it the report path and the pane name. It returns at most ten lines: status, what changed, gates it ran with results, deviations, and anything that needs the conductor. You still verify by behaviour (Review playbook) before ruling.
- With no `[helpers]` table, read reports yourself.

## Workspace trust

Claude Code asks "Is this a project you trust?" the first time it opens in a folder. herdr reports that as `agent_not_ready` (blocked during startup). Every new lane home is a new folder, so this blocks every Claude lane until trust exists.

- Never answer the trust dialog yourself. It is the owner's call, and auto mode treats answering it as weakening security.
- Measured: an empty new folder under a trusted folder opens with no prompt, and Claude records trust for it. A folder outside any trusted folder prompts.
- Inferred, not yet proven: a lane home that carries its own `.claude/settings.json` with hooks (Nodal homes copy the project's hooks) prompts even under a trusted folder. Each such home has needed its own trust.
- When a lane blocks on the prompt, the watcher reports `lane blocked`. Tell the owner the pane name at once so the wait is short.
- After the owner answers a dialog, herdr can keep reporting `blocked` for a moment. Check `herdr agent get <name>` again before prompting. Proceed when it reads `idle`.

## Lifecycle states

`herdr agent get <name>` reports `idle`, `working`, `blocked`, `done` or `unknown`.

- `done` or `idle` with a report file present: run the Review playbook.
- `done` or `idle` with no report: read the pane with `agent read`. Send one prompt asking for the report at the path. A second miss is a lane failure.
- `blocked`: read the pane. A permission or approval dialog belongs to the owner. Never answer it. Raise it as a gate and name the pane. A question the brief, `SPEC.md` or `STANDING.md` already answers gets that answer through `agent prompt`. Any other question is a gate.
- `unknown`: not proof of completion. Read the pane before deciding.
- A wait that times out does not prove the prompt was lost. Read before resending.

## Failure and retry

- Startup fails (`agent_not_ready`): read the pane, fix the launch args, retry once.
- Lane dies or stalls: write a postmortem line in `LOG.md` (lane, failure mode, last evidence), then respawn fresh with consolidated scope. Two failures on one lane: stop the lane and replan around it.
- Retry by mode. A context or size limit gets a smaller scope. A tool error gets a different model. Unknown gets one retry.
