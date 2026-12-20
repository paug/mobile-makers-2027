// Fails the build when a bracketed placeholder such as "[DATE]" or an em dash (banned by the copy rules) is rendered in dist/,
// or when French text misses the space before "!" or "?".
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

// French typography: "!" and "?" must follow a space (ideally a no-break one), e.g. "Oui !".
// Only visible prose of French pages (html lang="fr") is checked: scripts, styles, code, comments and tags (so URLs and
// attributes) are stripped first.
const FR_PUNCT = /[a-zà-ÿ][!?]/gi;

function visibleText(html) {
  return html
    .replace(/<(script|style|svg|noscript|pre|code)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' ');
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
  if (/<html[^>]*\blang="fr"/i.test(html)) {
    const text = visibleText(html);
    const bad = [...text.matchAll(FR_PUNCT)].map((m) => text.slice(Math.max(0, m.index - 12), m.index + 4).replace(/\s+/g, ' '));
    if (bad.length) {
      failed = true;
      console.error(`${file}: missing space before ! or ? in French text: ${[...new Set(bad)].join(' | ')}`);
    }
  }
}
if (failed) {
  console.error('Placeholder copy, em dash or French typography issue found in the built HTML (see above).');
  process.exit(1);
}
console.log('No placeholder copy or em dash in dist/.');
