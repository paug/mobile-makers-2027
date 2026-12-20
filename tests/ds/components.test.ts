import { test, expect } from 'bun:test';
import { apiMissing, componentEntries, siteAdditions } from '../../src/lib/ds/components.ts';

const aliases = { Logo: { site: 'src/components/sections/HeroLogo.astro', note: 'Images.' } };
const base = {
  components: [{ name: 'Button', group: 'core' }, { name: 'Logo', group: 'core' }, { name: 'Dialog', group: 'feedback' }],
  docs: { Button: { readme: 'B', dts: 'BP' }, Logo: { readme: 'L', dts: 'LP' } },
  siteFiles: ['Button'],
  aliases,
  demos: ['Button'],
};

test('matches site components by name', () => {
  const [button, , dialog] = componentEntries(base);
  expect(button.status).toBe('site');
  expect(button.sitePath).toBe('src/components/ds/Button.astro');
  expect(dialog.status).toBe('ds-only');
  expect(dialog.sitePath).toBeNull();
});

test('applies aliases', () => {
  const logo = componentEntries(base)[1];
  expect(logo.status).toBe('site');
  expect(logo.sitePath).toBe('src/components/sections/HeroLogo.astro');
  expect(logo.note).toBe('Images.');
});

test('keeps components without docs', () => {
  const dialog = componentEntries(base)[2];
  expect(dialog.name).toBe('Dialog');
  expect(dialog.readme).toBeNull();
  expect(dialog.dts).toBeNull();
});

test('reports demos', () => {
  expect(componentEntries(base).map((c) => c.hasDemo)).toEqual([true, false, false]);
});

test('lists site additions', () => {
  expect(siteAdditions(['Button', 'Slot', 'Bugdroid'], ['Button'])).toEqual(['Bugdroid', 'Slot']);
});

test('flags a missing api on components not on the site', () => {
  const entries = componentEntries({ ...base, docs: { ...base.docs, Dialog: { readme: 'D' } } });
  expect(entries.map(apiMissing)).toEqual([false, false, true]);
});
