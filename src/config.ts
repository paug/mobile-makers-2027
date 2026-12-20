// Site-wide switches and links. Replaces the design prototype's editable props.
// Canonical site origin. Components read Astro.site (set from this in astro.config.mjs).
export const SITE_URL = 'https://mobilemakers.fr';
export const CONTACT_EMAIL = 'contact@mobilemakers.fr';
export const CONTACT = 'mailto:' + CONTACT_EMAIL;

export const STATES = {
  showAgenda: false,
  cfpOpen: true,
  speakersAnnounced: false,
  showSponsorTiers: false,
  // 'regular': Early bird has ended, Regular is on sale, Late bird is not open yet.
  ticketPhase: 'regular' as 'soon' | 'early' | 'regular' | 'late',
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
// Photo: path under public/ (e.g. '/assets/team/renaud.jpg'); empty shows a plain colour block.
export const TEAM: [string, Hue, string, string][] = [
  ['Alex Bruneau', 'green', 'https://www.linkedin.com/in/alexandre-bruneau-03380654/', '/assets/team/alex.jpg'],
  ['Benjamin Gonin', 'blue', 'https://www.linkedin.com/in/benjamingonin/', '/assets/team/benjamin.jpg'],
  ['Edouard Marquez', 'red', 'https://www.linkedin.com/in/edouard-marquez-32431514/', '/assets/team/edouard.jpg'],
  ['Martin Bonnin', 'cyan', 'https://www.linkedin.com/in/martinbonnin/', '/assets/team/martin.jpg'],
  ['Nicolas Guillot', 'red', 'https://www.linkedin.com/in/guillotnico/', '/assets/team/nicolas.jpg'],
  ['Renaud Mathieu', 'cyan', 'https://www.linkedin.com/in/renaudmathieu1/', '/assets/team/renaud.jpg'],
];

// Confirmed sponsors, in display order within each tier. Logo: path under public/; empty shows a text tile. logoDark: light-on-dark variant, preferred since the tile is dark.
export type SponsorTier = 'gold' | 'silver';
export const SPONSOR_TIERS: SponsorTier[] = ['gold', 'silver'];
export const SPONSORS: { name: string; url: string; tier: SponsorTier; logo?: string; logoDark?: string }[] = [
  { name: 'Kotzilla', url: 'https://kotzilla.io/', tier: 'gold', logo: '/assets/sponsors/kotzilla.svg', logoDark: '/assets/sponsors/kotzilla-dark.svg' },
  { name: 'Radio France', url: 'https://www.radiofrance.fr/', tier: 'silver', logo: '/assets/sponsors/radio-france.png', logoDark: '/assets/sponsors/radio-france-dark.png' },
];

// Community partners, in display order. Logos are light-on-dark, for the dark partner cards.
export const PARTNERS: { name: string; url: string; logo: string }[] = [
  { name: 'PAUG', url: 'https://paug.fr/', logo: '/assets/partners/paug.svg' },
  { name: 'Flutter Meetup', url: 'https://www.meetup.com/pro/flutter/', logo: '/assets/partners/flutter-meetup.png' },
];

export type Hue = 'red' | 'cyan' | 'green' | 'blue';
