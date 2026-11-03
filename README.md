# josh-skills

Agent skills by Josh Garcia, installable as a Claude Code plugin.

| Skill | What it does |
|---|---|
| **system-atlas** | Generate or refresh an isometric, file-cited system map of any repository: structures as 3D buildings on a grid, real control/data flows as animated payloads, step-by-step traces, code snippets extracted from anchors, metrics measured from the tree at build time. A deterministic Node script owns the facts; the skill owns the judgment. |
| `atlas` | Alias: `/atlas` → `system-atlas`. |
| **conductor** | Run a project as its conductor: detect whether it is set up and resume it, adopt its own rule files, or set it up from a checklist; plan the work, dispatch engineer agents as visible tabs in the host you run in (Herdr app, herdr CLI, a plain terminal, others) on the models the owner names per role, verify by behaviour, and keep the implementation table. `/conductor`. |

## Install

Managed (auto-updates):

```
claude plugins install josh-skills
```

Or copy the skill files into your project so you can edit them:

```
npx skills@latest add josh2c/skills
```

Then in any repo:

```
/atlas
```

First run **bootstraps** `.atlas/manifest.json` for the repo (you curate it); later runs **refresh**
it — fix drift, re-measure, re-read only the prose whose code changed — and re-render
`.atlas/atlas.html`. Add `--shareable` for a build that drops Condition notes, snippets and
`<!--internal-->` passages.

The manifest and outputs belong to the project, not to this repo. See
`skills/system-atlas/ATLAS-MANIFEST.md` for the schema and `skills/system-atlas/SKILL.md` for the
procedure.

## Credit

The isometric technical-drawing style of these maps — hatched 3D structures on a grid, a legend
sidebar, an explainer panel, payloads moving along real paths — is inspired by
[@fleetingbits](https://x.com/fleetingbits/status/2088016749849682120)' repository visualizations.

## Run the build directly

```
node skills/system-atlas/scripts/build.mjs --manifest .atlas/manifest.json [--shareable] [--allow-drift]
```

Node ≥ 20, no dependencies.
