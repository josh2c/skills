# The brief

Your briefs are your only product. A worker never sees your chat, so the brief carries everything it needs or points at files that do. A missing field is a refuse-to-dispatch condition. Size the brief to the lane: a one-command lane gets a paragraph that still names goal, scope, the verify command and the report path.

Write it to `<store>/briefs/<lane>.md`. Write it in plain, direct technical English, without filler.

```
LANE         <lane id> · purpose <build|review|research|simplify> · <kind>/<model>/<effort>
GOAL         One sentence. The outcome, executable by a stranger with no chat access.
WHY          The part of SPEC.md this serves, with the decision IDs it depends on.
CONTEXT      Pointers to files, PRs, and earlier reports. Paste an upstream lane's report in
             full when this lane depends on it. Workers cannot see each other.
PARTS        The three to six parts, in implementation order. Each names its seams and types.
INVESTIGATE  When the design is not settled: the preferred design, and the evidence that
             permits a different one without a new dispatch. Investigation is the first,
             commit-free stage of the same lane.
INVARIANTS   Each never-claim the change must keep, and the test that proves it.
SCOPE        Paths this lane may write. Paths it may not. Its home and branch.
ACCEPTANCE   Checkable criteria, one per line. Include performance ceilings when they apply.
VERIFY       The exact gates, the way CI runs them, plus known gotchas. Name the driver for
             live checks (the project's verify skill, or the commands to run the app).
STOP WHEN    The conditions to stop and report instead of continuing: a blocked dependency,
             a premise the evidence contradicts, a scope leak the lane cannot avoid.
TIMEBOX      A rough cap. On expiry, write the report with partial findings and stop.
FORBIDDEN    No rebase or force-push on shared branches, no fixes outside scope, no AI
             trailers or footers, no Playbook Method, Spec Kit or Agent OS commands, and no
             process from older coordinator or hand-off pages in the repo. This brief is the
             process. Plus lane-specific bans.
REPORT       Write to <store>/reports/<lane>.md and stop. Fields: task, branch, head SHA,
             status, cause (for fixes), changed files, every gate run with its command and
             result, measurements, deviations from this brief, follow-ups found, the
             verbatim `nodal show` when the lane is a unit, and your rows of the
             implementation table.
STANDING     <STANDING.md pasted verbatim>
```

## Rules

- A dependency is a context relay, not only an order. Undeclared upstream context makes the worker guess.
- Do not ask an engineer for progress percentages between parts. It reports once, at the end.
- Name quality rules by number from the project's quality page when it has one. Do not paste the policy.
- A follow-up brief (`<lane>-next.md`) restates the original goal, every later directive, and the previous report's findings. Never write "continue from before".
