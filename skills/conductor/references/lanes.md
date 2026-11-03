# Lanes

A lane is one engineer, one isolated home, one branch. Writers always get their own home. Read-only lanes (review, research, simplify) work in the home they read, or the project root, and change nothing.

## Homes

Pick the isolation from `defaults.isolation` in the roster. `nodal` falls back to `worktree` when the project has no `nodal.toml` or `nodal` is not on the path.

### Git worktrees (`isolation = "worktree"`)

1. `git worktree add ../<repo>-<lane> -b <lane branch> <base>` from the project root. The herdr CLI host has its own form (`host-herdr-cli.md`).
2. Start the lane with that path as its folder, per the host file.
3. The engineer pushes the branch and opens no PR unless the brief says to. You open PRs (Review playbook, Ready).
4. After merge, `git worktree remove <path>`. Never pass `--force` without the owner.

### Nodal units (`isolation = "nodal"`)

A unit is a branch, a home cloned from the project, and the registry rows for both. `nodal ls` on the project is the lane board; `STATUS.md` mirrors it.

1. From the project root: `nodal new "<objective>" --name <lane> --json`. Read the home path from the JSON. Add `--from <branch>` when the lane builds on unmerged work.
2. Start the lane with the home as its folder.
3. The brief tells the engineer to run every command through `nodal run -- <cmd>`, push, then `nodal done <lane>`.
4. The report includes the verbatim `nodal show <lane>` and the output of `nodal reclaim <lane> --check`. Run the same check yourself before you say "reclaim".
5. After the owner merges, `nodal reclaim <lane>`. When a lane is abandoned, leave `nodal handoff "<what is here and why>" --unit <lane>` first.

## Launch args

Build the launch command from the lane's setup (its role in the roster, or the setup the owner or Jev picked): `kind`, `model`, `effort`, `subagent_model`, `args`, plus `defaults.permission`. `model` and `subagent_model` are always present; a setup missing either is not dispatched. `effort = "default"` adds no effort flag. Extra `args` go last.

| kind | model | effort | subagent model | permission `auto` |
|---|---|---|---|---|
| `claude` | `--model <model>` | `--effort <effort>` | env `CLAUDE_CODE_SUBAGENT_MODEL=<subagent_model>` | `--permission-mode auto` |
| `codex` | `-m <model>` | `-c model_reasoning_effort=<effort>` | brief only | `-s workspace-write -a on-request` |
| `pi` | `--model <model>` | `--thinking <effort>` | brief only | none (pi has no approval prompts) |
| `gemini` | `-m <model>` | none | brief only | `--approval-mode auto_edit` |
| other kinds | flags in `args` | flags in `args` | brief only | flags in `args` |

For `claude`, the subagent model is enforced by the environment variable, and the brief states it too. For every other kind, the brief's MODELS line is the only control, so say in the plan that it is not enforced. `permission = "manual"` adds no permission flag; any other value is passed to `claude --permission-mode`. Check a kind's flags with `<cli> --help` before its first use and record a correction in the roster, not here.

A `claude` lane launch, as an argv:

```
["env", "CLAUDE_CODE_SUBAGENT_MODEL=<subagent_model>", "claude", "--model", "<model>", "--effort", "<effort>", "--permission-mode", "auto"]
```

## The task line

Every lane gets the same one-line first message, so the brief stays the only source:

```
Read <abs brief path> and carry it out exactly. It is your whole task. Write your report to <abs report path>, then <the host's notify step>.
```

## Naming

- Lane IDs are short and ordered: `e0` (pilot), `e1`, `e2`. A follow-up on the same work is `e1b`.
- The lane's name on the host is `<lane_prefix><lane>-<purpose>`, for example `e1-build`, `e1-review`. Keep it within `[a-z][a-z0-9_-]{0,31}`.
- Branches follow the project's convention from `STANDING.md`.
