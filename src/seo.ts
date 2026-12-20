// Single source of truth for the structured data (JSON-LD): the organization and the event facts.
// Pages pass their own origin (Astro.site) so nothing here hard-codes the domain.
import { CONTACT_EMAIL, LINKS } from './config';

export const ORGANIZATION = {
  name: 'Paris Android User Group (PAUG)',
  alternateName: 'PAUG',
  email: CONTACT_EMAIL,
  logo: '/icon-512.png',
  sameAs: [LINKS.linkedinUrl, LINKS.xUrl, LINKS.bskyUrl, LINKS.youtubeUrl].filter(Boolean),
};

export const EVENT_FACTS = {
  name: 'Mobile Makers 2027',
  // Formerly Android Makers: the blog post announcing the new format explains the change.
  alternateName: 'Android Makers 2027',
  startDate: '2027-04-30T08:30:00+02:00',
  endDate: '2027-04-30T20:00:00+02:00',
  venue: {
    name: 'UGC Ciné Cité Bercy',
    streetAddress: '2 Cour Saint-Émilion',
    postalCode: '75012',
    addressLocality: 'Paris',
    addressCountry: 'FR',
    latitude: 48.8335,
    longitude: 2.3862,
  },
};

const trim = (origin: string) => origin.replace(/\/$/, '');

export const organizationId = (origin: string) => trim(origin) + '/#organization';

// Full organization node, with its @id, for the graph of a page that owns the organization.
export const organizationJsonLd = (origin: string) => ({
  '@type': 'Organization',
  '@id': organizationId(origin),
  name: ORGANIZATION.name,
  alternateName: ORGANIZATION.alternateName,
  url: trim(origin),
  logo: trim(origin) + ORGANIZATION.logo,
  email: ORGANIZATION.email,
  ...(ORGANIZATION.sameAs.length && { sameAs: ORGANIZATION.sameAs }),
});

// Compact organization, repeated inline where a page references it: Google does not resolve @id across pages.
export const organizationRefJsonLd = (origin: string) => ({
  '@type': 'Organization',
  '@id': organizationId(origin),
  name: ORGANIZATION.name,
  url: trim(origin),
  logo: trim(origin) + ORGANIZATION.logo,
});

export const eventLocationJsonLd = () => {
  const v = EVENT_FACTS.venue;
  return {
    '@type': 'Place',
    name: v.name,
    address: { '@type': 'PostalAddress', streetAddress: v.streetAddress, postalCode: v.postalCode, addressLocality: v.addressLocality, addressCountry: v.addressCountry },
    geo: { '@type': 'GeoCoordinates', latitude: v.latitude, longitude: v.longitude },
  };
};
