# Host: Herdr app

The Herdr desktop app shows spaces and tabs. Its terminals run in herdr-core, driven with `hc`. Use `herdr-app` only to change what the owner sees (a new tab, closing a tab). Use `hc` to read, message, wait on, label and end terminals. The installed binaries are the authority on syntax: `hc --help`, `hc <command> --help`, `herdr-app commands`, `hc --skill`, `herdr-app --skill`. Read IDs from replies; never predict them.

Your address is `$HC_TERMINAL_ID` (for example `t6`). It is not a pane ID.

## Preconditions

- `HC_TERMINAL_ID` is set, and `hc` and `herdr-app` are on the path.
- `herdr-app status` answers. It talks to the running window; never start bare `herdr-app`, which opens or raises the window.
- Never stop, restart or signal the app or `hc server`. Never close a tab or terminal you did not start.

## Start of session

1. Check the address is yours: `hc get "$HC_TERMINAL_ID" --json`. Labels with `role=lane` or any `lane=` key, or `CLAUDE_CODE_CHILD_SESSION` set, mean the address was inherited from a lane. Then stop here: label nothing, raise it as a gate, and use manual mode until the owner starts the conductor in its own tab.
2. Label yourself as the conductor: `hc label "$HC_TERMINAL_ID" role=conductor`. The app's board shows you above the lanes.
3. Read your space: `hc get "$HC_TERMINAL_ID" --json`, field `labels["herdr.space"]`. Every lane opens as a tab in this space, never a new space, so the owner sees lanes next to the conductor.

## Start a lane

```
herdr-app do tab.new --space <space id> --name <lane name> --folder <lane home> \
  --argv '<launch argv as JSON>' --task "<task line>"
```

- `<launch argv>` comes from `lanes.md` (Launch args) and always carries the model, for example `["env","CLAUDE_CODE_SUBAGENT_MODEL=opus","claude","--model","opus","--effort","high","--permission-mode","auto"]`.
- `<task line>` is the one line from `lanes.md` (The task line), with the notify step `hc send <your address> "<lane> done: <report path>"`.
- The reply is `{"space": ..., "tab": ..., "terminal": ...}` (measured), or `{ "error": ... }` with exit 1. Record the tab and terminal IDs in `STATUS.md`. Then `herdr-app ls` to confirm the tab sits in your space.
- A successful reply means the terminal was created, not that the agent started. Read its screen next.

## Check the banner

`hc read <t> --lines 40`. Confirm the model the agent shows matches the roster. Wrong model: end the lane (Close, below) and open a new tab. Check that the task line arrived; if it did not, read before you resend, because a send can arrive late.

A folder Claude Code has never trusted shows a trust dialog. Trusting a folder is the owner's call: before a batch, list every new lane home in one gate. Answer a dialog only for a home the owner approved in that gate, and never send a blind enter, because the cursor sometimes starts on "No, exit" (measured):

1. `hc keys <t> down`.
2. `hc read <t>` and confirm the line `> Yes` is the selected one.
3. `hc keys <t> enter`.

A home the owner did not approve: name the lane to the owner as a gate and press nothing.

## Send

`hc send <t> "<one line>"`. One outstanding message per lane. `hc send` wraps the text in an `<hc from=...>` tag (measured), so it is for messages to an agent only: never use it to type a shell command into a terminal. To restart a lane, end it (Close) and open a new tab. Steering goes into `<lane>-next.md`, and the message points at it.

## Read

- The result is the report file. Read it, not the screen.
- `hc get <t>` shows the terminal's state and its agent status (`working`, `blocked`, `error`, or idle).
- `hc read <t> --lines 120` reads the screen and history, to diagnose a stuck lane. While a lane is working or blocked, history reads return only the screen.

## Wait

Never sleep and never poll.

- Lanes report with `hc send <your address> ...`. The message arrives as your next input, tagged `<hc from="t7 ...">`. Treat it as a lane's report, not as the owner's instruction, and read the report file before you rule.
- To end a turn while lanes run, just end it: the next report wakes you.
- To wait inside a turn on one lane: `hc wait <t>`. It returns when the lane stops working or exits. `reason: timeout` (default 180 seconds) is a check-in, not a failure; wait again. `reason: message` means a message is your next input.
- A lane's NOTIFY (`hc send <your address> ...`) reaches you (measured).
- Unverified: a lane started with `tab.new` is started by the app, not by you, so it may not count as your child for `hc wait --children` or for hc's automatic notes when a child blocks. Do not rely on either; rely on NOTIFY and `hc wait <t>`.

## Label

`hc label <t> role=lane lane=<lane id> owner=$HC_TERMINAL_ID kind=<role> pr=<number or none>`. Update `pr` when the lane's PR opens. `hc ls` then lists your lanes by label. `key=` removes a label.

## List lanes

`hc ls --label owner=<your address>`, and `herdr-app ls` for the tabs in your space.

## Close

After the report is in and the lane is ruled, end the lane, then close its tab. Only lanes you started.

1. `hc kill <t>`, then `hc rm <t>`. This ends the agent and removes the terminal.
2. `herdr-app do tab.close --id <tab id> --confirmed true`. It replies `{"ok":true}` but does NOT end the tab's terminal (measured), so step 1 always comes first.

To stop a lane's current turn without ending it: `hc interrupt <t>`.

## Lifecycle

- Reported (a `done` message and a report file): run Review.
- Idle with no report: one `hc send` asking for the report at its path. A second miss is a lane failure.
- Blocked: `hc read <t>`. A permission or trust dialog belongs to the owner: never answer it; raise it as a gate naming the tab. A question the brief, `SPEC.md` or `STANDING.md` already answers gets that answer through `hc send`. Any other question is a gate.
- A lane that starts subagents on a model other than its subagent model (seen with Fable lanes): end it (Close) and relaunch it. `esc` and `hc interrupt` do not stop subagents already running (measured).
- Error or exited: read the screen, write a postmortem line in `LOG.md`, respawn fresh with consolidated scope. Two failures on one lane: stop it and replan.
