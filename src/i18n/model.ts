// Builds the page view model for a language, ported from the prototype's renderVals().
import { T, type Lang } from './copy';
import { CONTACT, LINKS, SPONSOR_TIERS, STATES, TICKET_TIERS, type Hue } from '../config';

const ANCHORS = ['#venue', '#agenda', '#speakers', '#tickets', '#sponsors', '#cfp', '#team'];

// Legal pages plus the standalone CFP and tickets pages, one slug per language. Keys match copy.ts footerLinks where they exist.
export const LEGAL_PAGES = {
  fr: { coc: '/code-de-conduite/', legal: '/mentions-legales/', privacy: '/confidentialite/', faq: '/faq/', cfp: '/appel-a-talks/', tickets: '/billetterie/' },
  en: { coc: '/en/code-of-conduct/', legal: '/en/legal-notice/', privacy: '/en/privacy/', faq: '/en/faq/', cfp: '/en/call-for-papers/', tickets: '/en/tickets/' },
} as const;
export type LegalKey = keyof typeof LEGAL_PAGES.fr;

const HUES: Record<Hue, [string, string]> = {
  red: ['var(--red)', 'var(--red-dark)'],
  cyan: ['var(--cyan)', 'var(--cyan-dark)'],
  green: ['var(--green)', 'var(--green-dark)'],
  blue: ['var(--blue)', 'var(--blue-dark)'],
};

// `langHrefs` is where the language switch should go; defaults to the two home pages.
export async function buildModel(lang: Lang, langHrefs: Record<Lang, string> = { fr: '/', en: '/en/' }) {
  const t = T[lang];
  const L = LINKS;
  const home = lang === 'fr' ? '/' : '/en/';
  // Imported lazily: astro.config.mjs imports this file outside of Astro, where astro:content does not exist.
  const { loadContent } = await import('./load-content');
  const content = await loadContent();
  // The speakers section switches on as soon as the first speaker file is added.
  const speakersAnnounced = content.speakers.length > 0;
  const { showAgenda, cfpOpen, showSponsorTiers, ticketPhase: phase, earlyBirdSoldOut } = STATES;

  const socials = ([['linkedin', 'LinkedIn', L.linkedinUrl], ['x-social', 'X', L.xUrl], ['bluesky', 'Bluesky', L.bskyUrl], ['youtube', 'YouTube', L.youtubeUrl], ['mail', 'Email', CONTACT]] as [string | null, string, string][])
    .filter(([, , href]) => href)
    .map(([icon, label, href]) => ({ icon, label, href, target: href.startsWith('mailto:') ? '_self' : '_blank' }));

  const navItems = t.nav.map((label, i) => ({ label, anchor: ANCHORS[i], href: home + ANCHORS[i] })).filter((n) => showAgenda || n.anchor !== '#agenda');

  const colors: Record<string, string> = { social: 'var(--cyan-ink)', keynote: 'var(--red-strong)', parallel: 'var(--ink-1)', tbc: 'var(--ink-3)', party: 'var(--red-strong)' };
  const tagBg: Record<string, string> = { social: 'var(--cyan-light)', keynote: 'var(--cyan-light)', parallel: 'var(--paper-2)', tbc: 'var(--cyan-light)', party: 'var(--cyan-light)' };
  const placeholderTalk = (track: string, lng: string) => ({ ...t.talk, track, lang: lng });
  const slots = content.agenda.map(({ time, title: titles, kind, note: notes, talks }) => {
    const title = titles[lang];
    const note = notes?.[lang];
    const talksOf = (track: 'Android' | 'Flutter', fallback: [string, string][]) =>
      talks.length ? talks.filter((tk) => tk.track === track).map((tk) => ({ title: tk.title[lang], speaker: tk.speaker, dur: tk.duration, track, lang: tk.language })) : fallback.map(([tr, lng]) => placeholderTalk(tr, lng));
    return {
    time, title, kind, note, color: colors[kind], tagBg: tagBg[kind], tbc: kind === 'tbc', parallel: kind === 'parallel',
    tag: kind === 'parallel' ? t.trackAndroid + ' + ' + t.trackFlutter : t.trackShared,
    android: talksOf('Android', [['Android', 'FR'], ['Android', 'EN']]),
    flutter: talksOf('Flutter', [['Flutter', 'EN'], ['Flutter', 'FR']]),
    };
  });

  // Soon: nothing on sale yet. Then Early bird, Regular and Late bird open one after the other.
  const states = { soon: ['soon', 'soon', 'soon'], early: ['available', 'soon', 'soon'], regular: ['ended', 'available', 'soon'], late: ['ended', 'ended', 'available'] }[phase];
  const tickets = t.tierNames.map((name, i) => {
    const soldOut = i === 0 && earlyBirdSoldOut;
    const s = soldOut ? 'ended' : states[i];
    return {
      name, opensAt: TICKET_TIERS[i]?.opensAt, price: t.price(t.prices[i]), window: t.windows[i],
      available: s === 'available', soon: s === 'soon', ended: s === 'ended',
      badge: soldOut ? t.soldOut : s === 'ended' ? t.ended : s === 'available' ? t.available : null,
      badgeTone: (s === 'ended' ? 'brand' : s === 'soon' ? 'neutral' : 'success') as 'brand' | 'neutral' | 'success',
      nameColor: s !== 'available' ? 'var(--ink-3)' : 'var(--red-strong)',
      priceColor: s !== 'available' ? 'var(--ink-3)' : 'var(--ink-1)',
    };
  });

  const tiers = ([['Platinum', 2, 320, '2.3', 140], ['Gold', 3, 240, '2.15', 112], ['Silver', 4, 180, '2.05', 88], ['Digital', 6, 140, '1.95', 72]] as const)
    .map(([name, n, minw, ratio, h]) => ({ name, minw, ratio, h, tiles: Array.from({ length: n }, (_, i) => i) }));

  const team = content.team.map(({ name, hue, linkedin, photo }, i) => ({ name, id: 'team-' + i, hue: HUES[hue][0], hueDark: HUES[hue][1], linkedin, photo }));

  const speakers = content.speakers.map((sp) => ({
    name: sp.name, role: sp.role[lang], company: sp.company, topics: [sp.track, sp.language], hue: sp.hue,
    bio: sp.bio?.[lang], photo: sp.photo, keynote: sp.keynote, linkedin: sp.linkedin, website: sp.website,
  }));

  const legal = LEGAL_PAGES[lang];
  const footerHref: Record<string, string> = { ...legal, blog: home + 'blog/', '#sponsors': home + '#sponsors' };

  return {
    lang, t, L, home, langHrefs, legal, socials, navItems, showAgenda, cfpOpen, speakersAnnounced, showSponsorTiers,
    highlights: t.highlights.map(([n, label, detail]) => ({ n, label, detail })),
    venueStats: t.venueStats.map(([n, l]) => ({ n, l })),
    venueRows: t.venueRows.map(([icon, text]) => ({ icon, text })),
    venueSlides: t.venueSlides.map(([file, caption]) => ({ src: `/assets/venue/${file}.webp`, src600: `/assets/venue/${file}-600.webp`, caption })),
    pastPhotos: t.pastPhotos.map(([file, caption, year]) => ({ src: `/assets/editions/${file}.webp`, src600: `/assets/editions/${file}-600.webp`, caption, year })),
    slots, speakers, tiers, sponsorGroups: SPONSOR_TIERS.map((tier) => ({ tier, sponsors: content.sponsors.filter((s) => s.tier === tier) })).filter((g) => g.sponsors.length > 0), partners: content.partners, tickets,
    ticketNotes: t.ticketNotes.map(([icon, text]) => ({ icon, text })),
    whySponsor: t.whySponsor.map(([title, body]) => ({ title, body })),
    cfpClosedHref: showAgenda ? '#agenda' : '#tickets',
    cfpClosedCta: showAgenda ? t.ctaAgenda : t.ctaTicket,
    cfpFormats: t.cfpFormats.map(([name, dur]) => ({ name, dur })),
    cfpDates: t.cfpDates.map(([name, date]) => ({ name, date })),
    team,
    footerLinks: t.footerLinks.map(([label, href]) => ({ label, href: footerHref[href] ?? href })),
  };
}

export type Model = Awaited<ReturnType<typeof buildModel>>;
