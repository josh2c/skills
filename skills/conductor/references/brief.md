# The brief

Your briefs are your only product. A worker never sees your chat, so the brief carries everything it needs or points at files that do. A missing field is a refuse-to-dispatch condition. Fit the brief to the lane: a lane of one command still gets a paragraph naming the goal, the scope, its VERIFY command and where the report goes.

Copy `templates/brief.md` to `<store>/briefs/<lane>.md` and fill every field. Write plain, direct technical English, without filler. The template's placeholders say what each field holds. The fields that carry a rule:

- **STORY**: the board row verbatim: id, the story sentence, acceptance, test. A brief without it is not dispatched.
- **RESTS ON**: the owner's sentence from the project's register that the story rests on, quoted with its date, or the law or measurement it rests on. A story that rests on an unowned or `[chosen]` noun is not dispatched; it goes back to `questions.md`.
- **MODELS**: the lane model and the subagent model, in plain words, from the lane's setup. For example: "You run on Opus at high effort. Every subagent you start runs on Opus. Never start a subagent on Fable." The subagent model is never Fable.
- **RULES**: the absolute path of `references/lane.md` in this skill. The lane reads it after the brief. It carries the lane contract and the process bans, so STOP WHEN and FORBIDDEN add only this lane's own.
- **STANDING**: a pointer, never a copy, when the store is in git: `<abs path to STANDING.md> @ <sha of the store commit>`, then `Read it first.` When the store is not in git, paste `STANDING.md` verbatim. Adopted rule files listed in `STANDING.md` are read with it.
- **REPORT**: the report starts with `templates/report-header.md` filled in. Name its absolute path.
- **NOTIFY**: the host's notify step from the host file, for example `hc send <conductor address> "<lane> done: <report path>"`. On a manual host: `none; the owner tells the conductor`.
- **HANDS**: each step the lane's permission mode cannot perform (a push outside its branch pattern, a download), written `conductor: <step>` or `owner: <step>`, or `none`.
- **ASSETS**: absolute paths that must exist before dispatch, or `none`. Check each one before you start the lane.

## Rules

- CONTEXT never points at ruling logs, old plans, status or flow pages. Facts from them are restated in the brief with their source checked.
- A dependency is a context relay, not only an order. Paste an upstream lane's report in full into CONTEXT when this lane depends on it. Workers cannot see each other.
- Do not ask an engineer for progress percentages between parts. It reports once, at the end.
- Name quality rules by number from the project's quality page when it has one. Do not paste the policy.
- A follow-up brief (`<lane>-next.md`) restates the original goal, every later directive, and the previous report's findings. Never write "continue from before".
