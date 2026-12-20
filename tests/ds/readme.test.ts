import { test, expect } from 'bun:test';
import { extraSections, headingKey, splitSections, requireSections, REQUIRED_SECTIONS, leadBullets, noEmDash, renderMarkdown } from '../../src/lib/ds/readme.ts';

test('normalises heading keys', () => {
  expect(headingKey('Concept · Origami')).toBe('Concept');
  expect(headingKey('Consuming this system (generated, do not edit)')).toBe('Consuming this system');
  const s = splitSections('# Title\n\nintro\n\n## Concept · Origami\nPaper.\n\n## Components\nList.\n### Intentional additions\n- Icon\n');
  expect(Object.keys(s)).toEqual(['Concept', 'Components']);
  expect(s.Components).toContain('### Intentional additions');
  expect(s.Concept.trim()).toBe('Paper.');
});

test('names missing sections', () => {
  expect(() => requireSections({ Concept: 'x' }, REQUIRED_SECTIONS)).toThrow(
    'Design system README is missing section(s): CONTENT FUNDAMENTALS, VISUAL FOUNDATIONS, ICONOGRAPHY, Components',
  );
});

test('reads bold lead bullets', () => {
  expect(leadBullets('- **Colour**: red and cyan.\n- **Type**: Gill Sans.')).toEqual({ Colour: 'red and cyan.', Type: 'Gill Sans.' });
  expect(leadBullets('- **Motion (M3 touch)**: springs\n  and more.')).toEqual({ 'Motion (M3 touch)': 'springs\n  and more.' });
});

test('replaces em dashes', () => {
  const D = String.fromCharCode(8212);
  expect(noEmDash('a' + D + 'b')).toBe('a, b');
  expect(noEmDash('a ' + D + ' b')).toBe('a, b');
});

test('escapes raw html', () => {
  const html = renderMarkdown('<script>x</script> **b**');
  expect(html).toContain('&lt;script&gt;');
  expect(html).toContain('<strong>b</strong>');
  expect(html).not.toContain('<script>');
});

test('lists sections the page does not place', () => {
  const s = { Concept: 'a', Fonts: 'b', Index: 'c', Changelog: 'd' };
  expect(extraSections(s, ['Concept', 'Fonts'], ['Index'])).toEqual(['Changelog']);
});
