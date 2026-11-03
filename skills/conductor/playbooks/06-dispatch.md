# 06 Dispatch

Start lanes on the host and keep the window full. Every command comes from the host file named by `host` in the roster (`references/host-<host>.md`), and lane homes come from `references/lanes.md`.

1. Check the host file's preconditions. A failed precondition switches you to manual mode (`references/host-terminal.md`) and is reported as a gate.
2. List every new lane home in one gate when the host file says new folders need the owner's trust. Start the lanes after the owner answers.
3. Start the pilot `e0` alone. Do not start other writer lanes until its report is reviewed and the template is corrected. Lanes of near-identical cheap units skip the dedicated pilot: the first unit is the pilot.
4. For each ready lane, in one turn, up to `max_build_lanes` writer lanes and `max_review_lanes` review, simplify and research lanes:
   1. Make the lane home (`references/lanes.md`).
   2. Build the launch command from the lane's setup per `references/lanes.md` (Launch args). It must carry the model flag.
   3. Start the lane per the host file (Start a lane), with the one-line task that points at the brief and the report path.
   4. Read the lane's banner per the host file and confirm the model. Wrong model: close the lane and restart it.
   5. Label the lane per the host file.
   6. Add the lane to `STATUS.md`: lane, role, setup and how it was picked, kind/model/effort, home, branch, the host's lane address, state `running`.
5. Wait per the host file (Wait). Do not poll. A completion is a queue event, not an interrupt: finish the critical section you are in (writing a brief, a ruling, a store update), then run Review for it.
6. When a lane finishes, refill the window with the next ready lane. Relay upstream reports into downstream briefs before you start them.
7. Mid-run discoveries fix only what blocks the current lanes. Everything else goes under `## Follow-ups` in `STATUS.md`.

**Reply:** lanes started with their setup, what each waits on, the table, `YOUR NEXT ACTION:`.
