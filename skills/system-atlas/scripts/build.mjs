#!/usr/bin/env node
// system-atlas build — deterministic. Node built-ins only.
//
//   node build.mjs [--manifest .atlas/manifest.json] [--out .atlas] [--shareable] [--allow-drift] [--json-only]
//
// Reads a curated manifest, computes every metric from the working tree(s),
// re-extracts code snippets from anchors, verifies every cited file/anchor
// still exists (drift → non-zero exit unless --allow-drift), and renders the
// isometric HTML from templates/atlas.html. Same input ⇒ same output.

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2));
const MANIFEST = path.resolve(args.manifest || ".atlas/manifest.json");
const OUT_DIR = path.resolve(args.out || path.dirname(MANIFEST));
const SHAREABLE = !!args.shareable;
const ALLOW_DRIFT = !!args["allow-drift"];
const TEMPLATE = path.resolve(args.template || path.join(__dirname, "..", "templates", "atlas.html"));

const SCHEMA_VERSION = 1;
const DEFAULT_EXT = ["ts", "tsx", "js", "jsx", "mjs", "cjs", "sql", "css", "scss", "py", "go", "rs", "swift", "kt", "java", "rb", "php"];
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build", "coverage", ".turbo", ".expo", "android", "ios", ".worktrees"]);

// ───────────────────────── load ─────────────────────────
if (!fs.existsSync(MANIFEST)) die(`manifest not found: ${MANIFEST}\nRun the skill in bootstrap mode to create one.`);
const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
if (manifest.schema_version !== SCHEMA_VERSION) die(`manifest schema_version ${manifest.schema_version} ≠ ${SCHEMA_VERSION} expected by this build script`);
const manifestDir = path.dirname(MANIFEST);
const repos = {};
for (const [key, r] of Object.entries(manifest.repos || { main: { path: "." } })) {
  // path may be a string or a list of candidates (first that exists wins); ATLAS_REPO_<KEY> env overrides.
  const envOverride = process.env["ATLAS_REPO_" + key.toUpperCase()];
  const candidates = envOverride ? [envOverride] : (Array.isArray(r.path) ? r.path : [r.path]);
  const root = candidates.map((c) => path.resolve(manifestDir, c)).find((c) => fs.existsSync(c));
  if (!root) die(`repo "${key}" not found. Tried: ${candidates.join(", ")} (relative to ${manifestDir}). Set ATLAS_REPO_${key.toUpperCase()}=/abs/path to override.`);
  repos[key] = { root, sha: gitSha(root), branch: gitBranch(root) };
}
const defaultRepo = manifest.default_repo || Object.keys(repos)[0];
const drift = [];
const warn = (m) => drift.push(m);
const generated_at = new Date().toISOString().slice(0, 16).replace("T", " ") + "Z";

// ───────────────────────── file index (per repo, lazy) ─────────────────────────
const fileIndex = {};
function listFiles(repoKey) {
  if (fileIndex[repoKey]) return fileIndex[repoKey];
  const root = repos[repoKey].root;
  const out = [];
  (function walk(dir, rel) {
    let ents;
    try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of ents) {
      if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), rel ? rel + "/" + e.name : e.name); }
      else if (e.isFile()) out.push(rel ? rel + "/" + e.name : e.name);
    }
  })(root, "");
  fileIndex[repoKey] = out.sort();
  return out;
}
function expandBraces(g) {
  const m = g.match(/\{([^{}]*)\}/);
  if (!m) return [g];
  return m[1].split(",").flatMap((alt) => expandBraces(g.slice(0, m.index) + alt + g.slice(m.index + m[0].length)));
}
function globToRegex(g) {
  let re = "^";
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === "*") {
      if (g[i + 1] === "*") { i++; if (g[i + 1] === "/") { i++; re += "(?:.*/)?"; } else re += ".*"; }
      else re += "[^/]*";
    } else if (c === "?") re += "[^/]";
    else re += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(re + "$");
}
function matchFiles(repoKey, globs, exclude = []) {
  const gs = (Array.isArray(globs) ? globs : [globs]).flatMap(expandBraces).map(globToRegex);
  const xs = (Array.isArray(exclude) ? exclude : [exclude]).flatMap(expandBraces).map(globToRegex);
  return listFiles(repoKey).filter((f) => gs.some((r) => r.test(f)) && !xs.some((r) => r.test(f)));
}
const lineCache = new Map();
function readLines(repoKey, rel) {
  const k = repoKey + ":" + rel;
  if (!lineCache.has(k)) lineCache.set(k, fs.readFileSync(path.join(repos[repoKey].root, rel), "utf8").split("\n"));
  return lineCache.get(k);
}
function countLines(repoKey, rel) { return readLines(repoKey, rel).length; }

// ───────────────────────── metrics ─────────────────────────
function fmt(n, format) {
  if (format === "k") return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(n);
  if (format === "comma") return n.toLocaleString("en-US");
  return String(n);
}
function metric(m, ctx) {
  if (m == null) return "";
  if (typeof m === "string" || typeof m === "number") return String(m);
  const repo = m.repo || ctx.repo || defaultRepo;
  const ext = m.ext || DEFAULT_EXT;
  const withExt = (files) => files.filter((f) => ext.includes(f.split(".").pop()));
  let v;
  switch (m.kind) {
    case "static": v = m.value; break;
    case "loc": { const fs_ = withExt(matchFiles(repo, m.globs, m.exclude)); v = fs_.reduce((a, f) => a + countLines(repo, f), 0); if (!fs_.length) warn(`metric loc matched no files: ${JSON.stringify(m.globs)} (${ctx.id})`); break; }
    case "files": { const fs_ = matchFiles(repo, m.globs, m.exclude); v = fs_.length; if (!v) warn(`metric files matched nothing: ${JSON.stringify(m.globs)} (${ctx.id})`); break; }
    case "count": { const re = new RegExp(m.pattern, m.flags || "g"); v = 0; for (const f of matchFiles(repo, m.globs, m.exclude)) v += (readLines(repo, f).join("\n").match(re) || []).length; break; }
    case "filesWith": { const re = new RegExp(m.pattern, m.flags || ""); v = 0; for (const f of matchFiles(repo, m.globs, m.exclude)) if (re.test(readLines(repo, f).join("\n"))) v++; break; }
    case "distinct": { const re = new RegExp(m.pattern, (m.flags || "g").includes("g") ? m.flags || "g" : (m.flags || "") + "g"); const set = new Set(); for (const f of matchFiles(repo, m.globs, m.exclude)) { const txt = readLines(repo, f).join("\n"); let mm; while ((mm = re.exec(txt))) set.add(mm[m.group ?? 1]); } v = set.size; break; }
    case "expr": { let s = m.template; for (const [k, part] of Object.entries(m.parts || {})) s = s.split(`{${k}}`).join(metric(part, ctx)); return s; }
    default: warn(`unknown metric kind "${m.kind}" (${ctx.id})`); return "?";
  }
  if (typeof v === "number") v = fmt(v, m.format);
  return (m.prefix || "") + v + (m.suffix || "");
}

// ───────────────────────── anchors / snippets ─────────────────────────
function resolveAnchor(a, ctx) {
  const repo = a.repo || ctx.repo || defaultRepo;
  const abs = path.join(repos[repo].root, a.file);
  if (!fs.existsSync(abs)) { warn(`snippet file missing: ${repo}:${a.file} (${ctx.id})`); return null; }
  const lines = readLines(repo, a.file);
  const ranges = [];
  if (a.lines) {
    const rs = Array.isArray(a.lines[0]) ? a.lines : [a.lines];
    for (const [s, e] of rs) {
      if (s < 1 || e > lines.length || s > e) { warn(`snippet range out of bounds ${s}-${e} in ${a.file} (${ctx.id})`); continue; }
      ranges.push([s, e]);
    }
  } else if (a.match) {
    const re = new RegExp(a.match);
    let start = -1;
    for (let i = 0; i < lines.length; i++) if (re.test(lines[i])) { start = i; break; }
    if (start < 0) { warn(`snippet anchor not found /${a.match}/ in ${repo}:${a.file} (${ctx.id})`); return null; }
    let end = start;
    if (a.until) { const ue = new RegExp(a.until); end = -1; for (let i = start; i < Math.min(lines.length, start + (a.maxLines || 200)); i++) if (ue.test(lines[i])) { end = i; break; } if (end < 0) { warn(`snippet 'until' not found /${a.until}/ after line ${start + 1} in ${a.file} (${ctx.id})`); end = Math.min(lines.length - 1, start + (a.after ?? 10)); } }
    else end = Math.min(lines.length - 1, start + (a.after ?? 10));
    const s0 = Math.max(0, start - (a.before ?? 0));
    ranges.push([s0 + 1, end + 1]);
  } else { warn(`snippet has neither lines nor match: ${a.file} (${ctx.id})`); return null; }
  if (!ranges.length) return null;
  const code = ranges.map(([s, e]) => dedent(lines.slice(s - 1, e).join("\n"))).join("\n…\n");
  return {
    file: a.file, repo: repo !== defaultRepo ? repo : undefined, lang: a.lang || langOf(a.file),
    lines: ranges.map(([s, e]) => `${s}–${e}`).join(", "), why: a.why || "", code,
  };
}
function dedent(s) {
  const ls = s.split("\n"); const ind = Math.min(...ls.filter((l) => l.trim()).map((l) => l.match(/^\s*/)[0].length));
  return ls.map((l) => l.slice(isFinite(ind) ? ind : 0)).join("\n");
}
function langOf(f) { const e = f.split(".").pop(); return ({ ts: "ts", tsx: "tsx", sql: "sql", mjs: "js", js: "js", py: "py" })[e] || e; }

// ───────────────────────── assemble ─────────────────────────
const structures = [];
const ids = new Set();
for (const s of manifest.structures) {
  if (ids.has(s.id)) die(`duplicate structure id ${s.id}`); ids.add(s.id);
  const ctx = { id: s.id, repo: s.repo };
  if (SHAREABLE && s.sensitivity === "restricted") continue;
  const files = (s.files || []).map((f) => {
    const repo = f.repo || s.repo || defaultRepo;
    const exists = fs.existsSync(path.join(repos[repo].root, f.file));
    if (!exists) warn(`cited file missing: ${repo}:${f.file} (${s.id})`);
    return { p: f.file, n: (f.note || "") + (exists ? "" : " ⚠ MISSING") };
  });
  const snippets = SHAREABLE ? [] : (s.snippets || []).map((a) => resolveAnchor(a, ctx)).filter(Boolean);
  const cond = SHAREABLE ? undefined : (s.cond || []).map((c) => (typeof c === "string" ? c : c.text)).filter(Boolean);
  structures.push({
    id: s.id, code: s.code, name: s.name, crumb: s.crumb, sub: s.sub, tip: s.tip,
    gx: s.gx, gy: s.gy, w: s.w, d: s.d, h: s.h, slabs: s.slabs, hatch: s.hatch, labelDy: s.labelDy,
    metric: metric(s.metric, ctx), what: sub(s.what), how: sub(s.how), files, snippets, cond,
  });
}
const edges = [];
for (const e of manifest.edges) {
  if (!ids.has(e.a) || !ids.has(e.b)) { if (SHAREABLE && !(ids.has(e.a) && ids.has(e.b))) continue; die(`edge ${e.id} references unknown structure (${e.a} → ${e.b})`); }
  if (SHAREABLE && e.sensitivity === "restricted") continue;
  const fromS = structures.find((x) => x.id === e.a), toS = structures.find((x) => x.id === e.b);
  if (!fromS || !toS) continue;
  edges.push({ id: e.id, a: e.a, b: e.b, from: e.from || fromS.name, to: e.to || toS.name, pts: e.pts, payload: sub(e.payload), animate: !!e.animate, style: e.style, junctions: e.junctions });
}
const traces = (manifest.traces || []).map((t) => ({
  ...t, steps: t.steps.map((st) => {
    for (const id of st.lights || []) if (!ids.has(id)) warn(`trace ${t.id} lights unknown structure ${id}`);
    for (const id of st.edges || []) if (!edges.find((e) => e.id === id) && !SHAREABLE) warn(`trace ${t.id} references unknown edge ${id}`);
    return { ...st, body: sub(st.body), lights: (st.lights || []).filter((i) => ids.has(i)), edges: (st.edges || []).filter((i) => edges.find((e) => e.id === i)) };
  }),
}));
function sub(html) {
  if (!html) return html;
  // <!--internal-->…<!--/internal--> passages are stripped from the shareable build; markers removed from the internal build.
  let s = SHAREABLE ? html.replace(/<!--internal-->[\s\S]*?<!--\/internal-->/g, "") : html.replace(/<!--\/?internal-->/g, "");
  s = s.replace(/\{\{generated_at\}\}/g, generated_at);
  for (const [k, r] of Object.entries(repos)) s = s.replace(new RegExp(`\\{\\{sha:${k}\\}\\}`, "g"), r.sha).replace(new RegExp(`\\{\\{branch:${k}\\}\\}`, "g"), r.branch);
  return s;
}
const meta = {
  title: manifest.meta.title, repo: sub(manifest.meta.repo), crumb: manifest.meta.crumb,
  stats: [...(manifest.meta.stats || []).map((st) => ({ k: st.k, v: metric(st.v, { id: "meta" }) })),
    { k: "Generated", v: `${generated_at.slice(0, 10)} <small>· ${Object.entries(repos).map(([k, r]) => `${k}@${r.sha}`).join(" · ")}</small>` }],
  generated_at, repos: Object.fromEntries(Object.entries(repos).map(([k, r]) => [k, { sha: r.sha, branch: r.branch }])), shareable: SHAREABLE,
};
const data = { gridN: manifest.gridN, gridM: manifest.gridM, meta, zones: manifest.zones || [], groups: (manifest.groups || []).map((g) => ({ name: g.name, items: g.items.filter((i) => ids.has(i) && structures.find((s) => s.id === i)) })), structures, edges, traces, overview: { what: sub(manifest.overview.what), how: sub(manifest.overview.how) } };

// ───────────────────────── drift report ─────────────────────────
if (drift.length) {
  console.error(`\n⚠ ${drift.length} drift warning(s):`);
  for (const d of drift) console.error("  - " + d);
  if (!ALLOW_DRIFT) { console.error("\nFix the manifest (anchors moved? files renamed?) or pass --allow-drift to render anyway."); process.exit(2); }
}

// ───────────────────────── write ─────────────────────────
fs.mkdirSync(OUT_DIR, { recursive: true });
const base = SHAREABLE ? "atlas.shareable" : "atlas";
fs.writeFileSync(path.join(OUT_DIR, `${base}.data.json`), JSON.stringify(data, null, 1));
if (!args["json-only"]) {
  if (!fs.existsSync(TEMPLATE)) die(`template not found: ${TEMPLATE}`);
  const tpl = fs.readFileSync(TEMPLATE, "utf8");
  if (!tpl.includes("/*__ATLAS_DATA__*/")) die("template is missing the /*__ATLAS_DATA__*/ placeholder");
  const html = tpl.replace("/*__ATLAS_DATA__*/{}", () => JSON.stringify(data).replace(/<\/script/g, "<\\/script"));
  fs.writeFileSync(path.join(OUT_DIR, `${base}.html`), html);
}
console.log(`system-atlas: ${structures.length} structures · ${edges.length} edges · ${traces.length} traces · ${SHAREABLE ? "SHAREABLE" : "internal"} build`);
console.log(`  repos: ${Object.entries(repos).map(([k, r]) => `${k}@${r.sha} (${r.branch})`).join(", ")}`);
console.log(`  wrote ${path.relative(process.cwd(), path.join(OUT_DIR, base + ".data.json"))}${args["json-only"] ? "" : " and " + base + ".html"}`);
if (drift.length) console.log(`  rendered WITH ${drift.length} drift warning(s) (--allow-drift)`);

// ───────────────────────── helpers ─────────────────────────
function parseArgs(argv) { const o = {}; for (let i = 0; i < argv.length; i++) { const a = argv[i]; if (a.startsWith("--")) { const k = a.slice(2); const v = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true; o[k] = v; } } return o; }
function gitSha(root) { try { return execSync("git rev-parse --short HEAD", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { return "nogit"; } }
function gitBranch(root) { try { return execSync("git rev-parse --abbrev-ref HEAD", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { return "?"; } }
function die(m) { console.error("system-atlas: " + m); process.exit(1); }
