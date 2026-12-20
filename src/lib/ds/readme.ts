// Reads the design system README: sections by heading, bold lead-in bullets, and safe markdown rendering.
import { Marked } from 'marked';

export const REQUIRED_SECTIONS = ['Concept', 'CONTENT FUNDAMENTALS', 'VISUAL FOUNDATIONS', 'ICONOGRAPHY', 'Components'] as const;

const EM_DASH = String.fromCharCode(8212);

/** Heading text before the first " · " or " (", so "Concept · Origami" is "Concept". */
export function headingKey(text: string): string {
  return text.split(' · ')[0].split(' (')[0].trim();
}

/** Level-2 sections keyed by headingKey; each body keeps its ### subsections. Text before the first ## is dropped. */
export function splitSections(md: string): Record<string, string> {
  const out: Record<string, string> = {};
  let key: string | null = null;
  let body: string[] = [];
  const flush = () => { if (key !== null) out[key] = body.join('\n').trim(); };
  for (const line of md.split('\n')) {
    const m = line.match(/^## (.+)$/);
    if (m) { flush(); key = headingKey(m[1]); body = []; }
    else if (key !== null) body.push(line);
  }
  flush();
  return out;
}

export function requireSections(s: Record<string, string>, names: readonly string[]): void {
  const missing = names.filter((n) => !(n in s));
  if (missing.length) throw new Error(`Design system README is missing section(s): ${missing.join(', ')}`);
}

/** Section keys the page does not place and does not skip on purpose, in README order. */
export function extraSections(s: Record<string, string>, used: readonly string[], skip: readonly string[]): string[] {
  return Object.keys(s).filter((k) => !used.includes(k) && !skip.includes(k));
}

/** Top-level "- **Lead**: text" bullets keyed by Lead; indented continuation lines stay in the value. */
export function leadBullets(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  let key: string | null = null;
  for (const line of body.split('\n')) {
    const m = line.match(/^- \*\*(.+?)\*\*\s*:?\s*(.*)$/);
    if (m) { key = m[1]; out[key] = m[2]; }
    else if (key !== null && /^\s+\S/.test(line)) out[key] += '\n' + line;
    else key = null;
  }
  return out;
}

export function noEmDash(s: string): string {
  return s.split(new RegExp(`\\s*${EM_DASH}\\s*`)).join(', ');
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Raw HTML in the snapshot is shown as text, never injected into the page.
// The block tokenizer is turned off so a line that starts with a tag stays a paragraph and keeps its inline markdown.
const md = new Marked({
  tokenizer: { html: () => undefined },
  renderer: { html: ({ text }) => escapeHtml(text) },
});

export function renderMarkdown(src: string): string {
  return md.parse(noEmDash(src), { async: false }) as string;
}
