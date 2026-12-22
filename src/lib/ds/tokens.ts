// Design system tokens (tokens.json) and their comparison with the site's CSS custom properties.

export interface DsToken { name: string; value: string; usage?: string }

export type TokenGroup =
  | 'color' | 'spacing' | 'radius' | 'shadow' | 'fontSize' | 'lineHeight'
  | 'letterSpacing' | 'fontWeight' | 'borderWidth' | 'size' | 'fold';

export const TOKEN_GROUPS: TokenGroup[] = [
  'color', 'spacing', 'radius', 'shadow', 'fontSize', 'lineHeight', 'letterSpacing', 'fontWeight', 'borderWidth', 'size', 'fold',
];

export interface DsTypeStyle { name: string; [k: string]: string }

export type DsTokenFile = { [G in TokenGroup]: { note?: string; tokens: DsToken[] } } & {
  name: string;
  type: {
    fonts: { family: string; file: string; weight: string; style: string }[];
    families: Record<string, string>;
    groups: { name: string; family: string; note?: string; styles: DsTypeStyle[] }[];
  };
};

export interface TokenCheck {
  group: TokenGroup;
  name: string;
  dsValue: string;
  siteValue: string | null;
  usage?: string;
  status: 'same' | 'different' | 'missing';
}

/** Custom properties declared in a stylesheet, keyed without the leading dashes. Later declarations win. */
export function parseCssVars(css: string): Map<string, string> {
  const vars = new Map<string, string>();
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of clean.matchAll(/--([A-Za-z0-9_-]+)\s*:\s*([^;{}]+?)\s*(?=;|})/g)) vars.set(m[1], m[2].trim());
  return vars;
}

/** Expands var(--x), var(--x, fallback) and design token {x} references, up to 10 levels deep; unknown references stay as written. */
export function resolveValue(value: string, vars: Map<string, string>): string {
  let out = value;
  for (let depth = 0; depth < 10 && /var\(--|\{[A-Za-z0-9_-]+\}/.test(out); depth++) {
    const next = out.replace(/\{([A-Za-z0-9_-]+)\}/g, (whole, name: string) => vars.get(name) ?? whole).replace(/var\(--([A-Za-z0-9_-]+)\s*(?:,\s*([^()]*))?\)/g, (whole, name: string, fallback?: string) => {
      const v = vars.get(name);
      return v ?? (fallback !== undefined ? fallback.trim() : whole);
    });
    if (next === out) break;
    out = next;
  }
  return out;
}

/** A tokens.json value usable in CSS: {x} references become var(--x). */
export function toCssValue(value: string): string {
  return value.replace(/\{([A-Za-z0-9_-]+)\}/g, 'var(--$1)');
}

/** Lowercase, single spaces, no space after commas, and a leading zero on bare decimals. */
export function normalise(value: string): string {
  return value
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ',')
    .replace(/(^|[^0-9.])\.(\d)/g, '$10.$2')
    .trim();
}

export function compareTokens(file: DsTokenFile, site: Map<string, string>): TokenCheck[] {
  const checks: TokenCheck[] = [];
  for (const group of TOKEN_GROUPS) {
    for (const t of file[group]?.tokens ?? []) {
      const raw = site.get(t.name);
      const base = { group, name: t.name, dsValue: t.value, usage: t.usage };
      if (raw === undefined) {
        checks.push({ ...base, siteValue: null, status: 'missing' });
        continue;
      }
      const same = normalise(resolveValue(raw, site)) === normalise(resolveValue(t.value, site));
      checks.push({ ...base, siteValue: raw, status: same ? 'same' : 'different' });
    }
  }
  return checks;
}
