// npm run check [-- --online]
// Validates content schemas, schedule logic, missing files, broken internal links; lists external links.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { spawnSync } from 'node:child_process';
import { parse } from 'yaml';
import * as S from '../src/lib/schemas.ts';

const root = process.cwd();
const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
const read = (p) => readFileSync(join(root, p), 'utf8');
const online = process.argv.includes('--online');

function validate(schema, data, label) {
  const r = schema.safeParse(data);
  if (!r.success) r.error.issues.forEach((i) => err(`${label}: ${i.path.join('.') || '(root)'}: ${i.message}`));
  return r.success ? r.data : null;
}
function frontmatter(text, label) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) { err(`${label}: missing frontmatter`); return null; }
  return parse(m[1]);
}
const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

// ---- config ----
const cfg = validate(S.configSchema, parse(read('site.config.yaml')), 'site.config.yaml');

// ---- data files ----
const data = {};
for (const [file, schema] of [['team', S.teamSchema], ['courses', S.coursesSchema], ['prerequisites', S.prerequisitesSchema], ['contact', S.contactSchema], ['faq', S.faqSchema], ['schedule', S.scheduleSchema]]) {
  const p = `src/content/data/${file}.yaml`;
  if (!existsSync(join(root, p))) { err(`${p} is missing`); continue; }
  data[file] = validate(schema, parse(read(p)), p);
}
if (existsSync(join(root, 'src/content/data/programme.md'))) validate(S.programmeSchema, frontmatter(read('src/content/data/programme.md'), 'programme.md'), 'programme.md');
else err('src/content/data/programme.md is missing');

// ---- sessions ----
const sessions = [];
const sdir = join(root, 'src/content/sessions');
for (const d of readdirSync(sdir).sort()) {
  if (!statSync(join(sdir, d)).isDirectory()) continue;
  const idx = `src/content/sessions/${d}/index.md`;
  if (!existsSync(join(root, idx))) { err(`${idx} is missing`); continue; }
  const fm = validate(S.sessionSchema, frontmatter(read(idx), idx), idx);
  const body = read(idx).replace(/^---[\s\S]*?---/, '');
  const words = body.split(/\s+/).filter(Boolean).length;
  if (words < 120) warn(`${idx}: lesson notes are short (${words} words)`);
  const rp = `src/content/sessions/${d}/resources.yaml`;
  let items = [];
  if (!existsSync(join(root, rp))) warn(`${rp} is missing (session will have no resources)`);
  else { const r = validate(S.resourcesFile, parse(read(rp)) ?? { items: [] }, rp); items = r?.items ?? []; }
  if (items.length === 0) warn(`${d}: no resources listed`);
  for (const it of items) {
    if (it.file && !existsSync(join(root, 'public/files', it.file))) err(`${rp}: file not found: public/files/${it.file}`);
  }
  if (fm) {
    if (!d.startsWith(String(fm.order).padStart(2, '0') + '-')) warn(`${d}: folder number does not match order ${fm.order}`);
    if (fm.speaker && data.team && !data.team.groups.flatMap((g) => g.people).some((p) => p.slug === fm.speaker)) err(`${idx}: speaker "${fm.speaker}" is not a slug in team.yaml`);
    sessions.push({ id: d, ...fm, items });
  }
}
const seen = new Map();
for (const s of sessions) { if (seen.has(s.order)) err(`Sessions ${seen.get(s.order)} and ${s.id} share order ${s.order}`); seen.set(s.order, s.id); }

// ---- schedule ----
if (data.schedule && cfg) {
  const rows = data.schedule.rows;
  const day = [toMin(cfg.event.startTime), toMin(cfg.event.endTime)];
  const used = new Set();
  rows.forEach((r, i) => {
    const s = toMin(r.start), e = toMin(r.end);
    if (e <= s) err(`schedule row ${i + 1} (${r.start}-${r.end}): end must be after start`);
    if (s < day[0] || e > day[1]) warn(`schedule row ${i + 1} (${r.start}-${r.end}) is outside the event hours ${cfg.event.startTime}-${cfg.event.endTime}`);
    if (r.session) { used.add(r.session); if (!seen.has(r.session)) err(`schedule row ${i + 1}: no session has order ${r.session}`); }
    const prev = rows[i - 1];
    if (prev) {
      const pe = toMin(prev.end);
      if (s < pe) err(`OVERLAP: ${prev.start}-${prev.end} and ${r.start}-${r.end}`);
      else if (s > pe) warn(`GAP: ${prev.end} to ${r.start} (${s - pe} min) has no row`);
    }
  });
  if (toMin(rows[0].start) > day[0]) warn(`schedule starts at ${rows[0].start}, after event start ${cfg.event.startTime}`);
  if (toMin(rows.at(-1).end) < day[1]) warn(`schedule ends at ${rows.at(-1).end}, before event end ${cfg.event.endTime}`);
  for (const s of sessions) if (!used.has(s.order)) warn(`Session ${s.order} (${s.id}) is not on the schedule`);
}

// ---- build + internal links ----
if (errors.length === 0) {
  const b = spawnSync('npx', ['astro', 'build'], { cwd: root, encoding: 'utf8' });
  if (b.status !== 0) { err('astro build failed:\n' + (b.stdout + b.stderr).split('\n').slice(-25).join('\n')); }
}
const external = new Map();
if (errors.length === 0 && cfg) {
  const base = (cfg.site.base || '/').replace(/\/+$/, '');
  const dist = join(root, 'dist');
  const html = [];
  (function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? (n !== 'pagefind' && walk(p)) : n.endsWith('.html') && html.push(p); } })(dist);
  const exists = (rel) => { const p = join(dist, rel); return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html'))); };
  let n = 0;
  for (const f of html) {
    const text = readFileSync(f, 'utf8');
    for (const m of text.matchAll(/(?:href|src)="([^"#?]*)(?:[#?][^"]*)?"/g)) {
      const u = m[1];
      if (!u || u.startsWith('mailto:') || u.startsWith('tel:') || u.startsWith('data:') || u.startsWith('javascript:')) continue;
      if (/^https?:\/\//.test(u)) { if (!u.startsWith(cfg.site.url)) external.set(u, f.replace(dist, '')); continue; }
      let rel = u;
      if (u.startsWith('/')) {
        if (base && !u.startsWith(base + '/') && u !== base) { err(`${f.replace(dist, '')}: link "${u}" ignores the base path "${base}"`); continue; }
        rel = u.slice(base.length);
      } else rel = join(dirname(f.replace(dist, '')), u);
      n++;
      if (rel.startsWith('/pagefind/')) continue; // created by the Pagefind step of `npm run build`
      if (!exists(rel)) err(`${f.replace(dist, '')}: broken internal link ${u}`);
    }
  }
  console.log(`Checked ${n} internal links in ${html.length} pages.`);
}

// ---- placeholders & VERIFY ----
let verify = 0, placeholders = 0;
for (const s of sessions) {
  verify += (read(`src/content/sessions/${s.id}/index.md`).match(/\[VERIFY[^\]]*\]/g) || []).length;
  verify += s.items.filter((i) => i.verify).length;
}
for (const f of ['team', 'contact', 'prerequisites', 'faq']) placeholders += (read(`src/content/data/${f}.yaml`).match(/\[[^\]\n]{3,60}\]/g) || []).length;
verify += (read('src/content/data/prerequisites.yaml').match(/\[VERIFY[^\]]*\]/g) || []).length;

// ---- optional online check ----
if (online && external.size) {
  console.log(`\nChecking ${external.size} external links online...`);
  for (const [u] of external) {
    try {
      const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 link-check' } });
      if (r.status >= 400) warn(`external ${r.status}: ${u} (some sites block bots; open it manually)`);
    } catch (e) { warn(`external unreachable: ${u} (${e.cause?.code || e.message})`); }
  }
}

// ---- report ----
console.log(`\nSessions: ${sessions.length}   [VERIFY] items: ${verify}   placeholders in data files: ${placeholders}`);
if (warnings.length) { console.log(`\nWarnings (${warnings.length}):`); warnings.forEach((w) => console.log('  - ' + w)); }
if (external.size) {
  console.log(`\nExternal links to verify by hand before publishing (${external.size}); run "npm run check -- --online" to test them:`);
  [...external.keys()].sort().forEach((u) => console.log('  ' + u));
}
if (errors.length) { console.log(`\nERRORS (${errors.length}):`); errors.forEach((e) => console.log('  x ' + e)); process.exit(1); }
console.log('\nOK: no errors.');
