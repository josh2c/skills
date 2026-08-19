---
name: system-atlas
description: Generate or refresh an isometric, file-cited system map of a repository — structures as 3D buildings, real control/data flows as animated payloads, step-by-step traces, code snippets extracted from anchors. Use when the user asks for an architecture map, system atlas, "how does this repo fit together", a picture of the system, or to refresh/regenerate an existing `.atlas/manifest.json`.
---

# system-atlas

You produce and maintain a **system atlas**: an interactive isometric map of a codebase that is
*measured, not typed*. A curated manifest (`.atlas/manifest.json`) says what the structures,
flows and invariants are; a deterministic script (`scripts/build.mjs`) computes every number,
re-extracts every code snippet from an anchor, fails on any citation that no longer exists, and
renders `templates/atlas.html`. Your job is the judgment the script cannot do: deciding what the
structures are, writing prose that is true, choosing stable anchors, and noticing what changed.

Two rules that never bend:

1. **The script owns the facts.** Never type a metric, line number, or snippet into the manifest
   that the build can compute. If a number matters, express it as a metric definition.
2. **Manifests and outputs are project-internal.** Never copy a project's `.atlas/` into this
   skill repo or any public place. The `--shareable` build exists for anything that leaves the team.

## Modes

Decide which mode applies before doing anything:

| Situation | Mode |
|---|---|
| No `.atlas/manifest.json` in the repo | **Bootstrap** |
| Manifest exists | **Refresh** |
| User only wants the HTML (re)rendered or published | **Publish** |

Resolve the skill directory once (`SKILL_DIR` = the folder containing this file) so you can call
`node $SKILL_DIR/scripts/build.mjs`. Read `ATLAS-MANIFEST.md` in this folder for the schema.

## Bootstrap (no manifest yet)

The goal is a *first* manifest the human can curate — complete in shape, honest about what is
still a guess.

1. **Orient.** Read the repo's top-level docs (README, CLAUDE.md/AGENTS.md, architecture docs).
   Identify: the repos involved (monorepo? sibling app repos?), the runtime tiers (clients,
   API, database, workers, external services), and the 2–4 flows a newcomer most needs to see.
2. **Inventory in parallel.** Fan out read-only exploration (one agent per tier is a good split:
   front-ends, API/data-access, database/evidence, workers/async, mobile/other clients). Ask each
   for: subsystems with 2–4 citing file paths, LOC per directory via `wc -l`, the RPC/route/
   table/function counts via grep, and the real edges between subsystems **with the payload
   that travels on each**. Require repo-relative paths. Numbers must be run, not estimated.
3. **Choose structures (aim for 25–45).** A structure is a thing a senior engineer would point at
   on a whiteboard: a console, a service, a chokepoint function, a ledger, a guard family, a
   queue. Not every directory. Group them into 5–8 legend groups; place them on the grid in
   zones that mirror the real topology (clients on one side, data core in the middle, outputs on
   the other). Height ≈ weight; `slabs` for layered records; a distinct `hatch` for the single
   most load-bearing structure.
4. **Write the edges** only where a real call/data path exists, and name the payload concretely
   ("Bearer JWT + idempotency key", "org-scoped RPC with p_org_id", "hash-chained event row").
   Dashed = enforcement or mirror, not data. Every structure must have ≥1 edge — run the
   integrity check (see Verify) before calling it done.
5. **Metrics as definitions.** For each structure and header stat, prefer `loc`/`files`/`count`/
   `distinct`/`filesWith` over `static`. Use `distinct` with a capture group for "how many
   tables/functions/policies" questions so re-sourced definitions don't double count. Use
   `static` only for facts that are not derivable from the tree, and add a `todo` note.
6. **Anchors, not line numbers.** For snippets prefer `match` + `until` (or `after`) on a
   distinctive line so the anchor survives edits. Use `lines` only for stable artifacts (applied
   migrations). Every snippet needs a `why` — what a reader should notice.
7. **Prose.** `what` is for the person who has never seen the system: plain language, the
   domain's own words, one `<mark>` for the one phrase that matters. `how` is for the engineer:
   transports, guards, invariants, gotchas. `cond` is for *known, documented* problems only —
   never speculation — and defaults to `sensitivity: restricted`. Wrap any passage that should not
   leave the team in `<!--internal-->…<!--/internal-->`.
8. **Traces.** 3–5 flows, each named **actor → outcome** ("Field training → sealed record"), with
   an `actor` line and a one-paragraph `desc`. 5–10 steps each; each step lights the structures
   and edges actually involved and cites 1–3 files. Steps must be reachable from the edges you
   drew.
9. Write `.atlas/manifest.json` (`schema_version: 1`), run the build, fix drift, open the HTML,
   and hand the human a **curation list**: structures whose metric is still `static`, prose you
   are unsure of, and anything you left out on purpose.

## Refresh (manifest exists)

Regeneration is cheap; the point is to keep the *curated* layer honest with minimal human time.

1. **Build first.** `node $SKILL_DIR/scripts/build.mjs --manifest .atlas/manifest.json`.
   Drift (missing files, anchors not found) is the first thing to fix — find where the code moved
   (`git log --follow`, grep for the symbol), update the manifest, rebuild. Do not pass
   `--allow-drift` in a refresh unless the human says so.
2. **Find what changed since last generation.** Read `meta.repos` in the previous
   `.atlas/atlas.data.json` for the last SHAs; `git diff --stat <old>..HEAD` in each repo. Map
   changed paths to structures via their `metric.globs` / `files` / `snippets`. Structures with
   commits are the ones whose prose you re-read — nothing else.
3. **Coverage sweep.** List new top-level units that match no structure: new route groups, new
   packages, new edge functions, new worker jobs, new migration families touching a ledger or
   guard. Propose additions (structure + edges + metric) rather than silently ignoring them.
4. **Scoped prose review.** For each touched structure: is `what`/`how` still true? Has a
   `cond` been resolved (then delete it — no fossils)? Is there a new invariant worth a snippet?
   Keep edits surgical; do not rewrite prose that did not need it.
5. **Traces.** If a changed structure appears in a trace step, re-read that step.
6. Rebuild, verify, and report a **change summary**: metrics that moved (old → new), structures
   whose prose changed, anchors relocated, structures added/removed, drift fixed.

## Publish

- Internal build: `node $SKILL_DIR/scripts/build.mjs` → `.atlas/atlas.html` (+ `.data.json`).
- Shareable build: add `--shareable` → `.atlas/atlas.shareable.html`. This drops every
  Condition note, every snippet, every `<!--internal-->` passage, and any structure/edge marked
  `sensitivity: restricted`. Before handing the shareable file to anyone outside the team,
  grep it for the terms you know are sensitive (incident names, row counts, internal hostnames)
  — the build enforces the markers, not your judgment about what needed marking.
- If the host supports publishing a hosted page, publish the **internal** build privately by
  default; publish the shareable build only when asked.
- Never commit `atlas.html` / `atlas.data.json` unless the project wants generated outputs in
  git; the manifest is the source of truth. Suggest `.atlas/atlas*.html` and `.atlas/*.data.json`
  for `.gitignore` when bootstrapping.

## Verify (every mode, before you say done)

- Build exits 0 with no drift.
- Integrity: every structure has ≥1 edge; every trace `lights`/`edges` id exists; every legend
  group item exists. (The build warns on the trace/group cases; check the edge case yourself.)
- Open the HTML: hover a structure, switch tabs (What / How / Code), run one trace end to end
  with Back/Next, hover a moving payload. If the page is blank, the data block failed — check the
  build output, not the template.
- Read the header: the generated stamp shows today's date and the current SHAs.

## What the map is and is not

It is a **rendering of a maintained index**, regenerated on demand — livable, not "living".
Metrics and citations are always true at generation time; prose is a snapshot and says so
(stamp in the header). Tell the human that plainly rather than implying continuous freshness.
