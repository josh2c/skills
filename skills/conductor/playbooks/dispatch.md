# Dispatch

Start lanes in herdr and keep the window full. Commands are in `references/dispatch-herdr.md` and `references/lanes.md`.

1. Check the preconditions in `dispatch-herdr.md`. Outside herdr, switch to manual mode and give the owner one copy line per brief.
2. Start the pilot `e0` alone. Do not start other writer lanes until its report is reviewed and the template is corrected. Lanes of near-identical cheap units skip the dedicated pilot: the first unit is the pilot.
3. For each ready lane, in one turn, up to `max_lanes`:
   1. Make the lane home (Nodal unit or worktree).
   2. Open its tab with the home as cwd and `--no-focus`.
   3. `herdr agent start <lane>-<purpose> --kind <kind> --pane <pane> -- <launch args>`, with the setup the plan listed for this lane, including any owner override.
   4. `herdr agent prompt` with the one-line pointer to the brief and the report path.
   5. Make sure the lane watcher is armed (`references/dispatch-herdr.md`, Watching lanes). Arm it once for all lanes, not once per lane.
   6. Add the lane to `STATUS.md`: lane, purpose, setup and how it was picked, kind/model/effort, home, branch, pane, agent name, state `running`.
4. Return to other work. Do not poll. Re-arm the watcher when it expires while lanes run. A completion is a queue event, not an interrupt: finish the critical section you are in (writing a brief, a ruling, a store update), then run the Review playbook for it.
5. When a lane finishes, refill the window with the next ready lane. Relay upstream reports into downstream briefs before you start them.
6. Mid-run discoveries fix only what blocks the current lanes. Everything else goes under follow-ups in `STATUS.md`.

**Reply:** lanes started with their setup, what each waits on, the table, `YOUR NEXT ACTION:`.
