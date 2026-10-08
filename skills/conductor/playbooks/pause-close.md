# Pause and close

## Pause

The owner stops for the day, the session restarts, or context is about to compact.

1. Let running lanes finish their current step. Do not kill a lane mid-write.
2. Update `STATUS.md` from live state.
3. For each unfinished lane, leave `nodal handoff "<state, next step, where the evidence is>" --unit <lane>`, or the same note at the top of its brief for a worktree.
4. Append a `LOG.md` entry that a fresh session can resume from: what is done, where it lives, the exact next command.
5. After a restart, in-flight agents may be gone, but branches, units, PRs and the store remain. Reattach by branch and unit, not by agent name.

## Close

The destination is reached, or the owner ends the program.

1. Confirm the destination on the real artifact, not on reports.
2. Confirm every merged PR had a verdict for its final head SHA.
3. Reclaim every unit and remove every worktree that is merged. Leave a handoff on anything that stays.
4. Retro. For each correction the owner gave more than once, and each mistake that cost a lane: add a dated line to `STANDING.md`, or propose an edit to this skill. Prefer a check or a script over more text. Record lessons that cost something in `LOG.md`.
5. Preferences that hold in every project, and only those, may go to auto-memory. Project facts stay in the store.

**Reply:** the destination and the evidence it is reached, lanes landed and abandoned, lessons encoded and where, the table, `YOUR NEXT ACTION:`.
