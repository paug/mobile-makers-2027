// Site-wide switches and links. Replaces the design prototype's editable props.
// Canonical site origin. Components read Astro.site (set from this in astro.config.mjs).
export const SITE_URL = 'https://mobilemakers.fr';
export const CONTACT_EMAIL = 'contact@mobilemakers.fr';
export const CONTACT = 'mailto:' + CONTACT_EMAIL;

// "Now" for date-driven states. BUILD_DATE (ISO date or datetime) fakes it, e.g. BUILD_DATE=2027-01-20 bun run build.
// The site is rebuilt daily by the scheduled deploy workflow, so these states follow the calendar.
const buildDate = process.env.BUILD_DATE;
export const NOW = buildDate ? new Date(buildDate) : new Date();
if (Number.isNaN(NOW.getTime())) throw new Error(`Invalid BUILD_DATE: ${buildDate}`);

// The CFP closes at the end of this day, Paris time.
export const CFP_CLOSES_AT = '2027-01-18T23:59:59+01:00';

// Ticket tiers in sale order: Early bird, Regular, Late bird. ISO dates with offset; leave one out when unknown.
// A tier with neither date keeps the manual ticketPhase below. TODO: fill in once the ticketing calendar is confirmed.
export const TICKET_TIERS: { opensAt?: string; closesAt?: string }[] = [{}, {}, {}];

export type TicketPhase = 'soon' | 'early' | 'regular' | 'late';
// Phase from the tier dates, or undefined when no tier has dates (manual fallback).
export function ticketPhaseAt(now: Date): TicketPhase | undefined {
  if (!TICKET_TIERS.some((tier) => tier.opensAt || tier.closesAt)) return undefined;
  const phases: TicketPhase[] = ['early', 'regular', 'late'];
  // A tier is on sale from its opensAt (or the previous tier's closesAt) until its own closesAt.
  let current: TicketPhase = 'soon';
  TICKET_TIERS.forEach((tier, i) => {
    const opened = tier.opensAt ? now >= new Date(tier.opensAt) : i > 0 && TICKET_TIERS[i - 1].closesAt ? now >= new Date(TICKET_TIERS[i - 1].closesAt!) : false;
    if (opened) current = phases[i];
  });
  return current;
}

export const STATES = {
  showAgenda: false,
  // Open until CFP_CLOSES_AT, computed from the build date
  cfpOpen: NOW <= new Date(CFP_CLOSES_AT),
  speakersAnnounced: false,
  showSponsorTiers: false,
  // Manual fallback, used while TICKET_TIERS has no dates.
  // 'regular': Early bird has ended, Regular is on sale, Late bird is not open yet.
  ticketPhase: (ticketPhaseAt(NOW) ?? 'regular') as TicketPhase,
  // Overrides the Early bird tier with a "Sold out" badge, whatever the phase
  earlyBirdSoldOut: true,
};

export const LINKS = {
  // Short links on the site domain, redirected by Firebase Hosting to the ticketing, CFP and sponsor deck
  ticketUrl: SITE_URL + '/tickets',
  cfpUrl: SITE_URL + '/cfp',
  sponsorUrl: SITE_URL + '/sponsor-deck',
  // Direct links, for buttons that should skip the redirect
  billetwebUrl: 'https://www.billetweb.fr/mobile-makers-2027',
  conferenceHallUrl: 'https://conference-hall.io/mobile-makers-2027',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=UGC+Cin%C3%A9+Cit%C3%A9+Bercy+Paris',
  linkedinUrl: 'https://www.linkedin.com/company/mobile-makers/about/',
  xUrl: 'https://x.com/AndroidMakersFR',
  bskyUrl: 'https://bsky.app/profile/androidmakers.bsky.social',
  youtubeUrl: 'https://www.youtube.com/@Mobile-Makers',
};

// [name, hue, LinkedIn URL, photo]; leave the URL empty to hide the link.
// Photo: path under public/ (e.g. '/assets/team/renaud.webp'); empty shows a plain colour block.
export const TEAM: [string, Hue, string, string][] = [
  ['Alex Bruneau', 'green', 'https://www.linkedin.com/in/alexandre-bruneau-03380654/', '/assets/team/alex.webp'],
  ['Benjamin Gonin', 'blue', 'https://www.linkedin.com/in/benjamingonin/', '/assets/team/benjamin.webp'],
  ['Edouard Marquez', 'red', 'https://www.linkedin.com/in/edouard-marquez-32431514/', '/assets/team/edouard.webp'],
  ['Martin Bonnin', 'cyan', 'https://www.linkedin.com/in/martinbonnin/', '/assets/team/martin.webp'],
  ['Nicolas Guillot', 'red', 'https://www.linkedin.com/in/guillotnico/', '/assets/team/nicolas.webp'],
  ['Renaud Mathieu', 'cyan', 'https://www.linkedin.com/in/renaudmathieu1/', '/assets/team/renaud.webp'],
];

// Confirmed sponsors, in display order within each tier. Logo: path under public/; empty shows a text tile. logoDark: light-on-dark variant, preferred since the tile is dark.
export type SponsorTier = 'gold' | 'silver';
export const SPONSOR_TIERS: SponsorTier[] = ['gold', 'silver'];
// width/height are the intrinsic pixel size of the file actually shown (logoDark ?? logo), used to reserve space and avoid layout shift.
export const SPONSORS: { name: string; url: string; tier: SponsorTier; logo?: string; logoDark?: string; width?: number; height?: number }[] = [
  { name: 'Kotzilla', url: 'https://kotzilla.io/', tier: 'gold', logo: '/assets/sponsors/kotzilla.svg', logoDark: '/assets/sponsors/kotzilla-dark.svg', width: 128, height: 32 },
  { name: 'Radio France', url: 'https://www.radiofrance.fr/', tier: 'silver', logo: '/assets/sponsors/radio-france.webp', logoDark: '/assets/sponsors/radio-france-dark.webp', width: 521, height: 100 },
];

// Community partners, in display order. Logos are light-on-dark, for the dark partner cards.
export const PARTNERS: { name: string; url: string; logo: string; width: number; height: number }[] = [
  { name: 'PAUG', url: 'https://paug.fr/', logo: '/assets/partners/paug.svg', width: 118, height: 86 },
  { name: 'Flutter Meetup', url: 'https://www.meetup.com/pro/flutter/', logo: '/assets/partners/flutter-meetup.webp', width: 207, height: 100 },
];

export type Hue = 'red' | 'cyan' | 'green' | 'blue';
