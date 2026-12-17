// Applies an English translation map to the CollarLink frontend source.
// Usage: node tools/translate.mjs <checkout-dir>
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const MAP = JSON.parse(gunzipSync(Buffer.from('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', 'base64')).toString('utf8'));
const pairs = MAP.slice().sort((a, b) => b[0].length - a[0].length);

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(jsx?|html)$/.test(entry)) out.push(full);
  }
  return out;
}

const root = process.argv[2];
if (!root) { console.error('usage: node translate.mjs <checkout-dir>'); process.exit(1); }

let changed = 0, hits = 0;
for (const file of [...walk(join(root, 'src')), join(root, 'index.html')]) {
  const before = readFileSync(file, 'utf8');
  let after = before;
  for (const [es, en] of pairs) {
    if (after.includes(es)) { hits += after.split(es).length - 1; after = after.split(es).join(en); }
  }
  if (after !== before) { writeFileSync(file, after); changed++; }
}
console.log(`translated ${hits} strings across ${changed} files`);
