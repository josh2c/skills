# Host: plain terminal (manual mode)

Ghostty, iTerm, Terminal, WezTerm, an editor's terminal, or any session where you cannot start and read agent sessions yourself. Also the fallback for every other host whose preconditions fail. The owner starts each lane; you write the briefs and rule on the reports.

## Preconditions

None. `TERM_PROGRAM` names the terminal; record it in `LOG.md`.

## Start of session

Nothing to label.

## Start a lane

1. Write the brief to `<store>/briefs/<lane>.md` and make the lane home (`lanes.md`).
2. Give the owner one copy line per lane, in one block, built from `lanes.md` (Launch args, The task line), for example:
   ```
   cd <lane home> && env CLAUDE_CODE_SUBAGENT_MODEL=<subagent_model> claude --model <model> --effort <effort> "Read <brief path> and carry it out exactly. It is your whole task. Write your report to <report path>, then stop."
   ```
3. Ask the owner to open each lane in its own visible tab, named `<lane> · <owner> · <kind> · <pr or none>`. No background `claude -p` or tmux lanes.

## Check the banner

Ask the owner to confirm the model in the lane's banner when they start it. Record their answer in `STATUS.md`.

## Send

Write the message into `<lane>-next.md` and give the owner one copy line that points at it. One outstanding message per lane.

## Read

The report file. You cannot see the lane's screen; ask the owner for a paste only to diagnose a stuck lane.

## Wait

Never poll by hand. When your own harness has a background watch (Claude Code's Monitor tool), arm `python3 <skill>/scripts/watch-lanes.py --reports-only --reports <store>/reports` once; it prints a line when a report is written or changed, and every line wakes you. Re-arm it when it expires while lanes run. Otherwise end your turn; the owner tells you when a lane is done.

## Label

The owner names the tab. Nothing for you to run.

## Close

Tell the owner which lanes are ruled and can be closed.

## Lifecycle

A report file present: run Review. The owner says a lane stopped with no report: give one copy line asking for the report at its path. A second miss is a lane failure.
