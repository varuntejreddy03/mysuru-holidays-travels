import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Client images are stored as base64 text in .assets-b64/ (the GitHub
// connector push is UTF-8 only) and materialised as real .webp files
// before Vite copies public/ into dist/.
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, '.assets-b64');
const outDir = join(root, 'public/images/client');
// Clear first so removed packages' photos never linger in the deploy.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
let count = 0;
for (const name of readdirSync(srcDir)) {
  if (!name.endsWith('.webp.b64')) continue;
  const out = name.slice(0, -4);
  writeFileSync(join(outDir, out), Buffer.from(readFileSync(join(srcDir, name), 'utf8').trim(), 'base64'));
  count += 1;
}
console.log(`decoded ${count} client images to public/images/client/`);
