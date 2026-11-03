# Host: Grok Bot app (stub)

Status: stub. No command below has been run from a conductor. Until the open questions are answered, use manual mode (`host-terminal.md`) for every action, and tell the owner the host is a stub.

## What is known (read from the installed app, 2026-11-03)

- A macOS desktop app at `/Applications/Grok Bot.app`, version 0.78.1, built on Electron.
- It registers the URL schemes `grokbot://` and `sand://` (its `Info.plist`).
- It ships a helper app, `Grok Bot Computer Use.app`, and keeps its state under `~/Library/Application Support/Grok Bot/`.
- It installs no command-line tool on the path (`grok`, `grok-bot` and `sand` are not found), and the bundle carries no user documentation.

## Detect

No environment signal is known. The owner says the conductor runs in Grok Bot; you confirm and save `host = "grok-bot"`.

## Start a lane, send, read, wait, label, close

Per `host-terminal.md` until the questions below are answered.

## Open questions

1. Can a running session start another agent session, and with which command or URL?
2. Can a session message another session, so a lane can report to the conductor?
3. Can a session read another session's output, and wait on it without polling?
4. Does the app set an environment variable in sessions it runs, so the host can be detected?
5. How does a session choose its model, and its subagents' model? Every lane launch must carry the model.
6. Do new folders need a trust step, and who answers it?
