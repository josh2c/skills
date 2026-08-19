# `.atlas/manifest.json` — schema v1

The manifest is the curated half of an atlas. Everything measurable is a *definition* the build
evaluates; everything else is prose. Paths are repo-relative. HTML is allowed in prose fields
(`what`, `how`, `cond[].text`, `overview.*`, trace `body`) — keep it to `<p> <mark> <code> <em>`.

```jsonc
{
  "schema_version": 1,
  "repos": {                                   // one or more; paths relative to the manifest's folder
    "web":    { "path": "..", "name": "aversify" },
    "mobile": { "path": ["../../aversify-mobile", "../../../../../aversify-mobile"], "name": "aversify-mobile" }
  },                                            // path may be a list of candidates; ATLAS_REPO_<KEY> env overrides
  "default_repo": "web",
  "gridN": 40, "gridM": 33,                     // floor grid size (tiles)

  "meta": {
    "title": "Aversify Evidence Atlas",         // <title> + gallery name
    "repo":  "aversify <small>+ aversify-mobile</small>",
    "crumb": "AVERSIFY · EVIDENCE PLATFORM",
    "stats": [ { "k": "Lines of code", "v": <metric> }, ... ]   // header; a "Generated" stat is appended automatically
  },

  "zones":  [ { "name": "API TIER", "poly": [[x,y],...], "label": [x,y], "anchor": "start" } ],
  "groups": [ { "name": "WEB CONSOLES", "items": ["cd","sv"] } ],       // legend order

  "structures": [ {
    "id": "ev", "code": "EV", "name": "finalize_session()",
    "crumb": "SUPABASE · POSTGRES", "sub": "one-line subtitle", "tip": "hover tooltip",
    "repo": "web",                              // default repo for this structure's files/snippets/metrics
    "gx": 17.5, "gy": 13, "w": 3, "d": 3, "h": 42,   // grid position, footprint, height
    "slabs": 5, "hatch": "hF",                  // optional: stacked slabs; alternate hatch (hL default, hF dense)
    "sensitivity": "internal",                  // internal | restricted (restricted is dropped from --shareable)
    "metric": <metric>,
    "what": "<p>…</p>", "how": "<p>…</p>",
    "files":    [ { "file": "path", "note": "why it matters", "repo": "mobile"? } ],
    "snippets": [ <anchor> ],
    "cond":     [ { "text": "known, documented problem", "sensitivity": "restricted" } ]
  } ],

  "edges": [ {
    "id": "e-ef-ev", "a": "ef", "b": "ev",      // a → b; from/to labels default to structure names
    "pts": [[x,y],[x,y],...],                   // polyline on the grid; bends get junction diamonds
    "payload": "what travels: be concrete",
    "animate": true, "style": "thick" | "dashed", "junctions": false?, "sensitivity": "internal"
  } ],

  "traces": [ {
    "id": "session", "name": "Field training → sealed training record",
    "actor": "Field supervisor + crew, then office", "crumb": "FIELD TRAINING · …",
    "desc": "One paragraph: who, what happens, what comes out.",
    "steps": [ { "title": "…", "sub": "…", "lights": ["mw","sp"], "edges": ["e-sp-mw"], "body": "<p>…</p><span class=\"file\">path</span>" } ]
  } ],

  "overview": { "what": "<div class=\"crumb\">…</div><h1>…</h1>…", "how": "…" }
}
```

## `<metric>`

A string/number is used verbatim (discouraged — prefer a definition). Definitions:

| kind | fields | meaning |
|---|---|---|
| `static` | `value`, `todo?` | typed value; add `todo` so refreshes know it is unmeasured |
| `loc` | `globs`, `exclude?`, `ext?`, `format?` | total lines of matching files (default code extensions) |
| `files` | `globs`, `exclude?` | number of matching files |
| `count` | `globs`, `pattern`, `flags?` | total regex matches across matching files |
| `filesWith` | `globs`, `pattern` | number of files containing the pattern |
| `distinct` | `globs`, `pattern`, `group?` | number of distinct capture-group values (dedups re-sourced definitions) |
| `expr` | `template`, `parts` | `"{p}p · {l}"` with `parts: { p: <metric>, l: <metric> }` |

Common: `repo?` (defaults to the structure's / `default_repo`), `prefix?`, `suffix?`,
`format?: "k" | "comma"`. Globs support `**`, `*`, `?`, `{a,b}`; `node_modules`, `.git`, build
dirs are skipped.

## `<anchor>` (snippets)

```jsonc
{ "file": "path", "repo?": "mobile", "lang?": "sql", "why": "what to notice",
  // one of:
  "lines": [484, 497],                  // or [[29,32],[40,47]] → joined with "…"
  "match": "v_hash_payload := p_org_id", "until": "v_policy::text;", "maxLines?": 200,
  "match": "Token-overlap matcher", "before": 1, "after": 5 }
```

`match`/`until` are JS regexes tested per line; the first matching line wins. Prefer these over
`lines` — they survive edits above them. Missing file, unmatched anchor, or out-of-range lines
are **drift**: the build reports them and exits 2 unless `--allow-drift`.

## Prose conventions

- `{{generated_at}}`, `{{sha:<repo>}}`, `{{branch:<repo>}}` are substituted in prose and payloads.
- `<!--internal-->…<!--/internal-->` marks a passage that is removed from the `--shareable` build.
- `cond` items default to restricted in spirit: they are removed from shareable builds regardless.

## Outputs

`atlas.data.json` + `atlas.html` (internal); `atlas.shareable.data.json` + `atlas.shareable.html`
(`--shareable`). `--json-only` skips the HTML; `--out <dir>` redirects; `--template <file>`
overrides the renderer.
