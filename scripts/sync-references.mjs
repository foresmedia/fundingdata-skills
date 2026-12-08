// Copies references/fundingdata.md into every skills/<name>/references/ folder.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(join(root, 'references', 'fundingdata.md'), 'utf8');
for (const name of readdirSync(join(root, 'skills'))) {
  const dir = join(root, 'skills', name);
  if (!statSync(dir).isDirectory()) continue;
  mkdirSync(join(dir, 'references'), { recursive: true });
  writeFileSync(join(dir, 'references', 'fundingdata.md'), source);
  console.log(`synced skills/${name}/references/fundingdata.md`);
}
