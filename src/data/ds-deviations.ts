// Deliberate differences between the design system artifact and the site that the token comparison cannot see.
// Token values that differ are reported automatically; list here only what is a decision about usage.

export type SectionId = 'identity' | 'writing' | 'colours' | 'typography' | 'spacing' | 'shape' | 'components' | 'contributing';

export interface Deviation { id: string; section: SectionId; topic: string; ds: string; site: string; reason?: string }

export const DEVIATIONS: Deviation[] = [
  {
    id: 'body-font',
    section: 'typography',
    topic: 'Running text',
    ds: 'Newsreader (variable serif) for body copy.',
    site: 'Gill Sans for body copy, like headings and UI.',
  },
  {
    id: 'self-hosted-fonts',
    section: 'typography',
    topic: 'Font loading',
    ds: 'Newsreader and Geist Mono load from Google Fonts.',
    site: 'Every font is self-hosted as WOFF2 under public/fonts/.',
  },
  {
    id: 'graphite-bands',
    section: 'shape',
    topic: 'Graphite surfaces',
    ds: 'Graphite is for inverse sections, the page footer, stage slides and the ticket pass, not the page hero. The header is translucent paper.',
    site: 'The header and hero are graphite too. The header is solid, without the translucency and blur the design system gives it.',
  },
  {
    id: 'scroll-title',
    section: 'components',
    topic: 'ScrollTitle',
    ds: 'Headline weight follows scroll position (400 to 700 and back).',
    site: 'ScrollTitle is a static headline: the scroll-driven weight is dropped.',
  },
];

export const COMPONENT_ALIASES: Record<string, { site: string; note: string }> = {
  Logo: { site: 'src/components/sections/HeroLogo.astro', note: 'The site renders the logo as images in the hero and header.' },
};
