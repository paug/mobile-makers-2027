// Fails the build when a home page HTML file grows past its budget.
// HTML is not cached across pages or languages and is parsed on the critical path, so its weight
// shows up in mobile LCP. Move repeated inline styles into classes and keep big SVG minified.
import { readFileSync } from 'node:fs';

const BUDGET_BYTES = 80 * 1024;
const PAGES = ['dist/index.html', 'dist/en/index.html'];

let failed = false;
for (const page of PAGES) {
  const size = readFileSync(new URL(`../${page}`, import.meta.url)).length;
  const kb = (size / 1024).toFixed(1);
  if (size > BUDGET_BYTES) {
    console.error(`${page} is ${kb} KB, over the ${BUDGET_BYTES / 1024} KB budget.`);
    failed = true;
  } else {
    console.log(`${page}: ${kb} KB (budget ${BUDGET_BYTES / 1024} KB)`);
  }
}
process.exit(failed ? 1 : 0);
