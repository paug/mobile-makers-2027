import { test, expect } from 'bun:test';
import { parseCssVars, compareTokens, toCssValue, type DsTokenFile } from '../../src/lib/ds/tokens.ts';

const file = (tokens: { name: string; value: string }[]): DsTokenFile =>
  ({ color: { tokens } }) as unknown as DsTokenFile;

test('parses several declarations per line', () => {
  const vars = parseCssVars(':root{--paper-0:#FFFFFF;--paper-1:#F7F7F5;/* x */--ink-1:#282828;}');
  expect(vars.get('paper-1')).toBe('#F7F7F5');
  expect(vars.size).toBe(3);
});

test('strips trailing kind comments', () => {
  const vars = parseCssVars(':root{--fold-corner-clip:polygon(0 0,100% 100%,0 100%);/* @kind other */}');
  expect(vars.get('fold-corner-clip')).toBe('polygon(0 0,100% 100%,0 100%)');
});

test('resolves var chains and normalises', () => {
  const site = parseCssVars(':root{--brand:var(--red-strong);--red-strong:#D83823;--border-subtle:rgba(40,40,40,.1);}');
  const checks = compareTokens(file([
    { name: 'brand', value: '#d83823' },
    { name: 'border-subtle', value: 'rgba(40, 40, 40, 0.1)' },
  ]), site);
  expect(checks.map((c) => c.status)).toEqual(['same', 'same']);
});

test('compares the fold scale', () => {
  const fold = { fold: { tokens: [{ name: 'fold-md', value: '40px' }] } } as unknown as DsTokenFile;
  expect(compareTokens(fold, parseCssVars(':root{--fold-sm:28px;--fold-md:40px;}')).map((c) => [c.group, c.status])).toEqual([['fold', 'same']]);
});

test('flags different and missing', () => {
  const site = parseCssVars(':root{--fold-corner:14px;}');
  const [corner, absent] = compareTokens(file([
    { name: 'fold-corner', value: '28px' },
    { name: 'surface-tint', value: '#000' },
  ]), site);
  expect(corner.status).toBe('different');
  expect(corner.siteValue).toBe('14px');
  expect(absent.status).toBe('missing');
  expect(absent.siteValue).toBeNull();
});

test('survives circular references', () => {
  const site = parseCssVars(':root{--a:var(--b);--b:var(--a);}');
  const [a] = compareTokens(file([{ name: 'a', value: '#000' }]), site);
  expect(a.status).toBe('different');
});

test('resolves design token references', () => {
  const site = parseCssVars(':root{--red-strong:#D83823;--brand:var(--red-strong);}');
  const [brand] = compareTokens(file([{ name: 'brand', value: '{red-strong}' }]), site);
  expect(brand.status).toBe('same');
});

test('turns token references into css variables', () => {
  expect(toCssValue('{red-strong}')).toBe('var(--red-strong)');
  expect(toCssValue('0 1px 2px {ink-1}')).toBe('0 1px 2px var(--ink-1)');
  expect(toCssValue('#FFFFFF')).toBe('#FFFFFF');
});
