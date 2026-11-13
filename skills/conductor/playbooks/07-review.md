# 07 Review

A lane reported or went idle. Verify by behaviour, get independent reviews, rule. You own every lane's work: write your own summary, never pass a report through.

1. Check the lane per the host file (Read a lane, Lifecycle). No report file: one message asking for it. Blocked: handle per the host file.
2. Verify behaviour before reading the prose:
   - The report starts with `templates/report-header.md` filled in.
   - The branch and head SHA exist on the remote and match the report's HEAD line (`git ls-remote origin <branch>`).
   - The diff stays inside the brief's SCOPE (`git diff --name-only <base>...<head>`).
   - Every VERIFY line ran, with its command and result. Rerun the cheap ones yourself. A missing gate is a defect.
   - For a Nodal unit: `nodal show <lane>` matches the report, and `nodal reclaim <lane> --check` passes.
   - The commit log and tree have no AI trailers, footers or internal names (`git log --format=%B <base>..<head>`).
3. Then read the report body. Compare deviations against the brief. A deviation without evidence is a defect.
4. For a code change, you (never the author lane) dispatch in one turn, each in its own visible tab, on the `review` and `simplify` roles unless the owner named setups:
   - a fresh review lane, checking the diff against the story's acceptance and test only; any change outside the story fails review, however good;
   - a fresh simplification review lane, after CI is green.
   Both are read-only and write to `<store>/reports/<lane>-review.md` and `<lane>-simplify.md`.
5. Assign a verdict for the current head SHA and record it in `STATUS.md`:
   `walked` (the driver walked the story on staging from an empty fake client, through the client's screen where there is one, minutes recorded) · `tests-only` · `blocked` · `failed`.
   `Done` is set only after the owner's rerun does not stop on the story. CI green is an input, not a verdict. A seed that bypasses the app's own calls proves nothing. CI red: compare the PR's red checks against main's latest run (`gh pr checks <n>`, `gh run list --branch <main> --limit 1`); checks red on main too do not block this lane, and you name them. Behavioural work needs better than `type-check-only`. A new head SHA voids the verdict.
6. Rule, one of:
   - **Fix.** Fold every finding into `<lane>-next.md` with consolidated scope and send it to a fresh lane. Do not stack messages on the old one.
   - **Ready.** Open the PR with the pull-request skill when it is installed (else `gh pr create`) if the lane did not. Stop at merge-ready. The owner merges.
   - **Abandon.** Record why in `LOG.md`, leave a handoff on the home, replan around it.
7. After the owner merges: reclaim the unit or remove the worktree, close the lane per the host file, update `STATUS.md`, start the next ready lane.

**Reply:** the lane, what you verified and how, the verdict, the ruling, review findings that changed the ruling, the table, `YOUR NEXT ACTION:`.
