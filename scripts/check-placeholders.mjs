// Fails the build when a bracketed placeholder such as "[DATE]" or an em dash (banned by the copy rules) is rendered in dist/.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PLACEHOLDER = /\[[A-ZÀ-Ü][^\]]{1,80}\]/g;
const EM_DASH = new RegExp(String.fromCharCode(0x2014), 'g');

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (p.endsWith('.html')) yield p;
  }
}

let failed = false;
for (const file of htmlFiles('dist')) {
  const html = readFileSync(file, 'utf8');
  const hits = [...(html.match(PLACEHOLDER) ?? []), ...(EM_DASH.test(html) ? ['em dash'] : [])];
  EM_DASH.lastIndex = 0;
  if (hits.length) {
    failed = true;
    console.error(`${file}: ${[...new Set(hits)].join(', ')}`);
  }
}
if (failed) {
  console.error('Placeholder copy or em dash found in the built HTML (see above).');
  process.exit(1);
}
console.log('No placeholder copy or em dash in dist/.');
