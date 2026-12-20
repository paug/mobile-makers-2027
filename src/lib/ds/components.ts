// Design system components and their status on the site.

export interface ComponentEntry {
  name: string;
  group: string;
  readme: string | null;
  dts: string | null;
  status: 'site' | 'ds-only';
  sitePath: string | null;
  note: string | null;
  hasDemo: boolean;
}

export interface ComponentInput {
  components: { name: string; group: string }[];
  docs: Record<string, { readme?: string; dts?: string }>;
  /** Basenames of src/components/ds/*.astro */
  siteFiles: string[];
  aliases: Record<string, { site: string; note: string }>;
  demos: string[];
}

export function componentEntries(input: ComponentInput): ComponentEntry[] {
  return input.components.map(({ name, group }) => {
    const doc = input.docs[name] ?? {};
    const alias = input.aliases[name];
    const onSite = input.siteFiles.includes(name);
    const sitePath = onSite ? `src/components/ds/${name}.astro` : alias ? alias.site : null;
    return {
      name,
      group,
      readme: doc.readme ?? null,
      dts: doc.dts ?? null,
      status: sitePath ? 'site' : 'ds-only',
      sitePath,
      note: alias?.note ?? null,
      hasDemo: input.demos.includes(name),
    };
  });
}

/** A component the site lacks and whose API (.d.ts) is not in the snapshot, so there is no spec to build against. */
export function apiMissing(c: ComponentEntry): boolean {
  return c.status === 'ds-only' && c.dts === null;
}

/** Site components with no design system counterpart, sorted. */
export function siteAdditions(siteFiles: string[], dsNames: string[]): string[] {
  return siteFiles.filter((f) => !dsNames.includes(f)).sort();
}
