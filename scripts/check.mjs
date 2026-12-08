// Repository checks: skill frontmatter, reference copies, examples (NOTICE line, snapshot label), manifests, secrets.
// Exit code 1 on any failure. Node 18+, no dependencies.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const fail = (where, msg) => failures.push(`${where}: ${msg}`);

// Line endings as LF, no byte-order mark: files checked out with CRLF (Windows, core.autocrlf) read the same.
const normalize = (text) => text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');

// A YAML scalar as written in frontmatter: surrounding quotes removed, escapes of that quote style undone.
function scalar(raw) {
  const v = raw.trim();
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) return v.slice(1, -1).replace(/\\(["\\])/g, '$1');
  if (v.length >= 2 && v.startsWith("'") && v.endsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

function frontmatter(input) {
  const text = normalize(input);
  const m = text.match(/^---\n([\s\S]*?)\n---(\n|$)/);
  if (!m) return null;
  const out = {};
  let parent = null;
  for (const line of m[1].split('\n')) {
    if (!line.trim() || /^\s*#/.test(line)) continue;
    const nested = line.match(/^ {2}([A-Za-z0-9_-]+):\s*(.*)$/);
    if (nested && parent) { out[parent][nested[1]] = scalar(nested[2]); continue; }
    const top = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!top) return { __error: `cannot read line "${line}"` };
    if (top[2].trim() === '') { out[top[1]] = {}; parent = top[1]; } else { out[top[1]] = scalar(top[2]); parent = null; }
  }
  return out;
}

// The parser's own cases: CRLF endings, quoted values, nested keys.
{
  const fm = frontmatter('---\r\nname: "a-skill"\r\ndescription: \'It\'\'s "quoted"\'\r\nlicense: MIT\r\nmetadata:\r\n  publisher: "Fores Media Limited"\r\n---\r\n# Body\r\n');
  const want = { name: 'a-skill', description: 'It\'s "quoted"', license: 'MIT', metadata: { publisher: 'Fores Media Limited' } };
  if (JSON.stringify(fm) !== JSON.stringify(want)) fail('scripts/check.mjs', `frontmatter self-test: got ${JSON.stringify(fm)}`);
}

const NOTICE = 'NOTICE: this file contains FundingData records and third-party headlines: © Fores Media Limited, used under https://fundingdata.com/terms; not covered by the MIT licence.';

// Skills
const refSource = readFileSync(join(root, 'references', 'fundingdata.md'), 'utf8');
const skillsDir = join(root, 'skills');
const skills = readdirSync(skillsDir).filter((n) => statSync(join(skillsDir, n)).isDirectory());
if (skills.length === 0) fail('skills', 'no skill folders');
for (const name of skills) {
  const dir = join(skillsDir, name);
  const where = `skills/${name}`;
  const skillPath = join(dir, 'SKILL.md');
  if (!existsSync(skillPath)) { fail(where, 'SKILL.md missing'); continue; }
  const text = normalize(readFileSync(skillPath, 'utf8'));
  const fm = frontmatter(text);
  if (!fm) { fail(where, 'no YAML frontmatter'); continue; }
  if (fm.__error) { fail(where, fm.__error); continue; }
  if (fm.name !== name) fail(where, `name "${fm.name}" does not match the folder`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name || '') || (fm.name || '').length > 64) fail(where, 'name must be 1-64 lowercase letters, digits and single hyphens');
  const desc = fm.description || '';
  if (!desc || desc.length > 1024) fail(where, `description length ${desc.length} (1-1024)`);
  if (/[<>]/.test(desc)) fail(where, 'description contains < or >');
  if (fm.compatibility && fm.compatibility.length > 500) fail(where, 'compatibility over 500 characters');
  if (fm.license !== 'MIT') fail(where, 'license is not MIT');
  if (text.split('\n').length > 500) fail(where, 'SKILL.md over 500 lines');
  if (!/\binstrument\b/.test(text)) fail(where, 'SKILL.md does not state its instrument choice');
  const refCopy = join(dir, 'references', 'fundingdata.md');
  if (!existsSync(refCopy)) fail(where, 'references/fundingdata.md missing (run node scripts/sync-references.mjs)');
  else if (normalize(readFileSync(refCopy, 'utf8')) !== normalize(refSource)) fail(where, 'references/fundingdata.md differs from references/fundingdata.md at the root (run node scripts/sync-references.mjs)');
  const exDir = join(dir, 'examples');
  const examples = existsSync(exDir) ? readdirSync(exDir).filter((f) => /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/.test(f)) : [];
  if (examples.length === 0) fail(where, 'no dated example in examples/ (YYYY-MM-DD-name.md)');
  for (const ref of text.matchAll(/`(examples\/[^`]+\.md)`/g)) {
    if (!existsSync(join(dir, ref[1]))) fail(where, `SKILL.md names ${ref[1]}, which does not exist`);
  }
  for (const ex of examples) {
    const body = normalize(readFileSync(join(exDir, ex), 'utf8'));
    if (!body.includes('Source: FundingData')) fail(`${where}/examples/${ex}`, 'no "Source: FundingData" attribution');
    if (body.split('\n')[0] !== NOTICE) fail(`${where}/examples/${ex}`, 'first line is not the NOTICE line (examples are not MIT-licensed)');
    if (!/^Dated snapshot: /m.test(body)) fail(`${where}/examples/${ex}`, 'not labelled "Dated snapshot:"');
  }
}

// Manifests
try {
  const plugin = JSON.parse(readFileSync(join(root, '.claude-plugin', 'plugin.json'), 'utf8'));
  if (!plugin.name) fail('.claude-plugin/plugin.json', 'name missing');
  const market = JSON.parse(readFileSync(join(root, '.claude-plugin', 'marketplace.json'), 'utf8'));
  if (!market.name || !market.owner || !Array.isArray(market.plugins)) fail('.claude-plugin/marketplace.json', 'name, owner or plugins missing');
  else if (!market.plugins.some((p) => p.name === plugin.name)) fail('.claude-plugin/marketplace.json', `does not list plugin "${plugin.name}"`);
} catch (e) {
  fail('.claude-plugin', `manifest does not parse: ${e.message}`);
}

// Secrets and addresses in every tracked-looking text file
const secretPatterns = [
  [/fdk_[A-Za-z0-9_-]{12,}/, 'FundingData API key'],
  [/sk-(ant-)?[A-Za-z0-9_-]{20,}/, 'API secret key'],
  [/gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}/, 'GitHub token'],
  [/xox[abprs]-[A-Za-z0-9-]{10,}/, 'Slack token'],
  [/hooks\.slack\.com\/services\/T[A-Z0-9]+\/[A-Z0-9]+\/[A-Za-z0-9]+/, 'Slack webhook URL'],
  [/discord(app)?\.com\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+/, 'Discord webhook URL'],
  [/AIza[0-9A-Za-z_-]{30,}/, 'Google API key'],
  [/phx_[A-Za-z0-9]{20,}/, 'PostHog personal key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
];
const allowedEmails = new Set(['contact@fundingdata.com']);
function walk(dir) {
  for (const n of readdirSync(dir)) {
    if (n === '.git' || n === 'node_modules') continue;
    const p = join(dir, n);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(md|json|mjs|js|yml|yaml|txt|toml|sh|py)$|^LICENSE$/.test(n)) continue;
    if (p === fileURLToPath(import.meta.url)) continue;
    const text = readFileSync(p, 'utf8');
    for (const [re, label] of secretPatterns) if (re.test(text)) fail(relative(root, p), `looks like a ${label}`);
    for (const m of text.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}\b/g)) {
      if (!allowedEmails.has(m[0].toLowerCase())) fail(relative(root, p), `email address ${m[0]}`);
    }
  }
}
walk(root);

if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join('\n'));
  process.exit(1);
}
console.log(`ok: ${skills.length} skills, references in sync, examples present with NOTICE and snapshot label, manifests parse, no secrets or email addresses found`);
