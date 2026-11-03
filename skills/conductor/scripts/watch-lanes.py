#!/usr/bin/env python3
"""Watch herdr lanes and print one line each time a lane needs the conductor.

Run it under Claude Code's Monitor tool: every printed line wakes the conductor.
It uses no model and costs no tokens while it waits.

Prints when an agent becomes idle, done, blocked or unknown, when an agent appears
or disappears, when a report file appears or changes, and when herdr cannot be reached.
With --reports-only it watches the report folder alone, for hosts without herdr.
"""
import argparse
import json
import os
import subprocess
import sys
import time

ATTENTION = {"idle", "done", "blocked", "unknown"}


def emit(line):
    print(line, flush=True)


def agents(workspace):
    out = subprocess.run(["herdr", "agent", "list"], capture_output=True, text=True, timeout=10)
    if out.returncode != 0:
        raise RuntimeError(out.stderr.strip()[:200] or f"exit {out.returncode}")
    found = {}
    for a in json.loads(out.stdout)["result"]["agents"]:
        if workspace and a.get("workspace_id") != workspace:
            continue
        found[a["pane_id"]] = a
    return found


def label(a):
    return a.get("name") or a.get("terminal_title_stripped") or a.get("agent") or "agent"


def reports(folder):
    if not folder or not os.path.isdir(folder):
        return {}
    return {os.path.join(folder, f): os.path.getmtime(os.path.join(folder, f))
            for f in os.listdir(folder) if f.endswith(".md")}


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--reports", help="the store's reports/ folder")
    p.add_argument("--exclude-pane", default=os.environ.get("HERDR_PANE_ID"),
                   help="the conductor's own pane (default: $HERDR_PANE_ID)")
    p.add_argument("--workspace", help="only watch lanes in this herdr workspace")
    p.add_argument("--interval", type=float, default=2.0)
    p.add_argument("--duration", type=float, default=0, help="stop after N seconds (0 = run until killed)")
    p.add_argument("--reports-only", action="store_true", help="watch the report folder only; no herdr")
    args = p.parse_args()

    seen, files, down = {}, reports(args.reports), False
    started = time.monotonic()
    first = True
    while True:
        now = None
        if args.reports_only:
            if first:
                emit(f"watching reports in {args.reports}")
                first = False
        else:
            try:
                now = agents(args.workspace)
                for pane in (args.exclude_pane or "").split(","):
                    now.pop(pane.strip(), None)
                if down:
                    emit("herdr reachable again")
                    down = False
            except Exception as error:  # noqa: BLE001
                if not down:
                    emit(f"herdr unreachable: {error}")
                    down = True

        if now is not None:
            if first:
                busy = sum(1 for a in now.values() if a.get("agent_status") not in ATTENTION)
                emit(f"watching {len(now)} lanes ({busy} working)")
                first = False
            else:
                for pane, a in now.items():
                    old = seen.get(pane)
                    state = a.get("agent_status")
                    if old is None:
                        emit(f"lane appeared: {label(a)} ({pane}) {state}")
                    elif (old.get("agent_status") != state and state in ATTENTION
                          and not (old.get("agent_status") == "done" and state == "idle")):  # only "seen" changed
                        emit(f"lane {state}: {label(a)} ({pane}) was {old.get('agent_status')}")
                for pane, a in seen.items():
                    if pane not in now:
                        emit(f"lane gone: {label(a)} ({pane})")
            seen = now

        current = reports(args.reports)
        for path, mtime in current.items():
            if files.get(path) != mtime:
                emit(f"report {'updated' if path in files else 'written'}: {path}")
        files = current

        if args.duration and time.monotonic() - started >= args.duration:
            return 0
        time.sleep(args.interval)


if __name__ == "__main__":
    sys.exit(main())
