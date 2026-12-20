// Build-time loader for the design system snapshot in design-system/ (written by the ds-pull skill).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { COMPONENT_ALIASES } from '../../data/ds-deviations.ts';
import { componentEntries, siteAdditions, type ComponentEntry } from './components.ts';
import { REQUIRED_SECTIONS, requireSections, splitSections } from './readme.ts';
import { compareTokens, parseCssVars, type DsTokenFile, type TokenCheck } from './tokens.ts';

export interface DsSource {
  slug: string;
  url: string;
  version: string;
  syncedAt: string;
  components: { name: string; group: string }[];
}

export interface Snapshot {
  source: DsSource;
  tokens: DsTokenFile;
  sections: Record<string, string>;
  tokenChecks: TokenCheck[];
  components: ComponentEntry[];
  additions: string[];
}

const ROOT = process.cwd();
const SNAP = join(ROOT, 'design-system');
const read = (p: string) => readFileSync(p, 'utf8');
const readIf = (p: string) => (existsSync(p) ? read(p) : undefined);

export function loadSnapshot(demos: string[]): Snapshot {
  const source = JSON.parse(read(join(SNAP, 'SOURCE.json'))) as DsSource;
  const tokens = JSON.parse(read(join(SNAP, 'tokens.json'))) as DsTokenFile;
  const sections = splitSections(read(join(SNAP, 'README.md')));
  requireSections(sections, REQUIRED_SECTIONS);

  const tokenDir = join(ROOT, 'src/styles/ds/tokens');
  const siteCss = readdirSync(tokenDir).filter((f) => f.endsWith('.css')).map((f) => read(join(tokenDir, f))).join('\n');
  const tokenChecks = compareTokens(tokens, parseCssVars(siteCss));

  const docs: Record<string, { readme?: string; dts?: string }> = {};
  for (const { name } of source.components) {
    const dir = join(SNAP, 'components', name);
    docs[name] = { readme: readIf(join(dir, 'README.md')), dts: readIf(join(dir, `${name}.d.ts`)) };
  }
  const siteFiles = readdirSync(join(ROOT, 'src/components/ds')).filter((f) => f.endsWith('.astro')).map((f) => f.replace(/\.astro$/, ''));
  const components = componentEntries({ components: source.components, docs, siteFiles, aliases: COMPONENT_ALIASES, demos });
  const additions = siteAdditions(siteFiles, source.components.map((c) => c.name));

  return { source, tokens, sections, tokenChecks, components, additions };
}
